import {
  createBugReport,
  getApprovedBugReports,
  getBugReportsByUser,
  getBugReportById,
  updateBugReport,
  deleteBugReportById
} from "../models/bugReportModel.js";

const allowedSeverities = ["Low", "Medium", "High", "Critical"];

export const createReport = async (req, res) => {
  try {
    const { title, description, severity, category, reproductionSteps } = req.body;

    if (!title || !description || !severity || !category) {
      return res.status(400).json({
        message: "Title, description, severity, and category are required"
      });
    }

    if (!allowedSeverities.includes(severity)) {
      return res.status(400).json({
        message: "Severity must be Low, Medium, High, or Critical"
      });
    }

    const report = await createBugReport({
      userId: req.user.id,
      title,
      description,
      severity,
      category,
      reproductionSteps
    });

    res.status(201).json({
      message: "Bug report submitted successfully",
      report
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create bug report",
      error: error.message
    });
  }
};

export const getReports = async (req, res) => {
  try {
    const {
      keyword,
      severity,
      category,
      page = 1,
      limit = 6
    } = req.query;

    const result = await getApprovedBugReports({
      keyword,
      severity,
      category,
      page: Number(page),
      limit: Number(limit)
    });

    res.json({
      count: result.reports.length,
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      reports: result.reports
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bug reports",
      error: error.message
    });
  }
};

export const getMyReports = async (req, res) => {
  try {
    const {
      keyword,
      status,
      severity,
      category,
      page = 1,
      limit = 6
    } = req.query;

    const result = await getBugReportsByUser({
      userId: req.user.id,
      keyword,
      status,
      severity,
      category,
      page: Number(page),
      limit: Number(limit)
    });

    res.json({
      count: result.reports.length,
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
      reports: result.reports
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your bug reports",
      error: error.message
    });
  }
};

export const getReportById = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const isOwner = report.user_id === req.user?.id;
    const isAdmin = req.user?.role === "admin";

    if (report.status !== "Approved" && !isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to view this report"
      });
    }

    res.json({ report });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bug report",
      error: error.message
    });
  }
};

export const updateReport = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const isOwner = report.user_id === req.user.id;

    if (!isOwner) {
      return res.status(403).json({
        message: "You can only edit your own reports"
      });
    }

    if (report.status !== "Pending") {
      return res.status(403).json({
        message: "Only pending reports can be edited"
      });
    }

    const { title, description, severity, category, reproductionSteps } = req.body;

    if (!title || !description || !severity || !category) {
      return res.status(400).json({
        message: "Title, description, severity, and category are required"
      });
    }

    if (!allowedSeverities.includes(severity)) {
      return res.status(400).json({
        message: "Severity must be Low, Medium, High, or Critical"
      });
    }

    const updatedReport = await updateBugReport({
      id: req.params.id,
      title,
      description,
      severity,
      category,
      reproductionSteps
    });

    res.json({
      message: "Bug report updated successfully",
      report: updatedReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update bug report",
      error: error.message
    });
  }
};

export const deleteReport = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const isOwner = report.user_id === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to delete this report"
      });
    }

    if (isOwner && !isAdmin && report.status !== "Pending") {
      return res.status(403).json({
        message: "Users can only delete their own pending reports"
      });
    }

    const deletedReport = await deleteBugReportById(req.params.id);

    res.json({
      message: "Bug report deleted successfully",
      report: deletedReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete bug report",
      error: error.message
    });
  }
};