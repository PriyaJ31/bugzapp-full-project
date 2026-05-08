import { query } from "../config/db.js";

export const getSummaryStats = async () => {
  const result = await query(`
    SELECT
      COUNT(*)::int AS total_reports,
      COUNT(*) FILTER (WHERE status = 'Pending')::int AS pending_reports,
      COUNT(*) FILTER (WHERE status = 'Approved')::int AS approved_reports,
      COUNT(*) FILTER (WHERE status = 'Resolved')::int AS resolved_reports,
      COUNT(*) FILTER (WHERE status = 'Closed')::int AS closed_reports
    FROM bug_reports
  `);

  return result.rows[0];
};

export const getReportsByStatus = async () => {
  const result = await query(`
    SELECT status, COUNT(*)::int AS count
    FROM bug_reports
    GROUP BY status
    ORDER BY status
  `);

  return result.rows;
};

export const getReportsBySeverity = async () => {
  const result = await query(`
    SELECT severity, COUNT(*)::int AS count
    FROM bug_reports
    GROUP BY severity
    ORDER BY 
      CASE severity
        WHEN 'Critical' THEN 1
        WHEN 'High' THEN 2
        WHEN 'Medium' THEN 3
        WHEN 'Low' THEN 4
      END
  `);

  return result.rows;
};

export const getTopUpvotedReports = async () => {
  const result = await query(`
    SELECT
      br.id,
      br.title,
      br.severity,
      br.status,
      u.name AS reporter_name,
      COUNT(v.id)::int AS upvote_count
    FROM bug_reports br
    JOIN users u ON br.user_id = u.id
    LEFT JOIN votes v ON br.id = v.bug_report_id
    GROUP BY br.id, u.name
    ORDER BY upvote_count DESC, br.created_at DESC
    LIMIT 5
  `);

  return result.rows;
};

export const getTopReporters = async () => {
  const result = await query(`
    SELECT
      u.id,
      u.name,
      u.email,
      COUNT(br.id)::int AS total_reports,
      COUNT(br.id) FILTER (WHERE br.status = 'Approved')::int AS approved_reports,
      COUNT(v.id)::int AS total_upvotes,
      (
        COUNT(br.id) FILTER (WHERE br.status = 'Approved') * 10
        + COUNT(v.id) * 2
      )::int AS reputation_score
    FROM users u
    LEFT JOIN bug_reports br ON u.id = br.user_id
    LEFT JOIN votes v ON br.id = v.bug_report_id
    GROUP BY u.id
    ORDER BY reputation_score DESC
    LIMIT 5
  `);

  return result.rows;
};

export const getUserProfileStats = async (userId) => {
  const result = await query(
    `
    SELECT
      u.id,
      u.name,
      u.email,
      u.role,
      COUNT(br.id)::int AS total_reports,
      COUNT(br.id) FILTER (WHERE br.status = 'Approved')::int AS approved_reports,
      COUNT(br.id) FILTER (WHERE br.status = 'Pending')::int AS pending_reports,
      COUNT(v.id)::int AS total_upvotes,
      (
        COUNT(br.id) FILTER (WHERE br.status = 'Approved') * 10
        + COUNT(v.id) * 2
      )::int AS calculated_reputation
    FROM users u
    LEFT JOIN bug_reports br ON u.id = br.user_id
    LEFT JOIN votes v ON br.id = v.bug_report_id
    WHERE u.id = $1
    GROUP BY u.id
    `,
    [userId]
  );

  return result.rows[0];
};