import express from "express";

import {
  getPendingReports,
  approveReport,
  closeReport,
  adminDeleteReport,
  viewAuditLogs
} from "../controllers/adminController.js";

import {
  protect,
  adminOnly
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/reports/pending", protect, adminOnly, getPendingReports);
router.patch("/reports/:id/approve", protect, adminOnly, approveReport);
router.patch("/reports/:id/close", protect, adminOnly, closeReport);
router.delete("/reports/:id", protect, adminOnly, adminDeleteReport);
router.get("/audit-logs", protect, adminOnly, viewAuditLogs);

export default router;