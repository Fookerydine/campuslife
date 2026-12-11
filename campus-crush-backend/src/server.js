const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const authMiddleware = require("./middleware/authMiddleware")
const path = require("path");

const http = require("http");


require("dotenv").config();

const app = express();
app.set("trust proxy", 1);
const httpServer = http.createServer(app);

const chatRoutes = require("./routes/chatRoutes");
const storyRoutes = require("./routes/storyRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const { initializeSocket } = require("./config/socket");

initializeSocket(httpServer);

// Security middleware
app.use(helmet({
    crossOriginResourcePolicy: {
        policy: "cross-origin"
    }
}));

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

const corsOptions = {
    origin: [
        "https://campuslife.in",
        "https://www.campuslife.in",
        "https://campuslife-campus-crush-frontend.vercel.app"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));

app.use(express.json());

app.use("/api/chat", chatRoutes);

// Authentication rate limiter
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api/auth", authLimiter);

// Authentication routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/profiles", require("./routes/profileRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/connections", require("./routes/connectionRoutes"));
app.use("/api/stories", require("./routes/storyRoutes"));
app.use("/api/interactions", require("./routes/interactionRoutes"));
app.use("/api/follows", require("./routes/followRoutes"));
app.use("/api/colleges", require("./routes/collegeRoutes"));
app.use("/api/societies", require("./routes/societyRoutes"));
app.use("/api/verification", require("./routes/verificationRoutes"));
app.use("/api/verification/college", require("./routes/collegeVerificationRoutes"));
app.use("/api/admin/verification", require("./routes/adminVerificationRoutes"));
app.use("/api/admin/colleges", require("./routes/adminCollegeRoutes"));
app.use("/api/admin/users", require("./routes/adminUserRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

app.get("/api/admin/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Admin route is working"
    });
});

// Home route
app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Welcome to Campus Crush API",
        version: "1.0.0"
    });

});

// Server
const PORT = process.env.PORT || 5000;

const {
    requireVerifiedAdult
} = require("./middleware/verificationMiddleware");

app.get(
    "/api/protected-test",
    authMiddleware,
    requireVerifiedAdult,
    (req, res) => {
        res.json({
            success: true,
            message: "Access granted"
        });
    }
);

app.get("/api/admin/test", (req, res) => {
    res.json({
        success: true,
        message: "Admin route is working"
    });
});

httpServer.listen(PORT, () => {
    console.log(`Campus Crush running on port ${PORT}`);
});
