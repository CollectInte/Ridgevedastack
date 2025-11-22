import express from "express";
import db from "./db.js";

const router = express.Router();
router.use(express.json());


// GET → Fetch all graph data (like PHP version)
router.get("/", (req, res) => {
    const sql = `
        SELECT month_name, month_visitors, month_conversion 
        FROM graph_data
        ORDER BY id ASC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            console.error("DB Error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch graph data"
            });
        }

        // Format JSON EXACTLY like your PHP API
        const formatted = results.map(row => ({
            name: row.month_name,
            visitors: row.month_visitors,
            conversion: row.month_conversion
        }));

        res.json({
            success: true,
            data: formatted
        });
    });
});


// POST → Add Record to graph_data
router.post("/", (req, res) => {
    const { month_name, month_visitors, month_conversion } = req.body;

    if (!month_name || month_visitors === undefined || month_conversion === undefined) {
        return res.status(400).json({
            success: false,
            message: "Invalid input. Provide month_name, month_visitors, month_conversion"
        });
    }

    const sql = `
        INSERT INTO graph_data (month_name, month_visitors, month_conversion)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [month_name, month_visitors, month_conversion], (err, result) => {
        if (err) {
            console.error("DB Error:", err.message);
            return res.status(500).json({
                success: false,
                message: "Failed to store graph data"
            });
        }

        return res.json({
            success: true,
            message: "Graph data added successfully"
        });
    });
});

export default router;
