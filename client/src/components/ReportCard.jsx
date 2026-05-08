import { Link } from "react-router-dom";

function ReportCard({ report }) {
  return (
    <article className="report-card">
      <div className="report-card-header">
        <span className={`severity-badge severity-${report.severity?.toLowerCase()}`}>
          {report.severity}
        </span>
        <span className={`status-badge status-${report.status?.toLowerCase()}`}>
          {report.status}
        </span>
      </div>

      <h2>{report.title}</h2>

      <p>{report.description}</p>

      <div className="report-meta">
        <span>Category: {report.category}</span>
        <span>Upvotes: {report.upvote_count ?? 0}</span>
      </div>

      {report.reporter_name && (
        <p className="report-author">Reported by {report.reporter_name}</p>
      )}

      <Link to={`/reports/${report.id}`} className="card-link">
        View Details
      </Link>
    </article>
  );
}

export default ReportCard;