import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";
import { renderMarkdown } from "../utils/renderMarkdown";
import { exportReportPdf } from "../utils/exportReportPdf";

function ReportDetailsPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [report, setReport] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentContent, setCommentContent] = useState("");
  const [error, setError] = useState("");
  const [commentError, setCommentError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      const response = await axiosInstance.get(`/reports/${id}`);
      setReport(response.data.report);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch report");
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await axiosInstance.get(`/comments/${id}`);
      setComments(response.data.comments);
    } catch (error) {
      setCommentError(error.response?.data?.message || "Failed to fetch comments");
    }
  };

  useEffect(() => {
    fetchReport();
    fetchComments();
  }, [id]);

  const handleAddComment = async (event) => {
    event.preventDefault();
    setCommentError("");

    try {
      await axiosInstance.post(`/comments/${id}`, {
        content: commentContent
      });

      setCommentContent("");
      fetchComments();
    } catch (error) {
      setCommentError(error.response?.data?.message || "Failed to add comment");
    }
  };

  const handleVote = async () => {
    try {
      await axiosInstance.post(`/votes/${id}`);
      fetchReport();
    } catch (error) {
      setError(error.response?.data?.message || "Voting failed");
    }
  };

  if (loading) {
    return <p className="page-message">Loading report...</p>;
  }

  if (error && !report) {
    return <p className="page-message">{error}</p>;
  }

  return (
    <main className="content-page">
      <section className="details-card">
        <div className="report-card-header">
          <span className={`severity-badge severity-${report.severity?.toLowerCase()}`}>
            {report.severity}
          </span>
          <span className={`status-badge status-${report.status?.toLowerCase()}`}>
            {report.status}
          </span>
        </div>

        <h1>{report.title}</h1>

       <div
        className="details-description markdown-content"
        dangerouslySetInnerHTML={{
            __html: renderMarkdown(report.description)
        }}
        />

        <div className="details-meta">
          <span>Category: {report.category}</span>
          <span>Reporter: {report.reporter_name}</span>
          <span>Upvotes: {report.upvote_count ?? 0}</span>
        </div>

        {report.reproduction_steps && (
          <div className="steps-box">
            <h2>Reproduction Steps</h2>
            <div
                className="markdown-content"
                dangerouslySetInnerHTML={{
                    __html: renderMarkdown(report.reproduction_steps)
                }}
            />
          </div>
        )}

        <div className="details-actions">
            {report.user_id !== user?.id && (
                <button onClick={handleVote} className="primary-action-button">
                Upvote / Remove Vote
                </button>
            )}

            <button
                onClick={() => exportReportPdf(report)}
                className="secondary-action-button"
            >
                Export PDF
            </button>
        </div>

        {error && <div className="error-box">{error}</div>}
      </section>

      <section className="comments-card">
        <h2>Comments</h2>

        {commentError && <div className="error-box">{commentError}</div>}

        <form onSubmit={handleAddComment} className="comment-form">
          <textarea
            value={commentContent}
            onChange={(event) => setCommentContent(event.target.value)}
            placeholder="Add a helpful comment..."
            rows="3"
            required
          />
          <button type="submit">Add Comment</button>
        </form>

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="empty-state">No comments yet.</p>
          ) : (
            comments.map((comment) => (
              <article key={comment.id} className="comment-item">
                <strong>{comment.commenter_name}</strong>
                <div
                    className="markdown-content"
                    dangerouslySetInnerHTML={{
                        __html: renderMarkdown(comment.content)
                    }}
                />
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}

export default ReportDetailsPage;