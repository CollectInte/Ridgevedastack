// routes/projects.js
import express from "express";
import multer from "multer";

import db from "./db.js";

const router = express.Router();

/* ------------------------------
   POST → Add Project
------------------------------ */
// File upload config
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/projects"); // make sure this folder exists
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.post("/add", upload.single("image"), (req, res) => {
    const { content, url } = req.body;

    if (!req.file || !content || !url) {
        return res.status(400).json({
            success: false,
            message: "Image, content and url are required"
        });
    }

    const logo_url = "/uploads/projects/" + req.file.filename;

    const sql = `
        INSERT INTO projects (logo_url, content, website_url)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [logo_url, content, url], (err) => {
        if (err) {
            console.error("Insert Error:", err);
            return res.status(500).json({ success: false, message: "Insert failed" });
        }

        res.json({ success: true, message: "Project added successfully" });
    });
});

/* ------------------------------
   GET → Get All Projects
------------------------------ */
router.get("/get/", (req, res) => {
    const sql = "SELECT * FROM projects ORDER BY created_at DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Fetch Error:", err);
            return res.status(500).json({ success: false, message: "Fetch failed" });
        }
      
        res.json({ success: true, data: results });
    });
});


/* ------------------------------
   GET → Get Project by ID
------------------------------ */
router.get("/get/:id/", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM projects WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error("Fetch by ID Error:", err);
            return res.status(500).json({ success: false, message: "Fetch failed" });
        }

        if (results.length === 0) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        res.json({ success: true, data: results[0] });
    });
});


/* ------------------------------
   PUT → Edit Project by ID
------------------------------ */
router.put("/edit/:id/", (req, res) => {
    const { id } = req.params;
    const { logo_url, content, website_url } = req.body;

    if (!logo_url || !content || !website_url) {
        return res.status(400).json({
            success: false,
            message: "logo_url, content and website_url are required."
        });
    }

    const sql = `
        UPDATE projects
        SET logo_url = ?, content = ?, website_url = ?
        WHERE id = ?
    `;

    db.query(sql, [logo_url, content, website_url, id], (err, result) => {
        if (err) {
            console.error("Update Error:", err);
            return res.status(500).json({
                success: false,
                message: "Update failed"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.json({
            success: true,
            message: "Project updated successfully"
        });
    });
});


/* ------------------------------
   DELETE → Delete Project by ID
------------------------------ */
router.delete("/delete/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM projects WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Delete Error:", err);
            return res.status(500).json({ success: false, message: "Delete failed" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Project not found" });
        }

        res.json({ success: true, message: "Project deleted successfully" });
    });
});




export default router;
