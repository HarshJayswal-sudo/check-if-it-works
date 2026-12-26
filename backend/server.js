const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [];

// Test backend
app.get("/", (req, res) => {
    res.send("Backend is running!");
});

// Register student
app.post("/register", (req, res) => {

    const { name, email } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.includes("@")
    ) {
        return res.status(400).json({
            message: "Valid name and email are required"
        });
    }

    const student = {
        id: students.length + 1,
        name: name.trim(),
        email: email.trim()
    };

    students.push(student);

    res.status(201).json({
        message: "Registration successful!",
        student: student
    });
});

// Get registered students
app.get("/students", (req, res) => {
    res.json(students);
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});