const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    toggleFollow,
    getFollowers,
    getFollowing
} = require("../controllers/followController");

router.use(authMiddleware);

// Follow or unfollow a user
router.post("/:userId/toggle", toggleFollow);

// Get followers
router.get("/:userId/followers", getFollowers);

// Get following
router.get("/:userId/following", getFollowing);

module.exports = router;