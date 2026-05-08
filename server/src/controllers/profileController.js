import { getUserProfileStats } from "../models/analyticsModel.js";
import { getBugReportsByUser } from "../models/bugReportModel.js";

export const getMyProfile = async (req, res) => {
  try {
    const profile = await getUserProfileStats(req.user.id);

    const result = await getBugReportsByUser({
      userId: req.user.id,
      page: 1,
      limit: 100
    });

    res.json({
      profile,
      reports: result.reports
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch profile",
      error: error.message
    });
  }
};