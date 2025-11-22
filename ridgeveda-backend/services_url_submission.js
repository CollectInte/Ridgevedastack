// services_url_submission.js
import express from "express";
import db from "./db.js";

const router = express.Router();

/* =========================================
   POST: Submit Website URL
========================================= */
router.post("/submit-url", (req, res) => {
    const { websiteUrl } = req.body;

    if (!websiteUrl) {
        return res.status(400).json({
            success: false,
            message: "Website URL is required."
        });
    }

    const sql = `
        INSERT INTO services_url_submisssion (websiteUrl)
        VALUES (?)
    `;

    db.query(sql, [websiteUrl], (err) => {
        if (err) {
            console.error("❌ Database Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error: " + err.message
            });
        }

        return res.json({
            success: true,
            message: "URL submitted successfully"
        });
    });
});

export default router;
