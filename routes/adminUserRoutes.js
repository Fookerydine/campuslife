const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getAllUsers,
    getUserById,
    suspendUser,
    reactivateUser,
    getAdminActionHistory
} = require("../controllers/adminUserController");

// GET ALL USERS
router.patch(
    "/:id/reactivate",
    authMiddleware,
    adminMiddleware,
    reactivateUser
);

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    getAllUsers
);

router.get(
    "/:id",
    authMiddleware,
    adminMiddleware,
    getUserById
);

router.get(
    "/actions/history",
    authMiddleware,
    adminMiddleware,
    getAdminActionHistory
);

router.patch(
    "/:id/suspend",
    authMiddleware,
    adminMiddleware,
    suspendUser
);

module.exports = router;