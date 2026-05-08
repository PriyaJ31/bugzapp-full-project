import {
  getSummaryStats,
  getReportsByStatus,
  getReportsBySeverity,
  getTopUpvotedReports,
  getTopReporters
} from "../models/analyticsModel.js";

export const summary = async (req, res) => {
  try {
    const stats = await getSummaryStats();
    res.json({ stats });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch summary analytics",
      error: error.message
    });
  }
};

export const reportsByStatus = async (req, res) => {
  try {
    const data = await getReportsByStatus();
    res.json({ data });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch status analytics",
      error: error.message
    });
  }
};

export const reportsBySeverity = async (req, res) => {
  try {
    const data = await getReportsBySeverity();
    res.json({ data });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch severity analytics",
      error: error.message
    });
  }
};

export const topUpvoted = async (req, res) => {
  try {
    const reports = await getTopUpvotedReports();
    res.json({ reports });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch top upvoted reports",
      error: error.message
    });
  }
};

export const topReporters = async (req, res) => {
  try {
    const reporters = await getTopReporters();
    res.json({ reporters });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch top reporters",
      error: error.message
    });
  }
};