const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "myowl",
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Failed");
    console.log(err);
  } else {
    console.log("Connected To MySQL");
  }
});

// Get All Users
app.get("/myowl", (req, res) => {
  const sql = "SELECT * FROM myowl";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch users",
        error: err.message,
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  });
});

// Register User
app.post("/register", (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and Password are required",
    });
  }

  const sql = "INSERT INTO user(Gmail, Password) VALUES (?, ?)";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Failed to register user",
        error: err.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      userId: result.insertId,
    });
  });
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
