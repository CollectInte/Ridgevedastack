// index.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

// Import Routes
import contactRoutes from "./contactus.js";
import adminlogin from "./adminlogin.js";
import addblog from "./blog.js";
import servicesRoutes from "./services_submission.js";
import servicesUrlSubmission from "./services_url_submission.js";
import sendFormEmail from "./send_services_email.js";
import strategyCallEmail from "./send_services_url_email.js";
import graphData from "./graphData.js";
import servicePopupRoutes from "./services_popup_forms.js";
import projects from './projects.js';
import emailTemplate from './emailTemplate.js';
import career from './career.js';
const app = express();
app.use("/uploads", express.static("uploads"));

app.use(cors({
    origin: ["https://ridgeveda.com", "https://www.ridgeveda.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(bodyParser.json({ limit: "4gb" }));
app.use(bodyParser.urlencoded({ extended: true, limit: "4gb" }));


// Main Routes
app.use("/contact", contactRoutes);
app.use("/adminlogin", adminlogin);
app.use("/blogs", addblog);
app.use("/services", servicesRoutes);
app.use("/services-url", servicesUrlSubmission);
app.use("/send-services-email", sendFormEmail);
app.use("/send-services-url-email", strategyCallEmail);
app.use("/graph-data", graphData);
app.use("/service-popup", servicePopupRoutes);
app.use('/projects',projects);
app.use("/email-template",emailTemplate);
app.use("/career",career);
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
