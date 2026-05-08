import express from "express";
import {
  createReport,
  getReports,
  getMyReports,
  getReportById,
  updateReport,
  deleteReport
} from "../controllers/bugReportController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createReport);
router.get("/", protect, getReports);
router.get("/my", protect, getMyReports);
router.get("/:id", protect, getReportById);
router.put("/:id", protect, updateReport);
router.delete("/:id", protect, deleteReport);

export default router;