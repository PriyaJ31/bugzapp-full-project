import request from "supertest";
import app from "../src/app.js";
import { query, closePool } from "../src/config/db.js";

const testUser = {
  name: "Test User",
  email: `testuser${Date.now()}@bugzapp.com`,
  password: "password123"
};

let token;

describe("Auth APIs", () => {
  test("POST /api/auth/register should register a user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(testUser);

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty("user");
    expect(response.body).toHaveProperty("token");
    expect(response.body.user.email).toBe(testUser.email);
  });

  test("POST /api/auth/login should login a user", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("token");

    token = response.body.token;
  });

  test("GET /api/auth/me should return current user with token", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("user");
    expect(response.body.user.email).toBe(testUser.email);
  });

  afterAll(async () => {
    await query("DELETE FROM users WHERE email = $1", [testUser.email]);
    await closePool();
  });
});