const express = require("express");
const { Pool } = require("pg");

const app = express();

// Middleware
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

// PostgreSQL connection
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_WhUdG1JiET9y@ep-shiny-heart-azqevsxv.c-3.ap-southeast-1.aws.neon.tech/neondb?sslmode=require",
  ssl: {
    rejectUnauthorized: false,
  },
});


// Test database connection
pool.connect()
    .then(() => {
        console.log("PostgreSQL Connected Successfully!");
    })
    .catch((err) => {
        console.log("Database Connection Error:", err);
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

        console.log("New User Added:");
        console.log(result.rows[0]);

        res.send("Signup Successful!");

    } catch (error) {

        console.log("Signup Error:");
        console.log(error);

        res.send("Signup Failed");

    }

});


// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});