const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const {
    getAllColleges,
    getCollegeById,
    createCollege,
    updateCollege,
    deactivateCollege
} = require("../controllers/adminCollegeController");

// Protect all admin college routes
router.use(authMiddleware, adminMiddleware);

// GET ALL COLLEGES
router.get("/", getAllColleges);

// CREATE COLLEGE
router.post("/", createCollege);

// GET COLLEGE DETAILS
router.get("/:id", getCollegeById);

// UPDATE COLLEGE
router.patch("/:id", updateCollege);

// DEACTIVATE COLLEGE
router.patch("/:id/deactivate", deactivateCollege);

module.exports = router;
