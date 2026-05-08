import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import ReportCard from "../components/ReportCard";

function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const response = await axiosInstance.get("/profile/me");
      setProfile(response.data.profile);
      setReports(response.data.reports);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return <p className="page-message">Loading profile...</p>;
  }

  if (error) {
    return <p className="page-message">{error}</p>;
  }

  return (
    <main className="content-page">
      <section className="profile-hero-card">
        <div>
          <p className="eyebrow">Profile</p>
          <h1>{profile.name}</h1>
          <p>{profile.email}</p>
          <span className="role-pill">{profile.role}</span>
        </div>

        <div className="reputation-card">
          <span>Reputation Score</span>
          <strong>{profile.calculated_reputation}</strong>
        </div>
      </section>

      <section className="profile-stats-grid">
        <div className="stat-card">
          <span>Total Reports</span>
          <strong>{profile.total_reports}</strong>
        </div>

        <div className="stat-card">
          <span>Approved Reports</span>
          <strong>{profile.approved_reports}</strong>
        </div>

        <div className="stat-card">
          <span>Pending Reports</span>
          <strong>{profile.pending_reports}</strong>
        </div>

        <div className="stat-card">
          <span>Total Upvotes</span>
          <strong>{profile.total_upvotes}</strong>
        </div>
      </section>

      <section className="page-header-card">
        <p className="eyebrow">History</p>
        <h1>Submitted Reports</h1>
        <p>Your bug report history and moderation status.</p>
      </section>

      {reports.length === 0 ? (
        <p className="empty-state">You have not submitted any reports yet.</p>
      ) : (
        <section className="report-grid">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </section>
      )}
    </main>
  );
}

export default ProfilePage;