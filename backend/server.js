require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");
const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("../frontend"));

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query = `SELECT * FROM users WHERE email = ? AND password = ?`;

  db.query(query, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, error: err.message });
    }

    if (results.length > 0) {
      res.json({
        success: true,
        user: {
          id: results[0].id,
          name: results[0].name,
          role: results[0].role,
        },
      });
    } else {
      res.json({ success: false });
    }
  });
});

app.post("/apply-leave", (req, res) => {
  const { user_id, leave_type, start_date, end_date, reason } = req.body;

  const query = `INSERT INTO leave_requests(user_id, leave_type, start_date, end_date, reason, status)
  VALUES(?, ?, ?, ?, ?, 'pending')`;

  db.query(
    query,
    [user_id, leave_type, start_date, end_date, reason],
    (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, error: err.message });
      }

      res.json({
        success: true,
        message: "Leave applied successfully",
      });
    },
  );
});

app.post("/update-leave-status", (req, res) => {
  const { leave_id, status } = req.body;

  const query = `update leave_requests set status = ? where id = ?`;

  db.query(query, [status, leave_id], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.affectedRows === 0) {
      return res.json({
        success: false,
        message: "leave request not found",
      });
    }

    res.json({
      success: true,
      message: "Leave status updated successfully",
    });
  });
});

app.get("/get-leaves/:userId", (req, res) => {
  const userId = req.params.userId;

  const query = `select * from leave_requests where user_id = ?`;

  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.json({
        success: true,
        message: "No leave requests found",
      });
    }

    res.json({
      success: true,
      leaves: results,
    });
  });
});

app.get("/get-all-leave-requests", (req, res) => {
  const query = `select * from leave_requests order by id desc`;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.json({
        success: true,
        message: "No leave requests found",
      });
    }

    res.json({
      success: true,
      leaves: results,
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
