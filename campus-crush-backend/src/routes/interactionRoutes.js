const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    toggleLike,
    addComment,
    getPostComments
} = require("../controllers/interactionController");

router.use(authMiddleware);

// Like or unlike a post
router.post("/posts/:postId/like", toggleLike);

// Add a comment
router.post("/posts/:postId/comments", addComment);

// Get comments
router.get("/posts/:postId/comments", getPostComments);

module.exports = router;