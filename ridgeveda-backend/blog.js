import express from "express";
import db from "./db.js";
const router = express.Router();


/* ---------------------------------------------
   1. GET ALL BLOG DOCUMENTS
---------------------------------------------- */
router.get("/get", (req, res) => {
    const sql = "SELECT id, document, image, title FROM addblogdocuments";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("❌ Fetch Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database fetch failed."
            });
        }

        if (results.length === 0) {
            return res.json({
                success: false,
                message: "No documents found"
            });
        }

        res.json({
            success: true,
            data: results
        });
    });
});

/* ---------------------------------------------
   2. GET BLOG BY TITLE
---------------------------------------------- */
router.get("/get/:title", (req, res) => {
    const { title } = req.query;

    if (!title) {
        return res.status(400).json({
            success: false,
            message: "Missing 'title' parameter."
        });
    }

    const sql = "SELECT * FROM addblogdocuments WHERE title = ?";

    db.query(sql, [title], (err, result) => {
        if (err) {
            console.error("❌ Fetch Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error."
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found."
            });
        }

        res.json({
            success: true,
            data: result[0]
        });
    });
});

/* ---------------------------------------------
   3. DELETE BLOG BY ID
---------------------------------------------- */
router.delete("/delete/:id", (req, res) => {
    const { id } = req.params;  // <-- FIXED

    if (!id || isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid ID."
        });
    }

    const sql = "DELETE FROM addblogdocuments WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ Delete Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to delete blog post."
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found."
            });
        }

        res.json({
            success: true,
            message: "Blog post deleted successfully."
        });
    });
});


/* ---------------------------------------------
   4. PUT: GET BLOG BY ID
---------------------------------------------- */
router.put("/edit/:id", (req, res) => {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({
            success: false,
            message: "ID is required."
        });
    }

    const sql = "SELECT * FROM addblogdocuments WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("❌ DB Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error."
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Blog post not found."
            });
        }

        res.json({
            success: true,
            message: "Blog post retrieved successfully.",
            data: result[0]
        });
    });
});

/* ---------------------------------------------
   5. POST: ADD BLOG DOCUMENT (your original code)
---------------------------------------------- */
router.post("/add", (req, res) => {
    const { document, image, title } = req.body;

    if (!document || !image || !title) {
        return res.status(400).json({
            success: false,
            message: "Invalid input. Provide document, image, and title."
        });
    }

    const sql =
        "INSERT INTO addblogdocuments (document, image, title) VALUES (?, ?, ?)";

    db.query(sql, [document, image, title], (err) => {
        if (err) {
            console.error("❌ Insert Error:", err);
            return res.status(500).json({
                success: false,
                message: "Failed to store blog post."
            });
        }

        res.json({
            success: true,
            message: "Blog post added successfully."
        });
    });
});
// Fetch blog by title
router.get("/getblogbytitle", (req, res) => {
    const { title } = req.query;

    if (!title) {
        return res.status(400).json({
            success: false,
            message: "Missing 'title' parameter.",
        });
    }

    const sql = "SELECT * FROM addblogdocuments WHERE title = ?";

    db.query(sql, [title], (err, result) => {
        if (err) {
            console.error("Database Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error.",
            });
        }

        if (result.length > 0) {
            return res.json({
                success: true,
                data: result[0],
            });
        }

        return res.status(404).json({
            success: false,
            message: "Blog not found.",
        });
    });
});
export default router;
