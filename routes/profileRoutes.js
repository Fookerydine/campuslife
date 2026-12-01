const express = require("express");
const router = express.Router();

const {
    searchStudents,
    getMyProfile,
    getUserProfile,
    updateMyProfile,
    addInterests,
    getMyInterests,
    removeInterest
} = require("../controllers/profileController");

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {
    uploadProfileImage,
    removeProfileImage
} = require("../controllers/imageController");

// All routes require authentication
router.use(authMiddleware);

// Profile routes
router.get("/me", getMyProfile);
router.get("/search", searchStudents);
router.put("/me", updateMyProfile);

// Interest routes
router.get("/interests", getMyInterests);
router.put("/interests", addInterests);
router.delete("/interests/:id", removeInterest);

router.get("/:userId", getUserProfile);

router.post("/image", upload.single("image"), uploadProfileImage);

router.delete("/image", removeProfileImage);

const {
    uploadCoverImage,
    removeCoverImage
} = require("../controllers/imageController");

router.post("/cover", upload.single("image"), uploadCoverImage);
router.delete("/cover", removeCoverImage);

module.exports = router;