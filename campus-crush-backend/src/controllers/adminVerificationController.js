const prisma = require("../config/database");
const fs = require("fs");
const path = require("path");

// APPROVE COLLEGE VERIFICATION
const approveCollegeVerification = async (req, res) => {
    try {
        const requestId = Number(req.params.id);

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid verification request ID"
            });
        }

        const request = await prisma.collegeVerification.findUnique({
            where: {
                id: requestId
            }
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Verification request not found"
            });
        }

        if (!["PENDING", "EMAIL_VERIFIED"].includes(request.status)) {
    return res.status(400).json({
        success: false,
        message: "This verification request cannot be approved."
    });
}

if (!request.idCardStorageKey) {
    return res.status(400).json({
        success: false,
        message: "No college ID card is available for review."
    });
}

        await prisma.$transaction([
            prisma.collegeVerification.update({
                where: {
                    id: requestId
                },
                data: {
                    status: "APPROVED",
                    reviewedAt: new Date()
                }
            }),

            prisma.user.update({
                where: {
                    id: request.userId
                },
                data: {
                    isCollegeVerified: true,
                    collegeId: request.collegeId
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            message: "College verification approved successfully"
        });

    } catch (error) {
        console.error("College approval error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not approve college verification"
        });
    }
};


// REJECT COLLEGE VERIFICATION
const rejectCollegeVerification = async (req, res) => {
    try {
        const requestId = Number(req.params.id);
        const { rejectionReason } = req.body;

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid verification request ID"
            });
        }

        if (!rejectionReason || !rejectionReason.trim()) {
            return res.status(400).json({
                success: false,
                message: "Rejection reason is required"
            });
        }

        const request = await prisma.collegeVerification.findUnique({
            where: {
                id: requestId
            }
        });

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Verification request not found"
            });
        }

        if (!["PENDING", "EMAIL_VERIFIED"].includes(request.status)) {
    return res.status(400).json({
        success: false,
        message: "This verification request cannot be rejected."
    });
}

        await prisma.$transaction([
            prisma.collegeVerification.update({
                where: {
                    id: requestId
                },
                data: {
                    status: "REJECTED",
                    reviewedAt: new Date(),
                    rejectionReason: rejectionReason.trim()
                }
            }),

            prisma.user.update({
                where: {
                    id: request.userId
                },
                data: {
                    isCollegeVerified: false
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            message: "College verification rejected"
        });

    } catch (error) {
        console.error("College rejection error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not reject college verification"
        });
    }
};

// Get all pending college verification requests
const getPendingCollegeVerifications = async (req, res) => {
    try {
        const requests = await prisma.collegeVerification.findMany({
            where: {
                status: {
                    in: ["PENDING", "EMAIL_VERIFIED"]
                }
            },
            select: {
                id: true,
                userId: true,
                collegeId: true,
                collegeEmail: true,
                status: true,
                idCardUploadAt: true,
                requestedAt: true,
                verifiedAt: true,

                user: {
                    select: {
                        name: true,
                        email: true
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
                requestedAt: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            count: requests.length,
            requests
        });

    } catch (error) {
        console.error("Pending verification error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch pending verification requests"
        });
    }
};

// GET DETAILS OF ONE COLLEGE VERIFICATION REQUEST
const getCollegeVerificationById = async (req, res) => {
    try {
        const requestId = Number(req.params.id);

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid verification request ID"
            });
        }

        const request = await prisma.collegeVerification.findUnique({
            where: {
                id: requestId
            },
            select: {
                id: true,
                userId: true,
                collegeId: true,
                collegeEmail: true,
                status: true,
                requestedAt: true,
                verifiedAt: true,
                reviewedAt: true,
                rejectionReason: true,

                user: {
                    select: {
                        name: true,
                        email: true,
                        createdAt: true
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

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Verification request not found"
            });
        }

        return res.status(200).json({
            success: true,
            request
        });

    } catch (error) {
        console.error("Verification details error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch verification request details"
        });
    }
};

// GET ADMIN DASHBOARD STATISTICS
// GET ADMIN DASHBOARD STATISTICS
const getAdminDashboardStats = async (req, res) => {
    try {
        const [
            totalUsers,
            totalColleges,
            pendingVerifications,
            approvedVerifications,
            rejectedVerifications,
            totalVerificationRequests,
            suspendedUsers,
            totalAdminActions,
            recentAdminActions
        ] = await Promise.all([

            // Total registered users
            prisma.user.count(),

            // Total registered colleges
            prisma.college.count(),

            // Pending college verifications
            prisma.collegeVerification.count({
                where: {
                    status: {
                        in: ["PENDING", "EMAIL_VERIFIED"]
                    }
                }
            }),

            // Approved verifications
            prisma.collegeVerification.count({
                where: {
                    status: "APPROVED"
                }
            }),

            // Rejected verifications
            prisma.collegeVerification.count({
                where: {
                    status: "REJECTED"
                }
            }),

            // Total verification requests
            prisma.collegeVerification.count(),

            // Suspended users
            prisma.user.count({
                where: {
                    isSuspended: true
                }
            }),

            // Total admin actions
            prisma.adminAction.count(),

            // Recent admin activities
            prisma.adminAction.findMany({
                take: 5,
                orderBy: {
                    createdAt: "desc"
                }
            })
        ]);

        const activeUsers = totalUsers - suspendedUsers;

        return res.status(200).json({
            success: true,
            message: "Admin dashboard statistics fetched successfully",

            stats: {
                users: {
                    total: totalUsers,
                    active: activeUsers,
                    suspended: suspendedUsers
                },

                colleges: {
                    total: totalColleges
                },

                collegeVerifications: {
                    total: totalVerificationRequests,
                    pending: pendingVerifications,
                    approved: approvedVerifications,
                    rejected: rejectedVerifications
                },

                adminActions: {
                    total: totalAdminActions,
                    recent: recentAdminActions
                }
            }
        });

    } catch (error) {
        console.error("Admin dashboard error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch admin dashboard statistics"
        });
    }
};

// VIEW PRIVATE COLLEGE ID CARD
const viewCollegeIdCard = async (req, res) => {
    try {
        const requestId = Number(req.params.id);

        if (!Number.isInteger(requestId) || requestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid verification request ID."
            });
        }

        const request = await prisma.collegeVerification.findUnique({
            where: {
                id: requestId
            },
            select: {
                idCardStorageKey: true
            }
        });

        if (!request || !request.idCardStorageKey) {
            return res.status(404).json({
                success: false,
                message: "College ID card not found."
            });
        }

        // Accept only generated UUID filenames.
        if (!/^[a-f0-9-]{36}\.(jpg|png|pdf)$/i.test(
            request.idCardStorageKey
        )) {
            return res.status(400).json({
                success: false,
                message: "Invalid stored document reference."
            });
        }

        const storageDirectory = path.resolve(
            __dirname,
            "../../private_uploads/college-ids"
        );

        const filePath = path.join(
            storageDirectory,
            request.idCardStorageKey
        );

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({
                success: false,
                message: "Stored college ID card is unavailable."
            });
        }

        const extension = path.extname(filePath).toLowerCase();

        const contentTypes = {
            ".jpg": "image/jpeg",
            ".png": "image/png",
            ".pdf": "application/pdf"
        };

        res.setHeader(
            "Content-Type",
            contentTypes[extension]
        );

        res.setHeader(
            "Content-Disposition",
            "inline"
        );

        res.setHeader("Cache-Control", "no-store");
        res.setHeader("X-Content-Type-Options", "nosniff");

        return res.sendFile(filePath);

    } catch (error) {
        console.error("ID card viewing error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not open college ID card."
        });
    }
};

module.exports = {
    approveCollegeVerification,
    rejectCollegeVerification,
    getPendingCollegeVerifications,
    getCollegeVerificationById,
    getAdminDashboardStats,
    viewCollegeIdCard
};