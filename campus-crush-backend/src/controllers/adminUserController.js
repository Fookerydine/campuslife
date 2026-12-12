const prisma = require("../config/database");

// GET ALL USERS WITH PAGINATION, SEARCH AND FILTERS
const getAllUsers = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = typeof req.query.search === "string"
            ? req.query.search.trim()
            : "";

        const status = req.query.status || "ALL";

        if (!Number.isInteger(page) || page < 1) {
            return res.status(400).json({
                success: false,
                message: "Invalid page number"
            });
        }

        if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
            return res.status(400).json({
                success: false,
                message: "Limit must be between 1 and 50"
            });
        }

        if (!["ALL", "ACTIVE", "SUSPENDED"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user status filter"
            });
        }

        const where = {
            role: "USER",

            ...(status === "ACTIVE" ? { isSuspended: false } : {}),
            ...(status === "SUSPENDED" ? { isSuspended: true } : {}),

            ...(search ? {
                OR: [
                    { name: { contains: search } },
                    { email: { contains: search } },
                    {
                        college: {
                            is: {
                                name: { contains: search }
                            }
                        }
                    }
                ]
            } : {})
        };

        const [users, totalUsers] = await Promise.all([
            prisma.user.findMany({
                where,
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    isAgeVerified: true,
                    isCollegeVerified: true,
                    isSuspended: true,
                    suspendedAt: true,
                    suspensionsReason: true,
                    collegeId: true,
                    createdAt: true,

                    profile: {
                        select: {
                            profileImage: true
                        }
                    },

                    college: {
                        select: {
                            name: true,
                            city: true,
                            state: true
                        }
                    }
                },
                orderBy: {
                    createdAt: "desc"
                },
                skip: (page - 1) * limit,
                take: limit
            }),

            prisma.user.count({ where })
        ]);

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            pagination: {
                currentPage: page,
                limit,
                totalUsers,
                totalPages: Math.ceil(totalUsers / limit)
            },
            users
        });

    } catch (error) {
        console.error("Get all users error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch users"
        });
    }
};


// GET DETAILS OF ONE USER
const getUserById = async (req, res) => {
    try {
        const userId = Number(req.params.id);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await prisma.user.findUnique({
            where: {
                id: userId
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isAgeVerified: true,
                isCollegeVerified: true,
                isSuspended: true,
suspendedAt: true,
suspensionsReason: true,
                collegeId: true,
                createdAt: true,
                updatedAt: true,

                profile: {
                    select: {
                        bio: true,
                        course: true,
                        graduationYear: true,
                        profileImage: true
                    }
                },

                college: {
                    select: {
                        name: true,
                        city: true,
                        state: true
                    }
                }
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User details fetched successfully",
            user
        });

    } catch (error) {
        console.error("Get user details error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch user details"
        });
    }
};

// SUSPEND USER ACCOUNT
const suspendUser = async (req, res) => {
    try {
        const userId = Number(req.params.id);
        const adminId = Number(req.user.id);
        const { reason } = req.body;

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        if (typeof reason !== "string" || !reason.trim()) {
    return res.status(400).json({
        success: false,
        message: "A valid suspension reason is required"
    });
        }

        if (userId === adminId) {
            return res.status(403).json({
                success: false,
                message: "You cannot suspend your own account"
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                role: true,
                isSuspended: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.role === "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Admin accounts cannot be suspended through this endpoint"
            });
        }

        if (user.isSuspended) {
            return res.status(400).json({
                success: false,
                message: "User is already suspended"
            });
        }

        await prisma.$transaction([
            prisma.user.update({
                where: { id: userId },
                data: {
                    isSuspended: true,
                    suspendedAt: new Date(),
                    suspensionsReason: reason.trim()
                }
            }),

            prisma.adminAction.create({
                data: {
                    adminId,
                    targetUserId: userId,
                    action: "USER_SUSPENDED",
                    reason: reason.trim()
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            message: "User account suspended successfully"
        });

    } catch (error) {
        console.error("Suspend user error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not suspend user account"
        });
    }
};


// REACTIVATE USER ACCOUNT
const reactivateUser = async (req, res) => {
    try {
        const userId = Number(req.params.id);
        const adminId = Number(req.user.id);
        const { reason } = req.body;

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                role: true,
                isSuspended: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.role === "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Admin accounts cannot be modified through this endpoint"
            });
        }

        if (!user.isSuspended) {
            return res.status(400).json({
                success: false,
                message: "User account is not suspended"
            });
        }

        await prisma.$transaction([
            prisma.user.update({
                where: { id: userId },
                data: {
                    isSuspended: false,
                    suspendedAt: null,
                    suspensionsReason: null
                }
            }),

            prisma.adminAction.create({
                data: {
                    adminId,
                    targetUserId: userId,
                    action: "USER_REACTIVATED",
                    reason: typeof reason === "string" && reason.trim()
    ? reason.trim()
    : null
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            message: "User account reactivated successfully"
        });

    } catch (error) {
        console.error("Reactivate user error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not reactivate user account"
        });
    }
};


// PERMANENTLY DELETE USER ACCOUNT
const deleteUser = async (req, res) => {
    try {
        const userId = Number(req.params.id);
        const adminId = Number(req.user.id);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        if (userId === adminId) {
            return res.status(403).json({
                success: false,
                message: "You cannot delete your own account"
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                role: true
            }
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.role === "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Admin accounts cannot be deleted"
            });
        }

        // Check whether the user owns societies or leads teams.
        const [createdSocieties, ledTeams] = await Promise.all([
            prisma.society.count({
                where: { createdById: userId }
            }),

            prisma.societyTeam.count({
                where: { leaderId: userId }
            })
        ]);

        if (createdSocieties > 0 || ledTeams > 0) {
            return res.status(409).json({
                success: false,
                message:
                    "This student owns societies or leads society teams. Transfer ownership and leadership before deleting this account.",
                createdSocieties,
                ledTeams
            });
        }

        await prisma.$transaction(async (tx) => {

            // Delete messages sent or received by the user.
            await tx.message.deleteMany({
                where: {
                    OR: [
                        { senderId: userId },
                        { receiverId: userId }
                    ]
                }
            });

            // Delete conversations involving the user.
            await tx.conversation.deleteMany({
                where: {
                    OR: [
                        { userOneId: userId },
                        { userTwoId: userId }
                    ]
                }
            });

            // Delete notifications involving this user.
            await tx.notification.deleteMany({
                where: {
                    OR: [
                        { userId: userId },
                        { actorId: userId }
                    ]
                }
            });

            // Preserve the audit record.
            await tx.adminAction.create({
                data: {
                    adminId,
                    targetUserId: userId,
                    action: "USER_DELETED",
                    reason: "Student account permanently deleted by administrator"
                }
            });

            // Delete the user.
            // Other dependent records with onDelete: Cascade
            // will be removed automatically.
            await tx.user.delete({
                where: { id: userId }
            });
        });

        return res.status(200).json({
            success: true,
            message: "Student account permanently deleted"
        });

    } catch (error) {
        console.error("Delete user error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not delete student account"
        });
    }
};

// GET ADMIN ACTION HISTORY
const getAdminActionHistory = async (req, res) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            50,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const skip = (page - 1) * limit;

        const [actions, total] = await prisma.$transaction([
            prisma.adminAction.findMany({
                orderBy: {
                    createdAt: "desc"
                },
                skip,
                take: limit
            }),

            prisma.adminAction.count()
        ]);

        return res.status(200).json({
            success: true,
            message: "Admin action history retrieved successfully.",
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            },
            actions
        });

    } catch (error) {
        console.error("Admin action history error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not retrieve admin action history."
        });
    }
};

module.exports = {
    getAllUsers,
    getUserById,
    suspendUser,
    reactivateUser,
    deleteUser,
    getAdminActionHistory
};
