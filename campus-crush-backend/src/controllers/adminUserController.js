const prisma = require("../config/database");

// GET ALL USERS WITH PAGINATION AND SEARCH
const getAllUsers = async (req, res) => {
    try {
        let page = Number(req.query.page) || 1;
        let limit = Number(req.query.limit) || 10;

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

        const search = req.query.search?.trim();

        const where = search
            ? {
                OR: [
                    {
                        name: {
                            contains: search
                        }
                    },
                    {
                        email: {
                            contains: search
                        }
                    }
                ]
            }
            : {};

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
                    collegeId: true,
                    createdAt: true
                },
                orderBy: {
                    createdAt: "desc"
                },
                skip: (page - 1) * limit,
                take: limit
            }),

            prisma.user.count({
                where
            })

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

        if (!reason || !reason.trim()) {
            return res.status(400).json({
                success: false,
                message: "Suspension reason is required"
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
                    reason: reason?.trim() || null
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
    getAdminActionHistory
};