import {
  createComment,
  getCommentsByReportId,
  getCommentById,
  updateCommentById,
  deleteCommentById
} from "../models/commentModel.js";

import { getBugReportById } from "../models/bugReportModel.js";

export const addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const bugReportId = req.params.reportId;

    if (!content || content.trim() === "") {
      return res.status(400).json({
        message: "Comment content is required"
      });
    }

    const report = await getBugReportById(bugReportId);

    if (!report) {
      return res.status(404).json({
        message: "Bug report not found"
      });
    }

    const comment = await createComment({
      bugReportId,
      userId: req.user.id,
      content
    });

    res.status(201).json({
      message: "Comment added successfully",
      comment
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add comment",
      error: error.message
    });
  }
};

export const getComments = async (req, res) => {
  try {
    const comments = await getCommentsByReportId(req.params.reportId);

    res.json({
      count: comments.length,
      comments
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch comments",
      error: error.message
    });
  }
};

export const updateComment = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    const isOwner = comment.user_id === req.user.id;

    if (!isOwner) {
      return res.status(403).json({
        message: "You can only edit your own comments"
      });
    }

    const { content } = req.body;

    if (!content || content.trim() === "") {
      return res.status(400).json({
        message: "Comment content is required"
      });
    }

    const updatedComment = await updateCommentById({
      id: req.params.commentId,
      content
    });

    res.json({
      message: "Comment updated successfully",
      comment: updatedComment
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update comment",
      error: error.message
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found"
      });
    }

    const isOwner = comment.user_id === req.user.id;
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to delete this comment"
      });
    }

    const deletedComment = await deleteCommentById(req.params.commentId);

    res.json({
      message: "Comment deleted successfully",
      comment: deletedComment
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete comment",
      error: error.message
    });
  }
};