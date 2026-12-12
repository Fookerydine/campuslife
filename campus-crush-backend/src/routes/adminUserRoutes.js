const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getAllUsers,
    getUserById,
    suspendUser,
    reactivateUser,
    deleteUser,
    getAdminActionHistory
} = require("../controllers/adminUserController");

// Protect all admin user routes
router.use(authMiddleware, adminMiddleware);

// GET ADMIN ACTION HISTORY
router.get("/actions/history", getAdminActionHistory);

// GET ALL USERS
router.get("/", getAllUsers);

// GET USER DETAILS
router.get("/:id", getUserById);

// SUSPEND USER
router.patch("/:id/suspend", suspendUser);

// REACTIVATE USER
router.patch("/:id/reactivate", reactivateUser);
router.delete("/:id", deleteUser);

module.exports = router;
