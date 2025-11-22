import express from "express";
import db from "./db.js";

const router = express.Router();

router.get("/getblogbytitle", (req, res) => {
    const { title } = req.query;
    
    if (!title) {
        return res.status(400).json({
            success: false,
            message: "Missing 'title' parameter.",
        });
    }

    const sql = "SELECT * FROM addblogdocuments WHERE title = ?";
    db.query(sql, [title], (err, rows) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error: " + err.message,
            });
        }

        if (rows.length > 0) {
            return res.status(200).json({
                success: true,
                data: rows[0],
            });
        } else {
            return res.status(404).json({
                success: false,
                message: "Blog post not found.",
            });
        }
    });
});

export default router;
