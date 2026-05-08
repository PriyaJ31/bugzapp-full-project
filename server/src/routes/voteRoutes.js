import express from "express";
import { toggleVote } from "../controllers/voteController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:reportId", protect, toggleVote);

export default router;