# BugZapp

A full-stack bug reporting and moderation platform built using React, Node.js, Express, PostgreSQL, and Docker.

BugZapp allows users to submit bug reports, discuss issues, upvote important bugs, and build contributor reputation while giving administrators moderation and analytics capabilities.

![BugZapp](./screenshots/bugzapp.png)

---

## System Architecture
![System Architecture](./screenshots/architecture-diagram.png)
---

# Features

## Authentication & Authorization

- JWT-based authentication
- Protected API routes
- Role-based access control
- Admin-only moderation routes
- Persistent login with localStorage

---

## Bug Reporting System

- Create detailed bug reports
- Markdown support for descriptions
- Severity classification:
  - Low
  - Medium
  - High
  - Critical
- Category tagging
- Reproduction steps
- Report moderation workflow

---

## Community Features

- Upvote system
- Duplicate vote prevention
- Self-upvote prevention
- Comment system
- Markdown comments
- Contributor reputation system

---

## Admin Dashboard

- Pending report moderation
- Approve reports
- Close reports
- Delete reports
- Audit logs
- Analytics dashboard
- Top contributor tracking

---

## Search & Filtering

- Search reports by keyword
- Filter by:
  - Status
  - Severity
  - Category
- Pagination support

---

## Analytics

- Total reports
- Status breakdown
- Severity breakdown
- Top upvoted reports
- Top contributors
- Reputation scoring

---

## PDF Export

- Export bug reports to PDF
- Includes:
  - Title
  - Severity
  - Status
  - Description
  - Reproduction steps
  - Reporter info

---

## Security Features

- JWT route protection
- XSS-safe markdown rendering
- SQL parameterized queries
- Role-based route restrictions
- Protected admin APIs

---

# Tech Stack

## Frontend

- React
- Vite
- React Router
- Axios
- jsPDF
- marked
- DOMPurify

---

## Backend

- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt
- Jest
- Supertest

---

## DevOps

- Docker
- Docker Compose

---

# Architecture

## Frontend

```txt
React SPA
│
├── Authentication Context
├── Protected Routes
├── Report Pages
├── Admin Dashboard
├── Profile System
└── Markdown Rendering
```

---

## Backend

```txt
Express API
│
├── Controllers
├── Routes
├── Middleware
├── Models
├── PostgreSQL
└── JWT Authentication
```

---

## Database

```txt
PostgreSQL
│
├── users
├── bug_reports
├── comments
├── votes
└── audit_logs
```

---

# Project Structure

```txt
bugzapp/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   │
│   ├── tests/
│   ├── package.json
│   └── jest.config.js
│
├── docker-compose.yml
└── README.md
```

---

# Database Schema

## users

| Column | Type |
|---|---|
| id | SERIAL |
| name | VARCHAR |
| email | VARCHAR |
| password_hash | TEXT |
| role | VARCHAR |

---

## bug_reports

| Column | Type |
|---|---|
| id | SERIAL |
| user_id | INTEGER |
| title | VARCHAR |
| description | TEXT |
| severity | VARCHAR |
| status | VARCHAR |
| category | VARCHAR |
| reproduction_steps | TEXT |

---

## comments

| Column | Type |
|---|---|
| id | SERIAL |
| bug_report_id | INTEGER |
| user_id | INTEGER |
| content | TEXT |

---

## votes

| Column | Type |
|---|---|
| id | SERIAL |
| bug_report_id | INTEGER |
| user_id | INTEGER |

---

## audit_logs

| Column | Type |
|---|---|
| id | SERIAL |
| admin_user_id | INTEGER |
| bug_report_id | INTEGER |
| action_type | VARCHAR |
| action_details | TEXT |

---

# API Endpoints

# Authentication

| Method | Endpoint |
|---|---|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| GET | `/api/auth/me` |

---

# Reports

| Method | Endpoint |
|---|---|
| POST | `/api/reports` |
| GET | `/api/reports` |
| GET | `/api/reports/my` |
| GET | `/api/reports/:id` |

---

# Comments

| Method | Endpoint |
|---|---|
| POST | `/api/comments/:reportId` |
| GET | `/api/comments/:reportId` |
| PUT | `/api/comments/:commentId` |
| DELETE | `/api/comments/:commentId` |

---

# Voting

| Method | Endpoint |
|---|---|
| POST | `/api/votes/:reportId` |

---

# Admin

| Method | Endpoint |
|---|---|
| GET | `/api/admin/reports/pending` |
| PATCH | `/api/admin/reports/:id/approve` |
| PATCH | `/api/admin/reports/:id/close` |
| DELETE | `/api/admin/reports/:id` |
| GET | `/api/admin/audit-logs` |

---

# Analytics

| Method | Endpoint |
|---|---|
| GET | `/api/analytics/summary` |
| GET | `/api/analytics/status` |
| GET | `/api/analytics/severity` |
| GET | `/api/analytics/top-upvoted` |
| GET | `/api/analytics/top-reporters` |

---

# Profile

| Method | Endpoint |
|---|---|
| GET | `/api/profile/me` |

---

# Local Setup

# 1. Clone Repository

```bash
git clone <your-repo-url>
cd bugzapp
```

---

# 2. Backend Setup

```bash
cd server
npm install
```

Create `.env`

```env
PORT=5000

DATABASE_URL=postgresql://postgres:postgres@localhost:5432/bugzapp

JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

# 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

---

# Docker Setup

Run entire stack:

```bash
docker-compose up --build
```

PostgreSQL:

```txt
localhost:5432
```

Backend:

```txt
localhost:5000
```

Frontend:

```txt
localhost:5173
```

---

# Testing

Run backend tests:

```bash
cd server
npm test
```

Includes:
- Authentication tests
- Protected route tests
- Bug report tests

---

# Screenshots


## Login Page

![Login Page](./screenshots/login-page.png)

## Dashboard

![Dashboard](./screenshots/dashboard.png)

## Admin Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

## Admin
![Admin](./screenshots/admin-1.png)
![Admin](./screenshots/admin-2.png)

## Report Details

![Report Details](./screenshots/report-details.png)

## Profile Page
![Profile Page](./screenshots/profile-page.png)

## Search - Fliters Page
![Search Filters](./screenshots/search-filters.png)

## Create Report
![Create Report](./screenshots/create-report.png)

---

# Future Improvements

- Real-time notifications
- WebSocket updates
- File/image uploads
- Duplicate bug detection
- AI-assisted severity prediction
- OAuth login
- Email verification
- CI/CD deployment pipeline
- Kubernetes deployment
- Rate limiting
- Redis caching

---

# Highlights

- Built a full-stack bug reporting and moderation platform using React, Node.js, Express, PostgreSQL, and Docker.
- Designed secure JWT authentication and role-based access control for admin moderation workflows.
- Implemented search, filtering, pagination, voting, markdown rendering, analytics dashboards, and PDF export functionality.
- Developed RESTful APIs with PostgreSQL relational modeling and audit logging.
- Added automated backend API testing using Jest and Supertest.

---

# License

MIT License