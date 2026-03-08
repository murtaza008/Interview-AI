// Ye file app.js hai jo express application ko setup karta hai, middlewares add karta hai jaise JSON parsing, cookies, aur CORS, aur routes ko mount karta hai.

// express framework ko import kar rahe hain jo web server banane ke liye use hota hai.
const express = require("express");

// cookie-parser middleware ko import kar rahe hain jo request mein cookies ko parse karta hai.
const cookieParser = require("cookie-parser");

// cors middleware ko import kar rahe hain jo cross-origin requests ko allow karta hai.
const cors = require("cors");

// express ka naya instance bana rahe hain jo hamara main app hoga.
const app = express();

// express.json() middleware use kar rahe hain jo incoming requests ka JSON body ko parse karta hai.
app.use(express.json());

// cookie-parser middleware use kar rahe hain jo cookies ko handle karta hai.
app.use(cookieParser());

// cors middleware use kar rahe hain, origin ko environment variable se ya default localhost se set kar rahe hain, aur credentials (cookies) ko allow kar rahe hain.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

/* sab routes yahan require kar rahe hain */
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

/* sab routes yahan use kar rahe hain */
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

// app ko export kar rahe hain taake doosri files mein use kar sakein.
module.exports = app;
