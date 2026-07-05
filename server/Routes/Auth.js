//server/Routes/Auth.js
const express = require("express");
const router = express.Router();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const MemberModel = require("../models/member.js");
const authenticate = require("../middlewares/authenticate.js");
dotenv.config();
//import nodemailer for sending forgot password emails
const nodemailer = require("nodemailer");
//configure emailer transporter with gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_APP_PASSWORD, // Gmail App Password (NOT regular password)
  },
});
//User signup
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;
    //validation of all fields
    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }
    const existingUser = await MemberModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }
    // Hash password and create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new MemberModel({
      fullName,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    // Send welcome email
    try {
      // Welcome Email Template for Epistoria
      const welcomeMailOptions = {
        from: `"Epistoria AI" <${process.env.EMAIL_USER}>`,
        to: email,
        subject:
          "🚀 Welcome to Epistoria - Your AI Storytelling Journey Starts Now",
        html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to Epistoria AI</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      width: 100% !important;
      background-color: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .wrapper {
      width: 100%;
      background-color: #f8fafc;
      padding: 40px 12px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.03);
    }
    .header {
      padding: 40px 32px;
      text-align: center;
      background: linear-gradient(135deg, #9333ea 0%, #0f172a 100%);
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    .brand-icon {
      width: 32px;
      height: 32px;
      background-color: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brand-title {
      font-size: 28px;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.5px;
      margin: 0;
    }
    .hero-text {
      font-size: 20px;
      font-weight: 600;
      color: #ffffff;
      margin: 0;
      opacity: 0.95;
    }
    .content {
      padding: 40px 32px;
    }
    .greeting {
      font-size: 18px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 16px;
    }
    .message {
      font-size: 15px;
      color: #475569;
      line-height: 1.7;
      margin-bottom: 32px;
    }
    .cta-button {
      display: inline-block;
      padding: 16px 32px;
      background: linear-gradient(135deg, #9333ea 0%, #0f172a 100%);
      color: #ffffff;
      text-decoration: none;
      border-radius: 10px;
      font-weight: 600;
      font-size: 16px;
      text-align: center;
      margin-bottom: 40px;
    }
    .section-title {
      font-size: 20px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 24px;
      text-align: center;
    }
    .features-grid {
      margin-bottom: 40px;
    }
    .feature-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 24px;
      margin-bottom: 16px;
    }
    .feature-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
    }
    .feature-icon {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }
    .icon-purple { background: linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(147, 51, 234, 0.05) 100%); }
    .icon-blue { background: linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%); }
    .icon-pink { background: linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(236, 72, 153, 0.05) 100%); }
    .icon-emerald { background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%); }
    .feature-title {
      font-size: 16px;
      font-weight: 600;
      color: #0f172a;
      margin: 0;
    }
    .feature-tag {
      font-size: 11px;
      font-weight: 600;
      color: #64748b;
      background-color: #ffffff;
      padding: 4px 10px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-left: auto;
    }
    .feature-desc {
      font-size: 14px;
      color: #64748b;
      line-height: 1.6;
      margin: 0;
    }
    .steps-container {
      display: flex;
      gap: 12px;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }
    .step-card {
      flex: 1;
      min-width: 120px;
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 20px 16px;
      text-align: center;
    }
    .step-number {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #9333ea 0%, #0f172a 100%);
      color: #ffffff;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 16px;
      margin: 0 auto 12px;
    }
    .step-title {
      font-size: 15px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 4px;
    }
    .step-desc {
      font-size: 12px;
      color: #64748b;
      margin: 0;
    }
    .tips-section {
      background: linear-gradient(135deg, rgba(147, 51, 234, 0.05) 0%, rgba(15, 23, 42, 0.05) 100%);
      border: 1px solid #e2e8f0;
      border-left: 4px solid #9333ea;
      border-radius: 10px;
      padding: 24px;
      margin-bottom: 32px;
    }
    .tips-title {
      font-size: 16px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .tips-list {
      margin: 0;
      padding-left: 20px;
    }
    .tips-list li {
      font-size: 14px;
      color: #475569;
      line-height: 1.7;
      margin-bottom: 8px;
    }
    .footer {
      padding: 32px;
      text-align: center;
      background-color: #f8fafc;
      border-top: 1px solid #f1f5f9;
    }
    .footer-text {
      font-size: 13px;
      color: #94a3b8;
      margin-bottom: 16px;
    }
    .footer-links {
      margin: 16px 0;
    }
    .footer-links a {
      color: #64748b;
      text-decoration: none;
      font-size: 12px;
      margin: 0 8px;
    }
    .footer-links a:hover {
      text-decoration: underline;
    }
    .social-links {
      margin-top: 20px;
    }
    .social-links a {
      display: inline-block;
      margin: 0 8px;
      color: #64748b;
      text-decoration: none;
    }
    @media screen and (max-width: 600px) {
      .container { border-radius: 0; }
      .content { padding: 32px 20px; }
      .header { padding: 32px 20px; }
      .steps-container { flex-direction: column; }
      .step-card { min-width: 100%; }
      .feature-header { flex-direction: column; align-items: flex-start; }
      .feature-tag { margin-left: 0; margin-top: 8px; }
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">

      <!-- Header -->
      <div class="header">
        <div class="brand">
          <div class="brand-icon">
            <span style="color: white; font-size: 18px;">✨</span>
          </div>
          <h1 class="brand-title">Epistoria AI</h1>
        </div>
        <p class="hero-text">Welcome to the Future of Storytelling</p>
      </div>

      <!-- Main Content -->
      <div class="content">
        <h2 class="greeting">Hello ${fullName || "Storyteller"}! 👋</h2>
        <p class="message">
          We're thrilled to have you join Epistoria AI, where your imagination meets cutting-edge artificial intelligence to create extraordinary stories.<br><br>
          Your account is now active and ready to transform your creative ideas into immersive narratives with voice narration, animated companions, and professional exports.
        </p>

        <center>
          <p class="cta-button">
            🚀 Start Creating Stories
          </p>
        </center>

        <!-- Features Section -->
        <h3 class="section-title">🎯 What You Can Do with Epistoria</h3>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-header">
              <div class="feature-icon icon-purple">✨</div>
              <div style="flex: 1;">
                <h4 class="feature-title">AI-Powered Story Generation</h4>
              </div>
              <span class="feature-tag">Core Tech</span>
            </div>
            <p class="feature-desc">
              Proprietary AI engines blend fantasy, sci-fi, and mystery into coherent, engaging plots tailored to your prompts.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-header">
              <div class="feature-icon icon-blue">🔊</div>
              <div style="flex: 1;">
                <h4 class="feature-title">Neural Voice Engine</h4>
              </div>
              <span class="feature-tag">Audio</span>
            </div>
            <p class="feature-desc">
              Ultra-realistic text-to-speech with emotive mapping, offering multiple distinct character voices and dialects.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-header">
              <div class="feature-icon icon-pink">👥</div>
              <div style="flex: 1;">
                <h4 class="feature-title">Avatar Companion</h4>
              </div>
              <span class="feature-tag">Visual</span>
            </div>
            <p class="feature-desc">
              Interactive animated avatars that lip-sync and emote in real-time as your story unfolds on screen.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-header">
              <div class="feature-icon icon-emerald">💾</div>
              <div style="flex: 1;">
                <h4 class="feature-title">Multi-Format Export</h4>
              </div>
              <span class="feature-tag">Utility</span>
            </div>
            <p class="feature-desc">
              Seamlessly export to MP3 audiobooks, PDF manuscripts, or shareable web links for your audience.
            </p>
          </div>
        </div>

        <!-- Steps Section -->
        <h3 class="section-title">📚 How to Create Your First Story</h3>
        <div class="steps-container">
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="step-title">Prompt</div>
            <p class="step-desc">Define genre & tone</p>
          </div>
          <div class="step-card">
            <div class="step-number">02</div>
            <div class="step-title">Generate</div>
            <p class="step-desc">AI weaves the plot</p>
          </div>
          <div class="step-card">
            <div class="step-number">03</div>
            <div class="step-title">Narrate</div>
            <p class="step-desc">Voice & Avatar sync</p>
          </div>
          <div class="step-card">
            <div class="step-number">04</div>
            <div class="step-title">Publish</div>
            <p class="step-desc">Export & Share</p>
          </div>
        </div>

        <!-- Tips Section -->
        <div class="tips-section">
          <div class="tips-title">
            💡 <span>Pro Tips for Amazing Stories</span>
          </div>
          <ul class="tips-list">
            <li><strong>Be Specific:</strong> The more detailed your prompt, the richer your story becomes</li>
            <li><strong>Experiment with Genres:</strong> Try mixing fantasy with sci-fi or mystery with romance</li>
            <li><strong>Use Voice Options:</strong> Different narrators bring unique emotions to your tale</li>
            <li><strong>Save Your Favorites:</strong> Build your personal library of generated masterpieces</li>
          </ul>
        </div>

        <p class="message" style="margin-bottom: 0;">
          Need help getting started? Our support team is here to assist you every step of the way.<br><br>
          Happy storytelling! 🎉<br>
          <strong>— The Epistoria Team</strong>
        </p>
      </div>

      <!-- Footer -->
      <div class="footer">
        <p class="footer-text">
          © ${new Date().getFullYear()} Epistoria AI. All rights reserved.<br>
          Sent to <strong>${email}</strong>
        </p>
      </div>

    </div>
  </div>
</body>
</html>`,
      };
      await transporter.sendMail(welcomeMailOptions);
      console.log("Welcome email sent successfully to:", email);
    } catch (emailError) {
      // Don't fail signup if email fails
      console.error("Failed to send welcome email:", emailError);
    }

    // Create token and return user + token to client
    const token = jwt.sign(
      {
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        createdAt: newUser.createdAt,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.status(201).json({
      token,
      user: {
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
      },
    });
  } catch (err) {
    console.error("Error during signup:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//user login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  //validation of email
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await MemberModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    //check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token = jwt.sign(
      {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.json({
      token,
      user: { _id: user._id, fullName: user.fullName, email: user.email },
    });
  } catch (err) {
    console.error("Error during login:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ==========================================
// ROUTE 1: Send OTP to Email
// POST /api/auth/send-otp
// Body: { email }
// ==========================================
router.post("/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if user exists
    const user = await MemberModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email" });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Set OTP and expiration (5 minutes from now)
    user.resetOTP = otp;
    user.resetOTPExpires = Date.now() + 5 * 60 * 1000; // 5 minutes
    await user.save();

    // Email content with enhanced mobile responsiveness and starry theme
    const mailOptions = {
      from: `"Epistoria AI" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `🔐 Verification Code: ${otp} - Epistoria AI`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Account - Epistoria AI</title>
  <style>
    /* Professional minimal reset */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      width: 100% !important;
      background-color: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .wrapper {
      width: 100%;
      background-color: #f8fafc;
      padding: 40px 12px;
    }

    .container {
      max-width: 520px;
      margin: 0 auto;
      background-color: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.03), 0 2px 4px -1px rgba(0,0,0,0.02);
    }

    .header {
      padding: 32px 28px 28px;
      text-align: center;
      border-bottom: 1px solid #f1f5f9;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
    }


    .brand-title {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.4px;
      background: linear-gradient(135deg, #9333ea 0%, #0f172a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin: 0;
    }

    .content {
      padding: 40px 32px 36px;
    }

    .greeting {
      font-size: 18px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 14px;
    }

    .message {
      font-size: 15px;
      color: #475569;
      line-height: 1.65;
      margin-bottom: 32px;
    }

    .otp-section {
      background: linear-gradient(135deg, rgba(147, 51, 234, 0.05) 0%, rgba(15, 23, 42, 0.05) 100%);
      border: 2px solid #e2e8f0;
      border-radius: 10px;
      padding: 28px 24px;
      text-align: center;
      margin: 0 0 32px;
      position: relative;
      overflow: hidden;
    }

    .otp-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #9333ea 0%, #0f172a 100%);
    }

    .otp-label {
      font-size: 12px;
      font-weight: 700;
      color: #64748b;
      text-transform: uppercase;
      letter-spacing: 1.1px;
      margin-bottom: 12px;
    }

    .otp-code {
      font-family: 'SF Mono', 'Courier New', Consolas, monospace;
      font-size: 40px;
      font-weight: 700;
      background: linear-gradient(135deg, #9333ea 0%, #0f172a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: 8px;
      margin: 0;
    }

    .notice {
      font-size: 13.5px;
      color: #64748b;
      line-height: 1.5;
      text-align: center;
    }

    .footer {
      padding: 28px 32px;
      text-align: center;
      background-color: #f8fafc;
      border-top: 1px solid #f1f5f9;
      font-size: 12.5px;
      color: #94a3b8;
    }

    .footer a {
      color: #64748b;
      text-decoration: none;
    }

    .footer a:hover {
      text-decoration: underline;
    }

    /* Mobile */
    @media screen and (max-width: 480px) {
      .container { border-radius: 0; }
      .content { padding: 32px 24px; }
      .otp-code { font-size: 34px; letter-spacing: 6px; }
      .brand-title { font-size: 22px; }
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">

      <div class="header">
        <div class="brand">
          <h1 class="brand-title">Epistoria AI</h1>
        </div>
      </div>

      <div class="content">
        <h2 class="greeting">Verify your email address</h2>
        <p class="message">
          Hello ${user.fullName || "there"},<br><br>
          Please use the following verification code to complete your request. This code is valid for a single use and expires soon.
        </p>

        <div class="otp-section">
          <p class="otp-label">Verification Code</p>
          <h3 class="otp-code">${otp}</h3>
        </div>

        <p class="notice">
          If you did not request this code, you can safely ignore this email.<br>
          This code will expire in 10 minutes.
        </p>
      </div>

      <div class="footer">
        <p>
          © ${new Date().getFullYear()} Epistoria AI. Sent to <strong>${email}</strong><br>
          <a href="#">Privacy</a> • <a href="#">Support</a>
        </p>
      </div>

    </div>
  </div>
</body>
</html>`,
    };
    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: "OTP sent successfully to your email",
      email: email,
    });
  } catch (error) {
    console.error("Send OTP error:", error);
    res.status(500).json({ message: "Failed to send OTP. Please try again." });
  }
});

// ==========================================
// ROUTE 2: Verify OTP
// POST /api/auth/verify-otp
// Body: { email, otp }
// ==========================================
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    // Validate input
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    // Find user
    const user = await MemberModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if OTP exists
    if (!user.resetOTP) {
      return res
        .status(400)
        .json({ message: "No OTP found. Please request a new one." });
    }

    // Check if OTP has expired
    if (Date.now() > user.resetOTPExpires) {
      // Clear expired OTP
      user.resetOTP = null;
      user.resetOTPExpires = null;
      await user.save();
      return res
        .status(400)
        .json({ message: "OTP has expired. Please request a new one." });
    }

    // Verify OTP matches
    if (user.resetOTP !== otp) {
      return res
        .status(400)
        .json({ message: "Invalid OTP. Please try again." });
    }

    res.status(200).json({
      message: "OTP verified successfully",
      valid: true,
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res
      .status(500)
      .json({ message: "Failed to verify OTP. Please try again." });
  }
});

// ==========================================
// ROUTE 3: Reset Password
// POST /api/auth/reset-password
// Body: { email, otp, newPassword }
// ==========================================
router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // Validate input
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate password length
    if (newPassword.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters long" });
    }

    // Find user
    const user = await MemberModel.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify OTP one final time
    if (!user.resetOTP || user.resetOTP !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (Date.now() > user.resetOTPExpires) {
      user.resetOTP = null;
      user.resetOTPExpires = null;
      await user.save();
      return res
        .status(400)
        .json({ message: "OTP has expired. Please request a new one." });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password and clear OTP fields
    user.password = hashedPassword;
    user.resetOTP = null;
    user.resetOTPExpires = null;
    await user.save();

    res.status(200).json({
      message:
        "Password reset successful. You can now login with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res
      .status(500)
      .json({ message: "Failed to reset password. Please try again." });
  }
});

// ==========================================
// View Profile
// GET /api/auth/profile
// Protected — requires JWT
// ==========================================
router.get("/profile", authenticate, async (req, res) => {
  try {
    const user = await MemberModel.findById(req.user._id).select(
      "fullName email createdAt",
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      fullName: user.fullName,
      email: user.email,
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error("View profile error:", error);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
});

// ==========================================
// Update Profile
// PUT /api/auth/profile
// Body: { fullName?, email? }
// Protected — requires JWT
// ==========================================
router.put("/profile", authenticate, async (req, res) => {
  try {
    const { fullName, email } = req.body;

    if (!fullName && !email) {
      return res
        .status(400)
        .json({
          message: "At least one field (fullName or email) is required",
        });
    }

    // If email is being changed, check it's not taken
    if (email) {
      const existing = await MemberModel.findOne({
        email: email.toLowerCase(),
        _id: { $ne: req.user._id },
      });
      if (existing) {
        return res.status(400).json({ message: "Email already in use" });
      }
    }

    const updates = {};
    if (fullName) updates.fullName = fullName;
    if (email) updates.email = email.toLowerCase();

    const updatedUser = await MemberModel.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true },
    ).select("fullName email");

    res.json({
      fullName: updatedUser.fullName,
      email: updatedUser.email,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: "Failed to update profile" });
  }
});

// ==========================================
// Change Password
// POST /api/auth/change-password
// Body: { currentPassword, newPassword }
// Protected — requires JWT
// ==========================================
router.post("/change-password", authenticate, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Current password and new password are required" });
    }

    if (newPassword.length < 8) {
      return res
        .status(400)
        .json({ message: "New password must be at least 8 characters" });
    }

    const user = await MemberModel.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    console.error("Change password error:", error);
    res.status(500).json({ message: "Failed to change password" });
  }
});

module.exports = router;
