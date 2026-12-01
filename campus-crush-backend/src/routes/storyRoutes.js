const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    createStory,
    getStories,
    deleteStory,
    recordStoryView,
    getStoryViews,
    toggleStoryLike,
    getStoryLikes,
    getStoryLikers
} = require("../controllers/storyController");

// All story routes require authentication
router.use(authMiddleware);

// Get all active stories
router.get("/", getStories);

// Create story with image
router.post("/", upload.single("image"), createStory);

// Delete own story
router.delete("/:id", deleteStory);

// Record a story view
router.post("/:id/view", recordStoryView);
router.get("/:id/views", getStoryViews);

// Like / unlike a story
router.post("/:id/like", toggleStoryLike);

// Get story like status and count
router.get("/:id/likes", getStoryLikes);
router.get("/:id/likers", getStoryLikers);

module.exports = router;