import { query } from "../config/db.js";

export const createAuditLog = async ({
  adminUserId,
  bugReportId,
  actionType,
  actionDetails
}) => {
  const result = await query(
    `INSERT INTO audit_logs 
      (admin_user_id, bug_report_id, action_type, action_details)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [adminUserId, bugReportId, actionType, actionDetails]
  );

  return result.rows[0];
};

export const getAuditLogs = async () => {
  const result = await query(
    `SELECT
       al.*,
       u.name AS admin_name,
       br.title AS report_title
     FROM audit_logs al
     LEFT JOIN users u ON al.admin_user_id = u.id
     LEFT JOIN bug_reports br ON al.bug_report_id = br.id
     ORDER BY al.created_at DESC`
  );

  return result.rows;
};