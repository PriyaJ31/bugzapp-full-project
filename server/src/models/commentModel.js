import { query } from "../config/db.js";

export const createComment = async ({
  bugReportId,
  userId,
  content
}) => {
  const result = await query(
    `INSERT INTO comments (bug_report_id, user_id, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [bugReportId, userId, content]
  );

  return result.rows[0];
};

export const getCommentsByReportId = async (bugReportId) => {
  const result = await query(
    `SELECT
       c.*,
       u.name AS commenter_name
     FROM comments c
     JOIN users u ON c.user_id = u.id
     WHERE c.bug_report_id = $1
     ORDER BY c.created_at ASC`,
    [bugReportId]
  );

  return result.rows;
};

export const getCommentById = async (id) => {
  const result = await query(
    `SELECT * FROM comments WHERE id = $1`,
    [id]
  );

  return result.rows[0];
};

export const updateCommentById = async ({
  id,
  content
}) => {
  const result = await query(
    `UPDATE comments
     SET
       content = $1,
       updated_at = CURRENT_TIMESTAMP
     WHERE id = $2
     RETURNING *`,
    [content, id]
  );

  return result.rows[0];
};

export const deleteCommentById = async (id) => {
  const result = await query(
    `DELETE FROM comments
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};