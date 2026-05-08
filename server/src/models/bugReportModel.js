import { query } from "../config/db.js";

export const createBugReport = async ({
  userId,
  title,
  description,
  severity,
  category,
  reproductionSteps
}) => {
  const result = await query(
    `INSERT INTO bug_reports 
      (user_id, title, description, severity, category, reproduction_steps)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [userId, title, description, severity, category, reproductionSteps]
  );

  return result.rows[0];
};

export const getApprovedBugReports = async ({
  keyword,
  severity,
  category,
  page = 1,
  limit = 6
}) => {
  const offset = (page - 1) * limit;

  const conditions = ["br.status = 'Approved'"];
  const values = [];
  let paramIndex = 1;

  if (keyword) {
    conditions.push(
      `(LOWER(br.title) LIKE LOWER($${paramIndex}) OR LOWER(br.description) LIKE LOWER($${paramIndex}))`
    );
    values.push(`%${keyword}%`);
    paramIndex++;
  }

  if (severity) {
    conditions.push(`br.severity = $${paramIndex}`);
    values.push(severity);
    paramIndex++;
  }

  if (category) {
    conditions.push(`LOWER(br.category) = LOWER($${paramIndex})`);
    values.push(category);
    paramIndex++;
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const reportsQuery = `
    SELECT 
      br.*,
      u.name AS reporter_name,
      COUNT(v.id)::int AS upvote_count
    FROM bug_reports br
    JOIN users u ON br.user_id = u.id
    LEFT JOIN votes v ON br.id = v.bug_report_id
    ${whereClause}
    GROUP BY br.id, u.name
    ORDER BY br.created_at DESC
    LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
  `;

  values.push(limit, offset);

  const countQuery = `
    SELECT COUNT(*)::int AS total
    FROM bug_reports br
    ${whereClause}
  `;

  const countValues = values.slice(0, values.length - 2);

  const [reportsResult, countResult] = await Promise.all([
    query(reportsQuery, values),
    query(countQuery, countValues)
  ]);

  return {
    reports: reportsResult.rows,
    total: countResult.rows[0].total,
    page,
    limit,
    totalPages: Math.ceil(countResult.rows[0].total / limit)
  };
};

export const getBugReportsByUser = async ({
  userId,
  keyword,
  status,
  severity,
  category,
  page = 1,
  limit = 6
}) => {
  const offset = (page - 1) * limit;

  const conditions = ["br.user_id = $1"];
  const values = [userId];
  let paramIndex = 2;

  if (keyword) {
    conditions.push(
      `(LOWER(br.title) LIKE LOWER($${paramIndex}) OR LOWER(br.description) LIKE LOWER($${paramIndex}))`
    );
    values.push(`%${keyword}%`);
    paramIndex++;
  }

  if (status) {
    conditions.push(`br.status = $${paramIndex}`);
    values.push(status);
    paramIndex++;
  }

  if (severity) {
    conditions.push(`br.severity = $${paramIndex}`);
    values.push(severity);
    paramIndex++;
  }

  if (category) {
    conditions.push(`LOWER(br.category) = LOWER($${paramIndex})`);
    values.push(category);
    paramIndex++;
  }

  const whereClause = `WHERE ${conditions.join(" AND ")}`;

  const reportsQuery = `
    SELECT 
      br.*,
      COUNT(v.id)::int AS upvote_count
    FROM bug_reports br
    LEFT JOIN votes v ON br.id = v.bug_report_id
    ${whereClause}
    GROUP BY br.id
    ORDER BY br.created_at DESC
    LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
  `;

  values.push(limit, offset);

  const countQuery = `
    SELECT COUNT(*)::int AS total
    FROM bug_reports br
    ${whereClause}
  `;

  const countValues = values.slice(0, values.length - 2);

  const [reportsResult, countResult] = await Promise.all([
    query(reportsQuery, values),
    query(countQuery, countValues)
  ]);

  return {
    reports: reportsResult.rows,
    total: countResult.rows[0].total,
    page,
    limit,
    totalPages: Math.ceil(countResult.rows[0].total / limit)
  };
};

export const getBugReportById = async (id) => {
  const result = await query(
    `SELECT 
       br.*,
       u.name AS reporter_name,
       u.email AS reporter_email,
       COUNT(v.id)::int AS upvote_count
     FROM bug_reports br
     JOIN users u ON br.user_id = u.id
     LEFT JOIN votes v ON br.id = v.bug_report_id
     WHERE br.id = $1
     GROUP BY br.id, u.name, u.email`,
    [id]
  );

  return result.rows[0];
};

export const updateBugReport = async ({
  id,
  title,
  description,
  severity,
  category,
  reproductionSteps
}) => {
  const result = await query(
    `UPDATE bug_reports
     SET 
       title = $1,
       description = $2,
       severity = $3,
       category = $4,
       reproduction_steps = $5,
       updated_at = CURRENT_TIMESTAMP
     WHERE id = $6
     RETURNING *`,
    [title, description, severity, category, reproductionSteps, id]
  );

  return result.rows[0];
};

export const deleteBugReportById = async (id) => {
  const result = await query(
    `DELETE FROM bug_reports
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};

export const getPendingBugReports = async () => {
  const result = await query(
    `SELECT
       br.*,
       u.name AS reporter_name,
       u.email AS reporter_email
     FROM bug_reports br
     JOIN users u ON br.user_id = u.id
     WHERE br.status = 'Pending'
     ORDER BY br.created_at DESC`
  );

  return result.rows;
};

export const updateBugReportStatus = async ({ id, status }) => {
  const result = await query(
    `UPDATE bug_reports
     SET status = $1,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $2
     RETURNING *`,
    [status, id]
  );

  return result.rows[0];
};