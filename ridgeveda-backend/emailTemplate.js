// routes/emailTemplate.js
import express from "express";
import db from "./db.js";
import fs from "fs";
import path from "path";


const router = express.Router();

// Allow static access to /uploads folder
// Add in index.js:
// app.use("/uploads", express.static("uploads"));

/* =============================
    POST: Save Email Template
============================= */
router.post("/", (req, res) => {
    const { client_name, email_content, recipient_email, image } = req.body;

    // Validate fields
    if (!client_name || !email_content || !recipient_email || !image) {
        return res.status(400).json({
            success: false,
            message: "All fields including base64 image are required.",
        });
    }

    let base64Image = image;
    let imageExtension;

    // Extract and decode base64 image
    const match = base64Image.match(/^data:image\/(\w+);base64,/);

    if (!match) {
        return res.status(400).json({
            success: false,
            message: "Malformed image data.",
        });
    }

    imageExtension = match[1]; // jpg/png/webp
    base64Image = base64Image.replace(/^data:image\/\w+;base64,/, "");

    let imageBuffer = Buffer.from(base64Image, "base64");

    // Save image locally
    const fileName = `email_${Date.now()}.${imageExtension}`;
    const uploadPath = path.join("uploads", fileName);

    try {
        fs.writeFileSync(uploadPath, imageBuffer);
    } catch (err) {
        console.error("Image Save Error:", err);
        return res.status(500).json({
            success: false,
            message: "Failed to save image.",
        });
    }

    // Public URL (change domain if needed)
    const image_url = `http://localhost:5000/uploads/${fileName}`;

    // Insert into database
    const sql = `
        INSERT INTO emailTemplate 
        (client_name, image_url, email_content, recipient_email)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [client_name, image_url, email_content, recipient_email],
        (err, result) => {
            if (err) {
                console.error("SQL Insert Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database insert failed.",
                });
            }

            res.json({
                success: true,
                message: "Email template saved successfully.",
            });
        }
    );
});

export default router;
