INSERT INTO users (name, email, password_hash, role, reputation_score)
VALUES
('Admin User', 'admin@bugzapp.com', '$2b$10$examplehashedpassword', 'admin', 0),
('Demo User', 'user@bugzapp.com', '$2b$10$examplehashedpassword', 'user', 10);

INSERT INTO bug_reports (
  user_id,
  title,
  description,
  severity,
  category,
  reproduction_steps,
  status
)
VALUES
(
  2,
  'Login button does not respond',
  'The login button sometimes does not respond after entering valid credentials.',
  'High',
  'Authentication',
  '1. Open login page. 2. Enter valid email and password. 3. Click login button.',
  'Approved'
),
(
  2,
  'Dashboard count is incorrect',
  'The dashboard shows incorrect total bug count after filtering reports.',
  'Medium',
  'Dashboard',
  '1. Open dashboard. 2. Apply status filter. 3. Observe total count.',
  'Pending'
);

INSERT INTO comments (bug_report_id, user_id, content)
VALUES
(1, 2, 'This happens mostly after refreshing the page.');

INSERT INTO votes (bug_report_id, user_id)
VALUES
(1, 1);

INSERT INTO audit_logs (admin_user_id, bug_report_id, action_type, action_details)
VALUES
(1, 1, 'APPROVE_REPORT', 'Admin approved initial demo report.');