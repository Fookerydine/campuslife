const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    sendMessage,
    getConversations,
    getMessages,
    deleteConversationForMe,
    deleteConversationForEveryone,
    deleteMessageForMe,
    deleteMessageForEveryone
} = require("../controllers/chatController");

router.use(authMiddleware);

// Send a text message
router.post("/send", sendMessage);

// Get logged-in user's conversations
router.get("/conversations", getConversations);

// Get messages with a particular user
router.get("/messages/:userId", getMessages);

// Delete conversation for logged-in user only
router.delete("/conversations/:userId", deleteConversationForMe);
router.delete("/conversations/:userId/", deleteConversationForEveryone);

// Delete an individual message for the logged-in user
router.delete("/messages/:messageId", deleteMessageForMe);

// Delete an individual message for everyone
router.delete("/messages/:messageId/everyone", deleteMessageForEveryone);

module.exports = router;