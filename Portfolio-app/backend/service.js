// service.js

const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config(); // Load .env variables

const app = express();
const PORT = process.env.PORT || 5000;

// ===== Middlewares =====
app.use(cors({
  origin: "http://localhost:3000", // 🔒 Change this to your frontend/portfolio URL
  methods: ["POST"]
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ===== Save messages locally =====
const saveMessage = (message) => {
  const file = path.join(__dirname, "messages.json");
  let messages = [];
  try {
    if (fs.existsSync(file)) {
      const data = fs.readFileSync(file, "utf8");
      messages = data ? JSON.parse(data) : [];
    }
  } catch (err) {
    console.error("⚠️ Error reading messages file:", err);
  }

  messages.push(message);

  try {
    fs.writeFileSync(file, JSON.stringify(messages, null, 2));
  } catch (err) {
    console.error("⚠️ Error saving message:", err);
  }
};

// ===== Contact API =====
app.post("/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill all required fields." });
  }

  // Save message locally
  saveMessage({ name, email, subject, message, date: new Date() });

  try {
    // Configure transporter (using Gmail with App Passwords)
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // from .env
        pass: process.env.EMAIL_PASS  // from .env
      }
    });

    // 📩 Send email to YOU
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: subject || "New Contact Form Message",
      html: `
        <h3>New Contact Form Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b><br>${message}</p>
        <p><small>Received at ${new Date().toLocaleString()}</small></p>
      `
    });

    // 🤖 Auto-reply to sender
    await transporter.sendMail({
      from: `"Mohammad Arif Pasha" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Thanks for reaching out!",
      html: `
        <p>Hi <b>${name}</b>,</p>
        <p>Thanks for contacting me. I’ve received your message and will get back to you soon.</p>
        <p>Best regards,<br>Mohammad Arif Pasha</p>
      `
    });

    res.status(200).json({ success: "Message sent successfully!" });
  } catch (error) {
    console.error("❌ Email error:", error);
    res.status(500).json({ error: "Failed to send email." });
  }
});

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
