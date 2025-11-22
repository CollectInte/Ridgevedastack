import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

/* ================================
   POST: Send Email
================================ */
router.post("/", async (req, res) => {
    const { firstName, email, website, phone, requirements } = req.body;

    if (!firstName || !email || !requirements) {
        return res.status(400).json({
            status: "error",
            message: "Required fields missing."
        });
    }

    try {
        // SMTP Transporter
        const transporter = nodemailer.createTransport({
            host: "smtp.zoho.in",
            port: 587,
            secure: false,
            auth: {
                user: "info@ridgeveda.com",
                pass: "MWcSEKZTsYfU"
            },
        });

        /* ========================
         * 1️⃣ Email to Business
         * ========================
         */
        await transporter.sendMail({
            from: "info@ridgeveda.com",
            to: "info@ridgeveda.com",
            subject: `New Form Submission - ${firstName}`,
            html: `
                <h2>New Customer Query</h2>
                <p><strong>Name:</strong> ${firstName}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Website:</strong> ${website}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Requirements:</strong> ${requirements}</p>
            `,
            replyTo: email
        });

        console.log("Admin email sent successfully");

        /* ========================
         * 2️⃣ Auto Reply to User
         * ========================
         */
        await transporter.sendMail({
            from: "info@ridgeveda.com",
            to: email,
            subject: "We Received Your Request | RidgeVeda",
            html: `
                <h2>Hello ${firstName},</h2>

                <p>Thank you for reaching out to <strong>RidgeVeda</strong>! 🙌</p>

                <p>We have received your message and one of our team members will get in touch with you shortly.</p>

                <br/>
                <p style="margin-bottom:0;"><strong>Your Submitted Details:</strong></p>
                <ul style="margin-top:5px;">
                    <li><strong>Name:</strong> ${firstName}</li>
                    <li><strong>Email:</strong> ${email}</li>
                    <li><strong>Website:</strong> ${website || "N/A"}</li>
                    <li><strong>Phone:</strong> ${phone || "N/A"}</li>
                    <li><strong>Requirements:</strong> ${requirements}</li>
                </ul>

                <br/>
                <p>If you have any questions, feel free to reply to this email.</p>

                <p>Warm Regards,<br/>RidgeVeda Team</p>
            `
        });

        console.log("User email sent successfully");

        return res.json({
            status: "success",
            message: "Emails sent to business and user successfully"
        });

    } catch (err) {
        console.error("Email Error:", err);
        return res.status(500).json({
            status: "error",
            message: "Failed to send email.",
            error: err.message
        });
    }
});

export default router;
