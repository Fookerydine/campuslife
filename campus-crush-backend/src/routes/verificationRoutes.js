const express = require("express");
const router = express.Router();

const {
    getVerificationStatus
} = require("../controllers/verificationController");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/status", authMiddleware, getVerificationStatus);

module.exports = router;