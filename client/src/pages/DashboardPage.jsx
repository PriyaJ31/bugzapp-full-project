import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function DashboardPage() {
  const { user, isAdmin } = useAuth();

  return (
    <main className="dashboard-page">
      <section className="dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome, {user?.name}</h1>
          <p>
            Track bug reports, review activity, and manage your contributor
            profile.
          </p>
        </div>

        <div className="role-pill">{isAdmin ? "Admin" : "Contributor"}</div>
      </section>

      <section className="dashboard-grid">
        <Link to="/create-report" className="info-card clickable-card">
          <h2>Submit Bug</h2>
          <p>Create a new bug report with severity, category, and reproduction steps.</p>
        </Link>

        <Link to="/my-reports" className="info-card clickable-card">
          <h2>My Reports</h2>
          <p>View your submitted reports and track moderation status.</p>
        </Link>

        <Link to="/reports" className="info-card clickable-card">
          <h2>Community Reports</h2>
          <p>Browse approved reports and upvote important issues.</p>
        </Link>

        {isAdmin && (
          <Link to="/admin" className="info-card clickable-card admin-card">
            <h2>Admin Moderation</h2>
            <p>Approve, close, delete reports, and review audit logs.</p>
          </Link>
        )}
      </section>
    </main>
  );
}

export default DashboardPage;