import request from "supertest";
import app from "../src/app.js";
import { query, closePool } from "../src/config/db.js";

const testUser = {
  name: "Report Test User",
  email: `reportuser${Date.now()}@bugzapp.com`,
  password: "password123"
};

let token;
let reportId;

describe("Bug Report APIs", () => {
  beforeAll(async () => {
    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    token = registerResponse.body.token;
  });

  test("POST /api/reports should create a bug report", async () => {
    const response = await request(app)
      .post("/api/reports")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test bug report",
        description: "This is a test bug report from Jest.",
        severity: "Medium",
        category: "Testing",
        reproductionSteps: "1. Run test. 2. Observe result."
      });

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("report");
    expect(response.body.report.status).toBe("Pending");

    reportId = response.body.report.id;
  });

  test("GET /api/reports/my should return user's reports", async () => {
    const response = await request(app)
      .get("/api/reports/my")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("reports");
    expect(Array.isArray(response.body.reports)).toBe(true);
  });

  test("GET /api/reports/:id should return report details", async () => {
    const response = await request(app)
      .get(`/api/reports/${reportId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.report.id).toBe(reportId);
  });

  afterAll(async () => {
    if (reportId) {
      await query("DELETE FROM bug_reports WHERE id = $1", [reportId]);
    }

    await query("DELETE FROM users WHERE email = $1", [testUser.email]);
    await closePool();
  });
});