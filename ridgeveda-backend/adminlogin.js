// routes/adminlogin.js
import express from "express";
import db from "./db.js";
const router = express.Router();


router.post("/", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            status: "error",
            message: "Email and password are required",
        });
    }

    const sql = "SELECT * FROM admin_login WHERE email = ?";

    db.query(sql, [email], (err, rows) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({
                status: "error",
                message: "Database error",
            });
        }

        if (rows.length === 0) {
            return res.json({
                status: "error",
                message: "User not found",
            });
        }

        const user = rows[0];

        if (password === user.password) {
            return res.json({
                status: "success",
                message: "Login successful",
                user: user,
            });
        } else {
            return res.json({
                status: "error",
                message: "Invalid password",
            });
        }
    });
});

export default router;
