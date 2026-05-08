import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="home-page">
      <section className="hero-card">
        <p className="eyebrow">BugZapp</p>
        <h1>Bug Reporting, Moderation, and Community Trust Platform</h1>
        <p>
          A full-stack platform where users report bugs, discuss issues,
          upvote important reports, and build contributor reputation.
        </p>

        <div className="hero-actions">
          {isAuthenticated ? (
            <Link to="/dashboard" className="primary-link">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/register" className="primary-link">
                Get Started
              </Link>
              <Link to="/login" className="secondary-link">
                Login
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default HomePage;