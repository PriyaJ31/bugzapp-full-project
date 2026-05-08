import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import { renderMarkdown } from "../utils/renderMarkdown";

function CreateReportPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    severity: "Medium",
    category: "",
    reproductionSteps: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axiosInstance.post("/reports", formData);
      navigate("/my-reports");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="content-page">
      <section className="page-header-card">
        <p className="eyebrow">New Report</p>
        <h1>Submit a Bug Report</h1>
        <p>
          Give enough detail so moderators and developers can reproduce and
          prioritize the issue.
        </p>
      </section>

      <section className="form-card">
        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          <label>Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Example: Login button freezes after invalid password"
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            placeholder="Describe what happened"
            required
          />

        <div className="markdown-preview-box">
            <h3>Description Preview</h3>
            <div
                className="markdown-content"
                dangerouslySetInnerHTML={{
                __html: renderMarkdown(formData.description)
                }}
            />
        </div>

          <label>Severity</label>
          <select
            name="severity"
            value={formData.severity}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          <label>Category</label>
          <input
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Authentication, Dashboard, API, UI, Performance..."
            required
          />

          <label>Reproduction Steps</label>
          <textarea
            name="reproductionSteps"
            value={formData.reproductionSteps}
            onChange={handleChange}
            rows="5"
            placeholder="1. Open page&#10;2. Enter data&#10;3. Click submit"
          />

          <div className="markdown-preview-box">
            <h3>Reproduction Steps Preview</h3>
            <div
                className="markdown-content"
                dangerouslySetInnerHTML={{
                __html: renderMarkdown(formData.reproductionSteps)
                }}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Report"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default CreateReportPage;