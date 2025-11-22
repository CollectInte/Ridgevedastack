// services.js
import express from "express";
import db from "./db.js";

const router = express.Router();

/* ============================
   POST: Submit Service Form
============================ */
router.post("/submit-services", (req, res) => {
    const { firstName, email, website, phone, requirements } = req.body;

    if (!firstName || !email) {
        return res.status(400).json({
            success: false,
            message: "firstName and email are required"
        });
    }

    const sql = `
        INSERT INTO services_submissions 
        (first_name, email, website, phone_no, requirements)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [firstName, email, website, phone, requirements], (err, result) => {
        if (err) {
            console.error("❌ Database Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error: " + err.message
            });
        }

        res.json({
            success: true,
            message: "Form submitted successfully"
        });
    });
});

export default router;
