import {
  getPendingBugReports,
  getBugReportById,
  updateBugReportStatus,
  deleteBugReportById
} from "../models/bugReportModel.js";

import {
  createAuditLog,
  getAuditLogs
} from "../models/auditLogModel.js";

export const getPendingReports = async (req, res) => {
  try {
    const reports = await getPendingBugReports();

    res.json({
      count: reports.length,
      reports
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch pending reports",
      error: error.message
    });
  }
};

export const approveReport = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const updatedReport = await updateBugReportStatus({
      id: req.params.id,
      status: "Approved"
    });

    await createAuditLog({
      adminUserId: req.user.id,
      bugReportId: req.params.id,
      actionType: "APPROVE_REPORT",
      actionDetails: `Approved report: ${report.title}`
    });

    res.json({
      message: "Bug report approved successfully",
      report: updatedReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to approve report",
      error: error.message
    });
  }
};

export const closeReport = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const updatedReport = await updateBugReportStatus({
      id: req.params.id,
      status: "Closed"
    });

    await createAuditLog({
      adminUserId: req.user.id,
      bugReportId: req.params.id,
      actionType: "CLOSE_REPORT",
      actionDetails: `Closed report: ${report.title}`
    });

    res.json({
      message: "Bug report closed successfully",
      report: updatedReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to close report",
      error: error.message
    });
  }
};

export const adminDeleteReport = async (req, res) => {
  try {
    const report = await getBugReportById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const deletedReport = await deleteBugReportById(req.params.id);

    await createAuditLog({
      adminUserId: req.user.id,
      bugReportId: null,
      actionType: "DELETE_REPORT",
      actionDetails: `Deleted report ID ${report.id}: ${report.title}`
    });

    res.json({
      message: "Bug report deleted by admin",
      report: deletedReport
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete report",
      error: error.message
    });
  }
};

export const viewAuditLogs = async (req, res) => {
  try {
    const logs = await getAuditLogs();

    res.json({
      count: logs.length,
      logs
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch audit logs",
      error: error.message
    });
  }
};