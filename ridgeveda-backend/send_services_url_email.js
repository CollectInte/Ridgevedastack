import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

// POST: Send strategy call email
router.post("/", async (req, res) => {
    const { url } = req.body;

    // Validate input
    if (!url) {
        return res.status(400).json({
            status: "error",
            message: "Website URL is required.",
        });
    }

    try {
        // Create transporter (Use your SMTP details here)
        const transporter = nodemailer.createTransport({
            host: "smtp.zoho.in",   // change based on your SMTP provider
            port: 465,
            secure: true,
            auth: {
                user: "noreply@collectintel.in", // your email
                pass: "YOUR_EMAIL_PASSWORD",     // your email password
            },
        });

        // Email content
        const mailOptions = {
            from: "noreply@collectintel.in",
            to: "info@collectintel.in",
            subject: "New Strategy Call Request",
            html: `
                <h2>Website URL Submitted</h2>
                <p><strong>Website URL:</strong> <a href="${url}">${url}</a></p>
            `,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return res.json({
            status: "success",
            message: "Email sent successfully.",
        });

    } catch (error) {
        console.error("❌ Email sending failed:", error);
        return res.status(500).json({
            status: "error",
            message: "Failed to send email.",
        });
    }
});

export default router;
