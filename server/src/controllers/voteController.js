import {
  existingVote,
  createVote,
  removeVote
} from "../models/voteModel.js";

import { getBugReportById } from "../models/bugReportModel.js";

export const toggleVote = async (req, res) => {
  try {
    const bugReportId = req.params.reportId;

    const report = await getBugReportById(bugReportId);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    if (report.user_id === req.user.id) {
      return res.status(400).json({
        message: "You cannot vote on your own report"
      });
    }

    const vote = await existingVote({
      bugReportId,
      userId: req.user.id
    });

    if (vote) {
      await removeVote({
        bugReportId,
        userId: req.user.id
      });

      return res.json({
        message: "Vote removed"
      });
    }

    await createVote({
      bugReportId,
      userId: req.user.id
    });

    res.json({
      message: "Bug report upvoted"
    });
  } catch (error) {
    res.status(500).json({
      message: "Voting failed",
      error: error.message
    });
  }
};