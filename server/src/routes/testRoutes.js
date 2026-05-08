import express from "express";
import { query } from "../config/db.js";

const router = express.Router();

router.get("/db", async (req, res) => {
  try {
    const result = await query("SELECT NOW() AS current_time");
    res.json({
      message: "Database connected successfully",
      time: result.rows[0].current_time
    });
  } catch (error) {
    res.status(500).json({
      message: "Database connection failed",
      error: error.message
    });
  }
});

router.get("/db-info", async (req, res) => {
  try {
    const dbInfo = await query(`
      SELECT 
        current_database() AS database,
        current_user AS user,
        inet_server_addr() AS server_address,
        inet_server_port() AS server_port
    `);

    const usersColumns = await query(`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name = 'users'
      ORDER BY ordinal_position
    `);

    res.json({
      connection: dbInfo.rows[0],
      users_columns: usersColumns.rows
    });
  } catch (error) {
    res.status(500).json({
      message: "DB info check failed",
      error: error.message
    });
  }
});

export default router;