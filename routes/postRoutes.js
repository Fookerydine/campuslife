const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    createPost,
    getAllPosts,
    getMyPosts,
    getUserPosts,
    deletePost
} = require("../controllers/postController");

// All post routes require authentication
router.use(authMiddleware);

// Get all posts
router.get("/", getAllPosts);

// Get logged-in user's posts
router.get("/my", getMyPosts);

router.get("/user/:userId", getUserPosts);

// Create a post with an image
router.post("/", upload.single("image"), createPost);

// Delete a post
router.delete("/:id", deletePost);

module.exports = router;