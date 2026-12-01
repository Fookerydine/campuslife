const express = require("express");

const router = express.Router();

const {
    register,
    login,
    requestEmailVerification,
    confirmEmailVerification,
    forgotPassword,
    resetPassword
} = require("../controllers/authController");

const { uploadCollegeId } = require("../middleware/collegeIdUpload");

console.log("AUTH CONTROLLER CHECK:", {
    register: typeof register,
    login: typeof login,
    requestEmailVerification: typeof requestEmailVerification,
    confirmEmailVerification: typeof confirmEmailVerification,
    forgotPassword: typeof forgotPassword,
    resetPassword: typeof resetPassword
});


// Registration
router.post("/register", uploadCollegeId, register);

// Login
router.post("/login", login);

router.post("/verify-email/request", requestEmailVerification);

router.post("/verify-email/confirm", confirmEmailVerification);

router.post("/forgot-password", forgotPassword);

router.post("/reset-password", resetPassword);

module.exports = router;