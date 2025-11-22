import express from "express";
import db from "./db.js";
import cors from "cors";

const router = express.Router();
router.use(cors());
router.use(express.json());

/* ---------------------- CREATE (POST) ---------------------- */
router.post("/add", (req, res) => {
    const { fullName, email, mobile, requirements } = req.body;

    if (!fullName || !email || !mobile || !requirements) {
        return res.status(400).json({
            success: false,
            message: "All fields are required."
        });
    }

    const sql = `
        INSERT INTO service_popup_forms 
        (full_name, email, mobile, requirements) 
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [fullName, email, mobile, requirements], (err, result) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Database error", error: err.message });
        }

        res.json({
            success: true,
            message: "Form submitted successfully",
            id: result.insertId
        });
    });
});

/* ---------------------- READ ALL (GET) ---------------------- */
router.get("/get", (req, res) => {
    const sql = "SELECT * FROM service_popup_forms ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Database fetch failed", error: err.message });
        }
        res.json({ success: true, data: results });
    });
});

/* ---------------------- READ BY ID (GET/:id) ---------------------- */
router.get("/get/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM service_popup_forms WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: "Database error" });

        if (result.length === 0) {
            return res.status(404).json({ success: false, message: "Record not found" });
        }

        res.json({ success: true, data: result[0] });
    });
});

/* ---------------------- UPDATE BY ID (PUT/:id) ---------------------- */
router.put("/edit/:id", (req, res) => {
    const { id } = req.params;
    const { fullName, email, mobile, requirements } = req.body;

    const sql = `
        UPDATE service_popup_forms 
        SET full_name = ?, email = ?, mobile = ?, requirements = ?
        WHERE id = ?
    `;

    db.query(sql, [fullName, email, mobile, requirements, id], (err, result) => {
        if (err) return res.status(500).json({ success: false, message: "Update failed", error: err.message });

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Record not found" });
        }

        res.json({ success: true, message: "Record updated successfully" });
    });
});

/* ---------------------- DELETE BY ID (DELETE/:id) ---------------------- */
router.post("/delete", (req, res) => {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({ status: "error", message: "ID is required" });
    }

    const sql = "DELETE FROM service_popup_forms WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                status: "error",
                message: "Delete failed",
                error: err.message,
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
