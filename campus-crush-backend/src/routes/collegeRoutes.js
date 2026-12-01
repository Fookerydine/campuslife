const express = require("express");
const router = express.Router();

const {
    getAllColleges,
    getCollegeById,
    selectMyCollege,
    getMyCollege
} = require("../controllers/collegeController");

const authMiddleware = require("../middleware/authMiddleware");

// Public college information
router.get("/", getAllColleges);
router.put("/me", authMiddleware, selectMyCollege);
router.get("/me", authMiddleware, getMyCollege);
router.get("/:id", getCollegeById);

// Login required


module.exports = router;