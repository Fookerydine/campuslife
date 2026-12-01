const prisma = require("../config/database");
const { createNotification } = require("../services/notificationService");

// Send a student connection request
// Send or resend a student connection request
const sendConnectionRequest = async (req, res) => {
    try {
        const requesterId = Number(req.user.id);
        const receiverId = Number(req.params.userId);

        if (!Number.isInteger(receiverId) || receiverId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID."
            });
        }

        if (requesterId === receiverId) {
            return res.status(400).json({
                success: false,
                message: "You cannot connect with yourself."
            });
        }

        const users = await prisma.user.findMany({
            where: {
                id: { in: [requesterId, receiverId] }
            },
            select: {
                id: true,
                isCollegeVerified: true,
                isSuspended: true
            }
        });

        const requester = users.find(user => user.id === requesterId);
        const receiver = users.find(user => user.id === receiverId);

        if (!requester || !receiver) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        if (
            !requester.isCollegeVerified ||
            !receiver.isCollegeVerified ||
            requester.isSuspended ||
            receiver.isSuspended
        ) {
            return res.status(403).json({
                success: false,
                message: "Connection requests are available only between active, college-verified students."
            });
        }

        const [existingRequest, reverseRequest] = await Promise.all([
            prisma.connectionRequest.findUnique({
                where: {
                    requesterId_receiverId: {
                        requesterId,
                        receiverId
                    }
                }
            }),
            prisma.connectionRequest.findUnique({
                where: {
                    requesterId_receiverId: {
                        requesterId: receiverId,
                        receiverId: requesterId
                    }
                }
            })
        ]);

        // Do not allow a new request if the other student
        // already has a pending request or accepted connection.
        if (
            reverseRequest &&
            ["PENDING", "ACCEPTED"].includes(reverseRequest.status)
        ) {
            return res.status(409).json({
                success: false,
                message: reverseRequest.status === "PENDING"
                    ? "This student has already sent you a request."
                    : "You are already connected with this student."
            });
        }

        // Handle an existing request in the same direction.
        if (existingRequest) {
            if (["PENDING", "ACCEPTED"].includes(existingRequest.status)) {
                return res.status(409).json({
                    success: false,
                    message: existingRequest.status === "PENDING"
                        ? "You have already sent a connection request."
                        : "You are already connected with this student."
                });
            }

            if (["REJECTED", "ENDED"].includes(existingRequest.status)) {
                const updatedRequest = await prisma.connectionRequest.updateMany({
                    where: {
                        id: existingRequest.id,
                        status: {
                            in: ["REJECTED", "ENDED"]
                        }
                    },
                    data: {
                        status: "PENDING",
                        createdAt: new Date()
                    }
                });

                if (updatedRequest.count === 0) {
                    return res.status(409).json({
                        success: false,
                        message: "This request has already been updated. Please refresh and try again."
                    });
                }

                const refreshedRequest = await prisma.connectionRequest.findUnique({
                    where: {
                        id: existingRequest.id
                    }
                });

                await createNotification({
    userId: receiverId,
    actorId: requesterId,
    type: "CONNECTION_REQUEST",
    message: "sent you a connection request"
});

                return res.status(200).json({
                    success: true,
                    message: "Connection request sent again.",
                    request: refreshedRequest
                });
            }
        }

        // Create a request if no previous request exists.
        const connectionRequest = await prisma.connectionRequest.create({
            data: {
                requesterId,
                receiverId
            }
        });

        await createNotification({
    userId: receiverId,
    actorId: requesterId,
    type: "CONNECTION_REQUEST",
    message: "sent you a connection request"
});

        return res.status(201).json({
            success: true,
            message: "Connection request sent.",
            request: connectionRequest
        });

    } catch (error) {
        console.error("Send connection request error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send connection request."
        });
    }
};

// Get incoming connection requests
const getIncomingRequests = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const requests = await prisma.connectionRequest.findMany({
            where: {
                receiverId: userId,
                status: "PENDING",
                requester: {
                    isCollegeVerified: true,
                    isSuspended: false
                }
            },
            include: {
                requester: {
                    select: {
                        id: true,
                        name: true,
                        college: {
                            select: { name: true }
                        },
                        profile: {
                            select: {
                                course: true,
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
        console.error("Incoming requests error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load requests."
        });
    }
};

const getAcceptedConnections = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const connections = await prisma.connectionRequest.findMany({
            where: {
                status: "ACCEPTED",
                OR: [
                    { requesterId: userId },
                    { receiverId: userId }
                ]
            },
            include: {
                requester: {
                    select: {
                        id: true,
                        name: true,
                        college: {
                            select: { name: true }
                        },
                        profile: {
                            select: {
                                course: true,
                                profileImage: true
                            }
                        }
                    }
                },
                receiver: {
                    select: {
                        id: true,
                        name: true,
                        college: {
                            select: { name: true }
                        },
                        profile: {
                            select: {
                                course: true,
                                profileImage: true
                            }
                        }
                    }
                }
            }
        });

        const users = connections.map(connection =>
            connection.requesterId === userId
                ? connection.receiver
                : connection.requester
        );

        res.json({
            success: true,
            connections: users
        });

    } catch (error) {
        console.error("Get accepted connections error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to load connections."
        });
    }
};

// End an accepted connection
const endConnection = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const otherUserId = Number(req.params.userId);

        if (!Number.isInteger(otherUserId) || otherUserId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid student ID."
            });
        }

        const result = await prisma.connectionRequest.updateMany({
            where: {
                status: "ACCEPTED",
                OR: [
                    { requesterId: userId, receiverId: otherUserId },
                    { requesterId: otherUserId, receiverId: userId }
                ]
            },
            data: {
                status: "ENDED"
            }
        });

        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Accepted connection not found."
            });
        }

        return res.json({
            success: true,
            message: "Connection ended successfully."
        });

    } catch (error) {
        console.error("End connection error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to end connection."
        });
    }
};

// Accept or reject a connection request
const respondToConnectionRequest = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const requestId = Number(req.params.requestId);
        const { action } = req.body;

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid request ID."
            });
        }

        if (!["ACCEPTED", "REJECTED"].includes(action)) {
            return res.status(400).json({
                success: false,
                message: "Invalid response."
            });
        }

        const result = await prisma.connectionRequest.updateMany({
            where: {
                id: requestId,
                receiverId: userId,
                status: "PENDING"
            },
            data: {
                status: action
            }
        });

        if (result.count === 0) {
            return res.status(404).json({
                success: false,
                message: "Pending request not found."
            });
        }

        if (action === "ACCEPTED") {
    const connection = await prisma.connectionRequest.findUnique({
        where: { id: requestId },
        select: { requesterId: true }
    });

    if (connection) {
        await createNotification({
            userId: connection.requesterId,
            actorId: userId,
            type: "CONNECTION_ACCEPTED",
            message: "accepted your connection request"
        });
    }
}

        return res.json({
            success: true,
            message: action === "ACCEPTED"
                ? "Connection accepted."
                : "Connection request rejected."
        });

    } catch (error) {
        console.error("Connection response error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to respond to request."
        });
    }
};

// Get connection recommendations
const getConnectionRecommendations = async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const currentUser = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                collegeId: true,
                userInterests: {
                    select: {
                        interestId: true
                    }
                }
            }
        });

        if (!currentUser) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        // Exclude users with pending or accepted requests
        const existingRequests = await prisma.connectionRequest.findMany({
            where: {
                OR: [
                    { requesterId: userId },
                    { receiverId: userId }
                ],
                status: {
                    in: ["PENDING", "ACCEPTED"]
                }
            },
            select: {
                requesterId: true,
                receiverId: true
            }
        });

        const excludedIds = new Set([userId]);

        existingRequests.forEach(request => {
            excludedIds.add(request.requesterId);
            excludedIds.add(request.receiverId);
        });

        const interestIds = currentUser.userInterests.map(
            interest => interest.interestId
        );

        const candidates = await prisma.user.findMany({
            where: {
                id: { notIn: [...excludedIds] },
                isCollegeVerified: true,
                isSuspended: false
            },
            select: {
                id: true,
                name: true,
                collegeId: true,
                college: {
                    select: {
                        name: true
                    }
                },
                profile: {
                    select: {
                        course: true,
                        profileImage: true
                    }
                },
                userInterests: {
                    select: {
                        interestId: true
                    }
                }
            }
        });

        const recommendations = candidates.map(candidate => {
            const sharedInterests = candidate.userInterests.filter(
                interest => interestIds.includes(interest.interestId)
            ).length;

            const sameCollege =
                currentUser.collegeId !== null &&
                currentUser.collegeId === candidate.collegeId;

            return {
                id: candidate.id,
                name: candidate.name,
                college: candidate.college,
                profile: candidate.profile,
                sharedInterests,
                sameCollege,
                score: sharedInterests * 2 + (sameCollege ? 3 : 0)
            };
        });

        recommendations.sort((a, b) => {
            if (b.score !== a.score) {
                return b.score - a.score;
            }

            return Math.random() - 0.5;
        });

        return res.json({
            success: true,
            recommendations: recommendations.slice(0, 20)
        });

    } catch (error) {
        console.error("Connection recommendations error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load recommendations."
        });
    }
};

module.exports = {
    sendConnectionRequest,
    getIncomingRequests,
    respondToConnectionRequest,
    getAcceptedConnections,
    endConnection,
    getConnectionRecommendations
};