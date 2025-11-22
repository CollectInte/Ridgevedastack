import express from "express";
import db from "./db.js";
const router = express.Router();



/* ======================================================
   1. CREATE – Add new Contact Message
====================================================== */
router.post("/add", (req, res) => {
    const { Name, Subject, Email, Phone, Message } = req.body;

    if (!Name || !Subject || !Email || !Phone || !Message) {
        return res.status(400).json({
            status: "error",
            message: "All fields are required",
        });
    }

    const sql =
        "INSERT INTO contactus (Name, Subject, Email, Phone, Message) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [Name, Subject, Email, Phone, Message], (err) => {
        if (err) {
            console.error("❌ Insert failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Database insert failed",
            });
        }

        return res.json({
            status: "success",
            message: "Contact saved successfully",
        });
    });
});

/* ======================================================
   2. READ ALL – Fetch all contact submissions
====================================================== */
router.get("/get", (req, res) => {
    const sql = "SELECT * FROM contactus ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("❌ Fetch failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to fetch contact messages",
            });
        }

        res.json({
            status: "success",
            data: results,
        });
    });
});

/* ======================================================
   3. READ SINGLE – Get one contact message by ID
====================================================== */
router.get("/get/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM contactus WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ Fetch failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to fetch message",
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Message not found",
            });
        }

        res.json({
            status: "success",
            data: result[0],
        });
    });
});

/* ======================================================
   4. UPDATE – Update contact message by ID
====================================================== */
router.put("/edit/:id", (req, res) => {
    const { id } = req.params;
    const { Name, Subject, Email, Phone, Message } = req.body;

    if (!Name || !Subject || !Email || !Phone || !Message) {
        return res.status(400).json({
            status: "error",
            message: "All fields are required for update",
        });
    }

    const sql =
        "UPDATE contactus SET Name=?, Subject=?, Email=?, Phone=?, Message=? WHERE id=?";

    db.query(sql, [Name, Subject, Email, Phone, Message, id], (err, result) => {
        if (err) {
            console.error("❌ Update failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to update message",
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Message not found",
            });
        }

        res.json({
            status: "success",
            message: "Contact updated successfully",
        });
    });
});

/* ======================================================
   5. DELETE SINGLE – Delete message by ID
====================================================== */
router.delete("/delete/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM contactus WHERE id=?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ Delete by ID failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to delete message",
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Message not found",
            });
        }

        res.json({
            status: "success",
            message: "Message deleted successfully",
        });
    });
});

/* ======================================================
   6. DELETE ALL – Remove all contact messages
====================================================== */
router.delete("/delete", (req, res) => {
    const sql = "DELETE FROM contactus";

    db.query(sql, (err) => {
        if (err) {
            console.error("❌ Delete all failed:", err);
            return res.status(500).json({
                status: "error",
                message: "Failed to delete all messages",
            });
        }

        res.json({
            status: "success",
            message: "All contact messages deleted successfully",
        });
    });
});

export default router;
