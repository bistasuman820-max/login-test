const express = require("express");
const { Pool } = require("pg");

const app = express();

// Middleware
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

// PostgreSQL Connection (Neon)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Test database connection
pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL Connected Successfully!");
  })
  .catch((err) => {
    console.error("❌ Database Connection Error:", err);
  });

// Home page
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/signup.html");
});

// Signup route
app.post("/signup", async (req, res) => {
  const { name, age, email, password } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO students (name, age, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, age, email, password]
    );

    console.log("✅ New User Added:", result.rows[0]);

    res.send("Signup Successful!");
  } catch (error) {
    console.error("❌ Signup Error:", error);
    res.status(500).send("Signup Failed");
  }
});

// Login page
app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/login.html");
});

// Login route
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM students WHERE email = $1 AND password = $2",
      [email, password]
    );

    if (result.rows.length > 0) {
      res.send("Login Successful!");
    } else {
      res.send("Invalid Email or Password");
    }
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).send("Login Failed");
  }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});