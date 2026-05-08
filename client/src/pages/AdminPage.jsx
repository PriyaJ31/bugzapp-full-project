import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

function AdminPage() {
  const [pendingReports, setPendingReports] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [statusData, setStatusData] = useState([]);
  const [severityData, setSeverityData] = useState([]);
  const [topReporters, setTopReporters] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setError("");

      const [
        pendingResponse,
        auditResponse,
        summaryResponse,
        statusResponse,
        severityResponse,
        topReportersResponse
      ] = await Promise.all([
        axiosInstance.get("/admin/reports/pending"),
        axiosInstance.get("/admin/audit-logs"),
        axiosInstance.get("/analytics/summary"),
        axiosInstance.get("/analytics/status"),
        axiosInstance.get("/analytics/severity"),
        axiosInstance.get("/analytics/top-reporters")
      ]);

      setPendingReports(pendingResponse.data.reports);
      setAuditLogs(auditResponse.data.logs);
      setSummary(summaryResponse.data.stats);
      setStatusData(statusResponse.data.data);
      setSeverityData(severityResponse.data.data);
      setTopReporters(topReportersResponse.data.reporters);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const approveReport = async (id) => {
    try {
      await axiosInstance.patch(`/admin/reports/${id}/approve`);
      fetchAdminData();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to approve report");
    }
  };

  const closeReport = async (id) => {
    try {
      await axiosInstance.patch(`/admin/reports/${id}/close`);
      fetchAdminData();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to close report");
    }
  };

  const deleteReport = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this report?"
    );

    if (!confirmed) return;

    try {
      await axiosInstance.delete(`/admin/reports/${id}`);
      fetchAdminData();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to delete report");
    }
  };

  if (loading) {
    return <p className="page-message">Loading admin dashboard...</p>;
  }

  return (
    <main className="content-page">
      <section className="page-header-card">
        <p className="eyebrow">Admin</p>
        <h1>Moderation Dashboard</h1>
        <p>
          Review pending reports, track platform activity, and monitor
          contributor reputation.
        </p>
      </section>

      {error && <div className="error-box">{error}</div>}

      {summary && (
        <section className="admin-stats-grid">
          <div className="stat-card">
            <span>Total Reports</span>
            <strong>{summary.total_reports}</strong>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <strong>{summary.pending_reports}</strong>
          </div>
          <div className="stat-card">
            <span>Approved</span>
            <strong>{summary.approved_reports}</strong>
          </div>
          <div className="stat-card">
            <span>Closed</span>
            <strong>{summary.closed_reports}</strong>
          </div>
        </section>
      )}

      <section className="admin-layout">
        <div className="admin-main">
          <section className="admin-section-card">
            <div className="section-title-row">
              <div>
                <h2>Pending Reports</h2>
                <p>Reports waiting for admin approval.</p>
              </div>
              <span className="count-pill">{pendingReports.length}</span>
            </div>

            {pendingReports.length === 0 ? (
              <p className="empty-state">No pending reports right now.</p>
            ) : (
              <div className="admin-list">
                {pendingReports.map((report) => (
                  <article key={report.id} className="admin-report-item">
                    <div>
                      <div className="report-card-header">
                        <span
                          className={`severity-badge severity-${report.severity?.toLowerCase()}`}
                        >
                          {report.severity}
                        </span>
                        <span
                          className={`status-badge status-${report.status?.toLowerCase()}`}
                        >
                          {report.status}
                        </span>
                      </div>

                      <h3>{report.title}</h3>
                      <p>{report.description}</p>

                      <div className="report-meta">
                        <span>Category: {report.category}</span>
                        <span>Reporter: {report.reporter_name}</span>
                      </div>
                    </div>

                    <div className="admin-actions">
                      <button onClick={() => approveReport(report.id)}>
                        Approve
                      </button>
                      <button
                        className="secondary-admin-button"
                        onClick={() => closeReport(report.id)}
                      >
                        Close
                      </button>
                      <button
                        className="danger-button"
                        onClick={() => deleteReport(report.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="admin-section-card">
            <h2>Audit Logs</h2>
            <p>Recent moderation actions performed by admins.</p>

            {auditLogs.length === 0 ? (
              <p className="empty-state">No audit logs yet.</p>
            ) : (
              <div className="audit-list">
                {auditLogs.map((log) => (
                  <article key={log.id} className="audit-item">
                    <strong>{log.action_type}</strong>
                    <p>{log.action_details}</p>
                    <span>
                      By {log.admin_name || "Unknown admin"} ·{" "}
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="admin-sidebar">
          <section className="admin-section-card">
            <h2>Status Breakdown</h2>
            <div className="mini-list">
              {statusData.map((item) => (
                <div key={item.status} className="mini-list-row">
                  <span>{item.status}</span>
                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-section-card">
            <h2>Severity Breakdown</h2>
            <div className="mini-list">
              {severityData.map((item) => (
                <div key={item.severity} className="mini-list-row">
                  <span>{item.severity}</span>
                  <strong>{item.count}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="admin-section-card">
            <h2>Top Reporters</h2>
            <div className="mini-list">
              {topReporters.map((reporter) => (
                <div key={reporter.id} className="mini-list-row stacked">
                  <span>{reporter.name}</span>
                  <small>
                    Reputation: {reporter.reputation_score} · Reports:{" "}
                    {reporter.total_reports}
                  </small>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default AdminPage;