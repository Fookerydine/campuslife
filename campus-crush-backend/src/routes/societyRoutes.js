const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createSociety,
    getSocieties,
    requestToJoinSociety,
    getSocietyJoinRequests,
    respondToSocietyRequest,
    getMySocieties,
    getSocietyMessages,
    sendSocietyMessage,
    getSocietyMembers,
    assignSocietyRole,
    leaveSociety,
    removeSocietyMember,
    createSocietyTeam,
    getSocietyTeams,
    assignSocietyTeamMembers,
    removeSocietyTeamMember
} = require("../controllers/societyController");

router.use(authMiddleware);

// Society discovery and creation
router.get("/", getSocieties);
router.post("/", createSociety);

// Student memberships
router.get("/my", getMySocieties);
router.post("/:societyId/join", requestToJoinSociety);

// Society head management
router.get("/:societyId/requests", getSocietyJoinRequests);
router.get("/:societyId/messages", getSocietyMessages);
router.post("/:societyId/messages", sendSocietyMessage);
router.get("/:societyId/members", getSocietyMembers);
router.post("/:societyId/teams", createSocietyTeam);
router.get("/:societyId/teams", getSocietyTeams);
router.patch("/:societyId/members/:membershipId/role", assignSocietyRole);
router.post("/:societyId/teams/:teamId/members", assignSocietyTeamMembers);
router.delete("/:societyId/leave", leaveSociety);
router.delete("/:societyId/teams/:teamId/members/:memberId", removeSocietyTeamMember);
router.delete("/:societyId/members/:membershipId", removeSocietyMember)
router.patch(
    "/:societyId/requests/:membershipId",
    respondToSocietyRequest
);

module.exports = router;