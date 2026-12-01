const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    approveCollegeVerification,
    rejectCollegeVerification,
    getPendingCollegeVerifications,
    getCollegeVerificationById,
    getAdminDashboardStats,
    viewCollegeIdCard
} = require("../controllers/adminVerificationController");


router.get(
    "/dashboard",
    authMiddleware,
    adminMiddleware,
    getAdminDashboardStats
);


router.patch(
    "/college/:id/approve",
    authMiddleware,
    adminMiddleware,
    approveCollegeVerification
);

router.patch(
    "/college/:id/reject",
    authMiddleware,
    adminMiddleware,
    rejectCollegeVerification
);


// GET PENDING COLLEGE VERIFICATION REQUESTS
router.get(
    "/college/pending",
    authMiddleware,
    adminMiddleware,
    getPendingCollegeVerifications
);

// GET ONE VERIFICATION REQUEST
router.get(
    "/college/:id",
    authMiddleware,
    adminMiddleware,
    getCollegeVerificationById
);

// VIEW PRIVATE COLLEGE ID CARD
router.get(
    "/college/:id/id-card",
    authMiddleware,
    adminMiddleware,
    viewCollegeIdCard
);

router.get("/test", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Admin route is a working"
    });
});



module.exports = router;