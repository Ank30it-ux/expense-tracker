const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// MySQL Pool (Better than single connection)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ------------------- ROUTES -------------------

// ✅ Get All Expenses
app.get("/expenses", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM ankit_expense_tracker ORDER BY id DESC",
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Get Single Expense
app.get("/expenses/:id", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM ankit_expense_tracker WHERE id = ?",
      [req.params.id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Add Expense
app.post("/expenses", async (req, res) => {
  try {
    const { name, amount, category, date } = req.body;

    const [result] = await pool.query(
      "INSERT INTO ankit_expense_tracker (name, amount, category, date) VALUES (?, ?, ?, ?)",
      [name, amount, category, date],
    );

    res.status(201).json({
      message: "Expense added successfully",
      id: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Update Expense
app.put("/expenses/:id", async (req, res) => {
  try {
    const { name, amount, category, date } = req.body;

    const [result] = await pool.query(
      "UPDATE ankit_expense_tracker SET name = ?, amount = ?, category = ?, date = ? WHERE id = ?",
      [name, amount, category, date, req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ Delete Expense
app.delete("/expenses/:id", async (req, res) => {
  try {
    const [result] = await pool.query(
      "DELETE FROM ankit_expense_tracker WHERE id = ?",
      [req.params.id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ------------------- SERVER -------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
