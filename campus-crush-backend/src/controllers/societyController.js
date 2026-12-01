const prisma = require("../config/database");

// Create a society
const createSociety = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const { name, description, category, logo } = req.body;

        if (!name || !description || !category) {
            return res.status(400).json({
                success: false,
                message: "Name, description and category are required."
            });
        }

        if (
            typeof name !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society details."
            });
        }

        if (name.trim().length < 3 || name.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Society name must be between 3 and 100 characters."
            });
        }

        if (description.trim().length < 10) {
            return res.status(400).json({
                success: false,
                message: "Description must be at least 10 characters."
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                collegeId: true,
                isCollegeVerified: true,
                isSuspended: true
            }
        });

        if (!user || !user.collegeId) {
            return res.status(403).json({
                success: false,
                message: "You must belong to a college to create a society."
            });
        }

        if (!user.isCollegeVerified || user.isSuspended) {
            return res.status(403).json({
                success: false,
                message: "Only active, college-verified students can create societies."
            });
        }

        const society = await prisma.$transaction(async (tx) => {
            const newSociety = await tx.society.create({
                data: {
                    name: name.trim(),
                    description: description.trim(),
                    category: category.trim(),
                    logo: typeof logo === "string" ? logo.trim() || null : null,
                    createdById: userId,
                    collegeId: user.collegeId
                }
            });

            await tx.societyMembership.create({
                data: {
                    societyId: newSociety.id,
                    userId,
                    role: "PRESIDENT",
                    status: "APPROVED",
                    joinedAt: new Date()
                }
            });

            return newSociety;
        });

        return res.status(201).json({
            success: true,
            message: "Society created successfully.",
            society
        });

    } catch (error) {
        console.error("Create society error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create society."
        });
    }
};

// Get societies in the logged-in student's college
const getSocieties = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                collegeId: true,
                isCollegeVerified: true,
                isSuspended: true
            }
        });

        if (!user || !user.collegeId || !user.isCollegeVerified || user.isSuspended) {
            return res.status(403).json({
                success: false,
                message: "Access is available only to active, college-verified students."
            });
        }

        console.log("Society access:", {
    userId,
    collegeId: user.collegeId,
    isCollegeVerified: user.isCollegeVerified,
    isSuspended: user.isSuspended
});

        const societies = await prisma.society.findMany({
            where: {
                collegeId: user.collegeId,
                isActive: true
            },
            include: {
    creator: {
        select: {
            id: true,
            name: true
        }
    },
    memberships: {
        where: {
            userId: userId
        },
        select: {
            status: true,
            role: true
        }
    },
    _count: {
        select: {
            memberships: {
                where: {
                    status: "APPROVED"
                }
            }
        }
    }
},
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.json({
            success: true,
            societies
        });

    } catch (error) {
        console.error("Get societies error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load societies."
        });
    }
};

// Request to join a society
const requestToJoinSociety = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                collegeId: true,
                isCollegeVerified: true,
                isSuspended: true
            }
        });

        if (!user || !user.collegeId || !user.isCollegeVerified || user.isSuspended) {
            return res.status(403).json({
                success: false,
                message: "Only active, college-verified students can join societies."
            });
        }

        const society = await prisma.society.findFirst({
            where: {
                id: societyId,
                collegeId: user.collegeId,
                isActive: true
            }
        });

        if (!society) {
            return res.status(404).json({
                success: false,
                message: "Society not found."
            });
        }

        const existingMembership = await prisma.societyMembership.findUnique({
            where: {
                societyId_userId: {
                    societyId,
                    userId
                }
            }
        });

        if (existingMembership) {
            if (["PENDING", "APPROVED"].includes(existingMembership.status)) {
                return res.status(409).json({
                    success: false,
                    message: existingMembership.status === "PENDING"
                        ? "Your join request is already pending."
                        : "You are already a member of this society."
                });
            }

            const updatedMembership = await prisma.societyMembership.update({
                where: {
                    societyId_userId: {
                        societyId,
                        userId
                    }
                },
                data: {
                    status: "PENDING",
                    role: "MEMBER",
                    joinedAt: null
                }
            });

            return res.json({
                success: true,
                message: "Society join request sent again.",
                membership: updatedMembership
            });
        }

        const membership = await prisma.societyMembership.create({
            data: {
                societyId,
                userId,
                status: "PENDING",
                role: "MEMBER"
            }
        });

        return res.status(201).json({
            success: true,
            message: "Society join request sent.",
            membership
        });

    } catch (error) {
        console.error("Society join request error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send society join request."
        });
    }
};

// Get pending join requests (society President only)
const getSocietyJoinRequests = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                status: "APPROVED",
                role: "PRESIDENT"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can manage join requests."
            });
        }

        const requests = await prisma.societyMembership.findMany({
            where: {
                societyId,
                status: "PENDING"
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profile: {
                            select: {
                                course: true,
                                graduationYear: true,
                                profileImage: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.json({
            success: true,
            requests
        });

    } catch (error) {
        console.error("Get society join requests error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load society join requests."
        });
    }
};

// Approve or reject a society join request
const respondToSocietyRequest = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const membershipId = Number(req.params.membershipId);
        const { action } = req.body;

        if (
            !Number.isInteger(societyId) || societyId <= 0 ||
            !Number.isInteger(membershipId) || membershipId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society or membership ID."
            });
        }

        if (!["APPROVED", "REJECTED"].includes(action)) {
            return res.status(400).json({
                success: false,
                message: "Action must be APPROVED or REJECTED."
            });
        }

        // Only the society President can approve or reject requests.
        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                status: "APPROVED",
                role: "PRESIDENT"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can manage join requests."
            });
        }

        const result = await prisma.societyMembership.updateMany({
            where: {
                id: membershipId,
                societyId,
                status: "PENDING"
            },
            data: {
                status: action,
                joinedAt: action === "APPROVED" ? new Date() : null
            }
        });

        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Pending membership request not found."
            });
        }

        return res.json({
            success: true,
            message: action === "APPROVED"
                ? "Student approved and added to the society."
                : "Society join request rejected."
        });

    } catch (error) {
        console.error("Respond to society request error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to process society request."
        });
    }
};

// Get societies joined or requested by the logged-in student
const getMySocieties = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const memberships = await prisma.societyMembership.findMany({
            where: {
                userId
            },
            include: {
                society: {
                    include: {
                        college: {
                            select: {
                                name: true
                            }
                        },
                        _count: {
                            select: {
                                memberships: {
                                    where: {
                                        status: "APPROVED"
                                    }
                                }
                            }
                        }
                    }
                }
            },
            orderBy: {
                updatedAt: "desc"
            }
        });

        return res.json({
            success: true,
            memberships
        });

    } catch (error) {
        console.error("Get my societies error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load your societies."
        });
    }
};

// Get messages from Leadership Chat or a Team Chat
const getSocietyMessages = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const chatType = req.query.chatType || "LEADERSHIP";
        const teamId = req.query.teamId
            ? Number(req.query.teamId)
            : null;

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        if (!["LEADERSHIP", "TEAM"].includes(chatType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid chat type."
            });
        }

        if (
            chatType === "TEAM" &&
            (!Number.isInteger(teamId) || teamId <= 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid team ID is required."
            });
        }

        const membership = await prisma.societyMembership.findUnique({
            where: {
                societyId_userId: {
                    societyId,
                    userId
                }
            }
        });

        if (!membership || membership.status !== "APPROVED") {
            return res.status(403).json({
                success: false,
                message: "Approved society membership is required."
            });
        }

        if (chatType === "LEADERSHIP") {
            const leadershipRoles = [
                "PRESIDENT",
                "VICE_PRESIDENT",
                "SECRETARY",
                "TREASURER",
                "EVENT_COORDINATOR",
                "CORE_TEAM"
            ];

            if (!leadershipRoles.includes(membership.role)) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot access the Leadership Chat."
                });
            }
        }

        if (chatType === "TEAM") {
            const team = await prisma.societyTeam.findFirst({
                where: {
                    id: teamId,
                    societyId,
                    OR: [
                        { leaderId: userId },
                        {
                            members: {
                                some: {
                                    userId
                                }
                            }
                        }
                    ]
                }
            });

            if (!team) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot access this Team Chat."
                });
            }
        }

        const messages = await prisma.societyMessage.findMany({
            where: {
                societyId,
                chatType,
                teamId: chatType === "TEAM" ? teamId : null
            },
            include: {
                sender: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 50
        });

        return res.status(200).json({
            success: true,
            messages: messages.reverse().map(message => ({
                ...message,
                id: message.id.toString()
            }))
        });

    } catch (error) {
        console.error("Get society messages error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch society messages."
        });
    }
};


// Send a message to Leadership Chat or a Team Chat
const sendSocietyMessage = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const { content } = req.body;

        const chatType = req.body.chatType || "LEADERSHIP";
        const teamId = req.body.teamId
            ? Number(req.body.teamId)
            : null;

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        if (!["LEADERSHIP", "TEAM"].includes(chatType)) {
            return res.status(400).json({
                success: false,
                message: "Invalid chat type."
            });
        }

        if (
            chatType === "TEAM" &&
            (!Number.isInteger(teamId) || teamId <= 0)
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid team ID is required."
            });
        }

        if (typeof content !== "string" || !content.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message content is required."
            });
        }

        if (content.trim().length > 5000) {
            return res.status(400).json({
                success: false,
                message: "Message cannot exceed 5000 characters."
            });
        }

        const membership = await prisma.societyMembership.findUnique({
            where: {
                societyId_userId: {
                    societyId,
                    userId
                }
            }
        });

        if (!membership || membership.status !== "APPROVED") {
            return res.status(403).json({
                success: false,
                message: "Approved society membership is required."
            });
        }

        if (chatType === "LEADERSHIP") {
            const leadershipRoles = [
                "PRESIDENT",
                "VICE_PRESIDENT",
                "SECRETARY",
                "TREASURER",
                "EVENT_COORDINATOR",
                "CORE_TEAM"
            ];

            if (!leadershipRoles.includes(membership.role)) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot send messages in the Leadership Chat."
                });
            }
        }

        if (chatType === "TEAM") {
            const team = await prisma.societyTeam.findFirst({
                where: {
                    id: teamId,
                    societyId,
                    OR: [
                        { leaderId: userId },
                        {
                            members: {
                                some: {
                                    userId
                                }
                            }
                        }
                    ]
                }
            });

            if (!team) {
                return res.status(403).json({
                    success: false,
                    message: "You cannot send messages in this Team Chat."
                });
            }
        }

        const message = await prisma.societyMessage.create({
            data: {
                societyId,
                senderId: userId,
                chatType,
                teamId: chatType === "TEAM" ? teamId : null,
                content: content.trim()
            },
            include: {
                sender: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        return res.status(201).json({
            success: true,
            message: {
                ...message,
                id: message.id.toString()
            }
        });

    } catch (error) {
        console.error("Send society message error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send society message."
        });
    }
};



const getSocietyMembers = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID"
            });
        }

        // Only the approved President can view the management list.
        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can manage members"
            });
        }

        const members = await prisma.societyMembership.findMany({
            where: {
                societyId,
                status: "APPROVED"
            },
            select: {
                id: true,
                role: true,
                joinedAt: true,
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        profile: {
                            select: {
                                course: true,
                                graduationYear: true,
                                profileImage: true
                            }
                        }
                    }
                }
            },
            orderBy: {
                joinedAt: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            members
        });

    } catch (error) {
        console.error("Get society members error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch society members"
        });
    }
};

const assignSocietyRole = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const membershipId = Number(req.params.membershipId);
        const { role } = req.body;

        const allowedRoles = [
            "VICE_PRESIDENT",
            "SECRETARY",
            "TREASURER",
            "EVENT_COORDINATOR",
            "CORE_TEAM",
            "MEMBER"
        ];

        if (
            !Number.isInteger(societyId) || societyId <= 0 ||
            !Number.isInteger(membershipId) || membershipId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society or membership ID"
            });
        }

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid society role"
            });
        }

        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can assign roles"
            });
        }

        const targetMembership = await prisma.societyMembership.findFirst({
            where: {
                id: membershipId,
                societyId,
                status: "APPROVED"
            }
        });

        if (!targetMembership) {
            return res.status(404).json({
                success: false,
                message: "Approved society member not found"
            });
        }

        if (targetMembership.role === "PRESIDENT") {
            return res.status(400).json({
                success: false,
                message: "The President role cannot be reassigned here"
            });
        }

        const updatedMembership = await prisma.societyMembership.update({
            where: {
                id: membershipId
            },
            data: {
                role
            },
            select: {
                id: true,
                role: true,
                user: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Society role assigned successfully",
            membership: updatedMembership
        });

    } catch (error) {
        console.error("Assign society role error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to assign society role"
        });
    }
};

const leaveSociety = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID"
            });
        }

        const membership = await prisma.societyMembership.findUnique({
            where: {
                societyId_userId: {
                    societyId,
                    userId
                }
            }
        });

        if (!membership || membership.status !== "APPROVED") {
            return res.status(404).json({
                success: false,
                message: "Active society membership not found"
            });
        }

        if (membership.role === "PRESIDENT") {
            return res.status(400).json({
                success: false,
                message: "The President must transfer leadership before leaving"
            });
        }

        await prisma.societyMembership.update({
            where: {
                id: membership.id
            },
            data: {
                status: "LEFT",
                joinedAt: null
            }
        });

        return res.status(200).json({
            success: true,
            message: "You have left the society successfully"
        });

    } catch (error) {
        console.error("Leave society error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to leave society"
        });
    }
};

const removeSocietyMember = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const membershipId = Number(req.params.membershipId);

        if (
            !Number.isInteger(societyId) || societyId <= 0 ||
            !Number.isInteger(membershipId) || membershipId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society or membership ID"
            });
        }

        // Verify President permissions
        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can remove members"
            });
        }

        // Find the target member
        const targetMember = await prisma.societyMembership.findFirst({
            where: {
                id: membershipId,
                societyId,
                status: "APPROVED"
            }
        });

        if (!targetMember) {
            return res.status(404).json({
                success: false,
                message: "Approved society member not found"
            });
        }

        if (targetMember.role === "PRESIDENT") {
            return res.status(400).json({
                success: false,
                message: "The President cannot be removed"
            });
        }

        await prisma.societyMembership.update({
            where: {
                id: membershipId
            },
            data: {
                status: "LEFT",
                joinedAt: null
            }
        });

        return res.status(200).json({
            success: true,
            message: "Member removed successfully"
        });

    } catch (error) {
        console.error("Remove society member error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to remove society member"
        });
    }
};

// Create a society team and assign its Core Team leader
const createSocietyTeam = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const { name, leaderId } = req.body;

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        if (
            typeof name !== "string" ||
            name.trim().length < 2 ||
            name.trim().length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Team name must be between 2 and 100 characters."
            });
        }

        const parsedLeaderId = Number(leaderId);

        if (!Number.isInteger(parsedLeaderId) || parsedLeaderId <= 0) {
            return res.status(400).json({
                success: false,
                message: "A valid team leader ID is required."
            });
        }

        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can create teams."
            });
        }

        const leaderMembership = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId: parsedLeaderId,
                role: "CORE_TEAM",
                status: "APPROVED"
            }
        });

        if (!leaderMembership) {
            return res.status(400).json({
                success: false,
                message: "The team leader must be an approved Core Team member."
            });
        }

        const team = await prisma.societyTeam.create({
            data: {
                societyId,
                leaderId: parsedLeaderId,
                name: name.trim()
            },
            include: {
                leader: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });

        return res.status(201).json({
            success: true,
            message: "Society team created successfully.",
            team
        });

    } catch (error) {
        console.error("Create society team error:", error);

        if (error.code === "P2002") {
            return res.status(409).json({
                success: false,
                message: "A team with this name already exists in this society."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create society team."
        });
    }
};

const assignSocietyTeamMembers = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const teamId = Number(req.params.teamId);
        const { memberIds } = req.body;

        // Validate IDs
        if (
            !Number.isInteger(societyId) || societyId <= 0 ||
            !Number.isInteger(teamId) || teamId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society or team ID."
            });
        }

        // Validate member IDs
        if (
            !Array.isArray(memberIds) ||
            memberIds.length === 0 ||
            !memberIds.every(id =>
                Number.isInteger(Number(id)) && Number(id) > 0
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Provide a valid list of member IDs."
            });
        }

        const uniqueMemberIds = [...new Set(memberIds.map(Number))];

        // Verify President
        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can assign team members."
            });
        }

        // Verify team belongs to this society
        const team = await prisma.societyTeam.findFirst({
            where: {
                id: teamId,
                societyId
            }
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found."
            });
        }

        // Verify all selected members are approved society members
        const approvedMembers = await prisma.societyMembership.findMany({
            where: {
                societyId,
                userId: {
                    in: uniqueMemberIds
                },
                status: "APPROVED"
            },
            select: {
                userId: true
            }
        });

        if (approvedMembers.length !== uniqueMemberIds.length) {
            return res.status(400).json({
                success: false,
                message: "All assigned students must be approved society members."
            });
        }

        // Create assignments atomically
        const assignments = await prisma.$transaction(
            uniqueMemberIds.map(memberId =>
                prisma.societyTeamMember.upsert({
                    where: {
                        teamId_userId: {
                            teamId,
                            userId: memberId
                        }
                    },
                    update: {},
                    create: {
                        teamId,
                        userId: memberId
                    }
                })
            )
        );

        return res.status(200).json({
            success: true,
            message: "Team members assigned successfully.",
            assignments
        });

    } catch (error) {
        console.error("Assign society team members error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to assign team members."
        });
    }
};

const removeSocietyTeamMember = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);
        const teamId = Number(req.params.teamId);
        const memberId = Number(req.params.memberId);

        if (
            !Number.isInteger(societyId) || societyId <= 0 ||
            !Number.isInteger(teamId) || teamId <= 0 ||
            !Number.isInteger(memberId) || memberId <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid society, team or member ID."
            });
        }

        // Verify President
        const president = await prisma.societyMembership.findFirst({
            where: {
                societyId,
                userId,
                role: "PRESIDENT",
                status: "APPROVED"
            }
        });

        if (!president) {
            return res.status(403).json({
                success: false,
                message: "Only the society President can remove team members."
            });
        }

        // Verify team
        const team = await prisma.societyTeam.findFirst({
            where: {
                id: teamId,
                societyId
            }
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found."
            });
        }

        // Do not remove the designated team leader through member removal
        if (team.leaderId === memberId) {
            return res.status(400).json({
                success: false,
                message: "Change the team leader before removing them from this team."
            });
        }

        const assignment = await prisma.societyTeamMember.findUnique({
            where: {
                teamId_userId: {
                    teamId,
                    userId: memberId
                }
            }
        });

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: "Member is not assigned to this team."
            });
        }

        await prisma.societyTeamMember.delete({
            where: {
                teamId_userId: {
                    teamId,
                    userId: memberId
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Member removed from team successfully."
        });

    } catch (error) {
        console.error("Remove society team member error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to remove team member."
        });
    }
};


// Get teams accessible to the logged-in society member
const getSocietyTeams = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const societyId = Number(req.params.societyId);

        if (!Number.isInteger(societyId) || societyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid society ID."
            });
        }

        const membership = await prisma.societyMembership.findUnique({
            where: {
                societyId_userId: {
                    societyId,
                    userId
                }
            }
        });

        if (!membership || membership.status !== "APPROVED") {
            return res.status(403).json({
                success: false,
                message: "Approved society membership is required."
            });
        }

        const leadershipRoles = [
            "PRESIDENT",
            "VICE_PRESIDENT",
            "SECRETARY",
            "TREASURER",
            "EVENT_COORDINATOR",
            "CORE_TEAM"
        ];

        const canViewAllTeams = leadershipRoles.includes(membership.role);
        const isPresident = membership.role === "PRESIDENT";

        const teams = await prisma.societyTeam.findMany({
            where: {
                societyId,
                ...(canViewAllTeams
                    ? {}
                    : {
                        OR: [
                            { leaderId: userId },
                            {
                                members: {
                                    some: { userId }
                                }
                            }
                        ]
                    })
            },

            include: {
                leader: {
                    select: {
                        id: true,
                        name: true
                    }
                },

                members: {
                    ...(isPresident
                        ? {
                            include: {
                                user: {
                                    select: {
                                        id: true,
                                        name: true,
                                        profile: {
                                            select: {
                                                profileImage: true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                        : {
                            where: {
                                userId
                            },
                            select: {
                                userId: true
                            }
                        })
                },

                _count: {
                    select: {
                        members: true
                    }
                }
            },

            orderBy: {
                createdAt: "asc"
            }
        });

        const formattedTeams = teams.map(team => ({
            id: team.id,
            societyId: team.societyId,
            leaderId: team.leaderId,
            name: team.name,

            leader: team.leader,

            members: isPresident
                ? team.members.map(member => ({
                    id: member.user.id,
                    name: member.user.name,
                    profileImage: member.user.profile?.profileImage || null
                }))
                : [],

            _count: team._count,

            canAccessChat:
                team.leaderId === userId ||
                team.members.some(member =>
                    isPresident
                        ? member.user.id === userId
                        : member.userId === userId
                )
        }));

        return res.status(200).json({
            success: true,
            teams: formattedTeams,
            canManageTeams: isPresident
        });

    } catch (error) {
        console.error("Get society teams error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load society teams."
        });
    }
};

module.exports = {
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
};