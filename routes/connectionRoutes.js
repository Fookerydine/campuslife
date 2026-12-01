const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    sendConnectionRequest,
    getIncomingRequests,
    respondToConnectionRequest,
    getAcceptedConnections,
    endConnection,
    getConnectionRecommendations
} = require("../controllers/connectionController");

router.use(authMiddleware);

// Send connection request
router.post("/:userId", sendConnectionRequest);

// Get incoming requests
router.get("/incoming", getIncomingRequests);
router.get("/accepted", getAcceptedConnections);
router.get("/recommendations", getConnectionRecommendations);
router.delete("/:userId", endConnection);

// Accept or reject request
router.patch("/:requestId/respond", respondToConnectionRequest);

module.exports = router;