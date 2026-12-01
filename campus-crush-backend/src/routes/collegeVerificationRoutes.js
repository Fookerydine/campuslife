const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    requestCollegeVerification,
    verifyCollegeEmail,
    getCollegeVerificationStatus
} = require("../controllers/collegeVerificationController");

router.post(
    "/request",
    authMiddleware,
    requestCollegeVerification
);

router.post(
    "/verify",
    authMiddleware,
    verifyCollegeEmail
);

router.get(
    "/status",
    authMiddleware,
    getCollegeVerificationStatus
);

module.exports = router;