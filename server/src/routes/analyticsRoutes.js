import express from "express";

import {
  summary,
  reportsByStatus,
  reportsBySeverity,
  topUpvoted,
  topReporters
} from "../controllers/analyticsController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", protect, adminOnly, summary);
router.get("/status", protect, adminOnly, reportsByStatus);
router.get("/severity", protect, adminOnly, reportsBySeverity);
router.get("/top-upvoted", protect, adminOnly, topUpvoted);
router.get("/top-reporters", protect, adminOnly, topReporters);

export default router;