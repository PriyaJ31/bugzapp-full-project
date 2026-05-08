import { query } from "../config/db.js";

export const existingVote = async ({
  bugReportId,
  userId
}) => {
  const result = await query(
    `SELECT * FROM votes
     WHERE bug_report_id = $1
     AND user_id = $2`,
    [bugReportId, userId]
  );

  return result.rows[0];
};

export const createVote = async ({
  bugReportId,
  userId
}) => {
  const result = await query(
    `INSERT INTO votes (bug_report_id, user_id)
     VALUES ($1, $2)
     RETURNING *`,
    [bugReportId, userId]
  );

  return result.rows[0];
};

export const removeVote = async ({
  bugReportId,
  userId
}) => {
  const result = await query(
    `DELETE FROM votes
     WHERE bug_report_id = $1
     AND user_id = $2
     RETURNING *`,
    [bugReportId, userId]
  );

  return result.rows[0];
};