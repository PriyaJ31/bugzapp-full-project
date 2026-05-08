import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import ReportCard from "../components/ReportCard";

function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [filters, setFilters] = useState({
    keyword: "",
    severity: "",
    category: ""
  });

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 1
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axiosInstance.get("/reports", {
        params: {
          ...filters,
          page,
          limit: 6
        }
      });

      setReports(response.data.reports);
      setPagination({
        total: response.data.total,
        totalPages: response.data.totalPages || 1
      });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [page]);

  const handleChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setPage(1);
    fetchReports();
  };

  const clearFilters = () => {
    setFilters({
      keyword: "",
      severity: "",
      category: ""
    });
    setPage(1);
  };

  useEffect(() => {
    if (page === 1) {
      fetchReports();
    }
  }, [filters.keyword, filters.severity, filters.category]);

  return (
    <main className="content-page">
      <section className="page-header-card">
        <p className="eyebrow">Community</p>
        <h1>Approved Bug Reports</h1>
        <p>
          Search approved reports, filter by severity or category, and inspect
          bugs that need attention.
        </p>
      </section>

      <section className="filter-card">
        <form onSubmit={handleSubmit} className="filter-form">
          <input
            name="keyword"
            value={filters.keyword}
            onChange={handleChange}
            placeholder="Search title or description..."
          />

          <select
            name="severity"
            value={filters.severity}
            onChange={handleChange}
          >
            <option value="">All Severities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          <input
            name="category"
            value={filters.category}
            onChange={handleChange}
            placeholder="Category"
          />

          <button type="submit">Search</button>
          <button type="button" className="secondary-filter-button" onClick={clearFilters}>
            Clear
          </button>
        </form>
      </section>

      {error && <div className="error-box">{error}</div>}

      {loading ? (
        <p className="page-message">Loading community reports...</p>
      ) : reports.length === 0 ? (
        <p className="empty-state">
          No approved reports found for the current filters.
        </p>
      ) : (
        <>
          <p className="results-count">
            Showing {reports.length} of {pagination.total} report(s)
          </p>

          <section className="report-grid">
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} />
            ))}
          </section>

          <div className="pagination-row">
            <button
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {pagination.totalPages}
            </span>

            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default ReportsPage;