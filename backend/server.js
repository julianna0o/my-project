const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Julianna@0811",
  database: "cleanzone",
});

db.connect((err) => {
  if (err) console.log("❌ DB lỗi:", err);
  else console.log("✅ DB connected");
});


// ===== LOGIN =====
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT user_id, username, full_name, role_id FROM users WHERE username=? AND password_hash=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.length > 0) {
        res.json(result[0]); // ✅ có user_id
      } else {
        res.status(401).json({ message: "Sai tài khoản" });
      }
    }
  );
});


// ===== CHECKIN =====
app.post("/checkin", (req, res) => {
  const { user_id } = req.body;

  console.log("👉 CHECKIN:", user_id);

  if (!user_id) {
    return res.status(400).json({ message: "Thiếu user_id" });
  }

  db.query(
    "INSERT INTO working_sessions (user_id, check_in) VALUES (?, NOW())",
    [user_id],
    (err) => {
      if (err) {
        console.log("❌ ERROR:", err);
        return res.status(500).send(err);
      }

      res.json({ message: "Check-in OK" });
    }
  );
});


// ===== CHECKOUT =====
app.post("/checkout", (req, res) => {
  const { user_id } = req.body;

  db.query(
    `UPDATE working_sessions
     SET check_out = NOW(),
         total_hours = TIMESTAMPDIFF(HOUR, check_in, NOW())
     WHERE user_id=? AND check_out IS NULL`,
    [user_id],
    (err) => {
      if (err) return res.status(500).send(err);

      res.json({ message: "Check-out OK" });
    }
  );
});


// ===== HISTORY =====
app.get("/history/:id", (req, res) => {
  db.query(
    "SELECT * FROM working_sessions WHERE user_id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    }
  );
});

app.listen(5000, () => console.log("🚀 Server chạy cổng 5000"));