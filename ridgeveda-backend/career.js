// career.js
import express from "express";
import db from "./db.js";
const router = express.Router();

/* =========================================
   CREATE → Insert Career Form
========================================= */
router.post("/add", (req, res) => {
    const { Name, Email, Contact, Role, Resume } = req.body;

    if (!Name || !Email || !Contact || !Role || !Resume) {
        return res.status(400).json({
            status: "error",
            message: "All fields are required",
        });
    }

    const sql = `
        INSERT INTO careers (Name, Email, Contact, Role, Resume)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [Name, Email, Contact, Role, Resume], (err, result) => {
        if (err) {
            console.error("❌ Insert failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to submit career form",
            });
        }

        res.json({
            status: "success",
            message: "Career form submitted successfully",
            id: result.insertId,
        });
    });
});

/* =========================================
   READ ALL → Get All Careers
========================================= */
router.get("/get", (req, res) => {
    const sql = "SELECT * FROM careers ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("❌ Fetch failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to fetch career data",
            });
        }

        res.json({
            status: "success",
            data: results,
        });
    });
});

/* =========================================
   READ BY ID → Get Single Career
========================================= */
router.get("/get/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM careers WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ Fetch failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Error fetching record",
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Record not found",
            });
        }

        res.json({
            status: "success",
            data: result[0],
        });
    });
});

/* =========================================
   UPDATE → Update Career by ID
========================================= */
router.put("/update/:id", (req, res) => {
    const { id } = req.params;
    const { Name, Email, Contact, Role, Resume } = req.body;

    const sql = `
        UPDATE careers 
        SET Name=?, Email=?, Contact=?, Role=?, Resume=?
        WHERE id=?
    `;

    db.query(sql, [Name, Email, Contact, Role, Resume, id], (err, result) => {
        if (err) {
            console.error("❌ Update failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to update career record",
            });
        }

        res.json({
            status: "success",
            message: "Record updated successfully",
        });
    });
});

/* =========================================
   DELETE → Delete Career by ID
========================================= */
router.delete("/delete/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM careers WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ Delete failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to delete career record",
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Record not found",
            });
        }

        res.json({
            status: "success",
            message: "Record deleted successfully",
        });
    });
});

export default router;
