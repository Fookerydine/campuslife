const prisma = require("../config/database");
const { z } = require("zod");

// PROFILE VALIDATION
const profileSchema = z.object({
    bio: z.string().trim().max(500).optional(),
    course: z.string().trim().max(100).optional(),
    graduationYear: z.number().int().min(2020).max(2100).optional(),
    profileImage: z.string().url().optional()
}).strict();

// GET MY PROFILE
const getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                profile: true,
                college: true,
                userInterests: {
                    include: {
                        interest: true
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
            profile: {
                id: user.id,
                name: user.name,
                email: user.email,
                college: user.college,
                details: user.profile,
                interests: user.userInterests.map(
                    item => item.interest.name
                )
            }
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch profile"
        });
    }
};

// SEARCH STUDENTS FOR NEW CHATS
const searchStudents = async (req, res) => {
    try {
        const currentUserId = Number(req.user.id);
        const query = String(req.query.q || "").trim();

        if (!Number.isSafeInteger(currentUserId) || currentUserId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        if (query.length === 2) {
            return res.status(200).json({
                success: true,
                users: []
            });
        }

        const users = await prisma.user.findMany({
            where: {
                id: { not: currentUserId },
                role: "USER",
                isSuspended: false,
                isCollegeVerified: true,
                AND: [
    {
        sentConnectionRequests: {
            none: {
                receiverId: currentUserId,
                status: {
                    in: ["PENDING", "ACCEPTED"]
                }
            }
        }
    },
    {
        receivedConnectionRequests: {
            none: {
                requesterId: currentUserId,
                status: {
                    in: ["PENDING", "ACCEPTED"]
                }
            }
        }
    }
],
                OR: [
                    {
                        name: {
                            contains: query
                        }
                    },
                    {
                        college: {
                            is: {
                                name: {
                                    contains: query
                                }
                            }
                        }
                    },
                    {
                        profile: {
                            is: {
                                course: {
                                    contains: query
                                }
                            }
                        }
                    }
                ]
            },
            select: {
                id: true,
                name: true,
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
                }
            },
            take: 20
        });

        return res.status(200).json({
            success: true,
            users: users.map(user => ({
                id: user.id,
                name: user.name,
                college: user.college?.name || "",
                course: user.profile?.course || "",
                profileImage: user.profile?.profileImage || null
            }))
        });

    } catch (error) {
        console.error("Student search error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not search students"
        });
    }
};


// GET ANOTHER USER'S PUBLIC PROFILE
const getUserProfile = async (req, res) => {
    try {
        const userId = Number(req.params.userId);
        const currentUserId = Number(req.user.id);

        if (!Number.isSafeInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                college: {
                    select: {
                        name: true
                    }
                },
                profile: {
                    select: {
                        bio: true,
                        course: true,
                        graduationYear: true,
                        profileImage: true,
                        coverImage: true
                    }
                },
                userInterests: {
                    include: {
                        interest: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    }
                },
                _count: {
                    select: {
                        posts: true,
                        followers: true,
                        following: true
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

        const followRecord = userId === currentUserId
            ? null
            : await prisma.follow.findUnique({
                where: {
                    followerId_followingId: {
                        followerId: currentUserId,
                        followingId: userId
                    }
                }
            });

        return res.status(200).json({
            success: true,
            profile: {
                id: user.id,
                name: user.name,
                college: user.college?.name || "",
                details: user.profile,
                interests: user.userInterests.map(
                    item => item.interest
                ),
                postCount: user._count.posts,
                followersCount: user._count.followers,
                followingCount: user._count.following,
                isFollowing: Boolean(followRecord),
                isOwnProfile: userId === currentUserId
            }
        });

    } catch (error) {
        console.error("Get public profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch user profile"
        });
    }
};

// CREATE OR UPDATE MY PROFILE
const updateMyProfile = async (req, res) => {
    try {
        const validation = profileSchema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues
            });
        }

        const data = validation.data;

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Provide at least one profile field to update"
            });
        }

        const userId = req.user.id;

        const profile = await prisma.profile.upsert({
            where: { userId },

            update: data,

            create: {
                userId,
                ...data
            }
        });

        return res.status(200).json({
            success: true,
            message: "Profile saved successfully",
            profile
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not save profile"
        });
    }
};

// ADD INTERESTS
const addInterests = async (req, res) => {
    try {
        const schema = z.object({
            interests: z.array(
                z.string().trim().min(1).max(30)
            ).min(1).max(20)
        }).strict();

        const validation = schema.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({
                success: false,
                errors: validation.error.issues
            });
        }

        const userId = req.user.id;

        const names = [
            ...new Set(
                validation.data.interests.map(name =>
                    name.trim().toLowerCase()
                )
            )
        ];

        await prisma.$transaction(async (tx) => {
            for (const name of names) {
                const interest = await tx.interest.upsert({
                    where: { name },
                    update: {},
                    create: { name }
                });

                await tx.userInterest.upsert({
                    where: {
                        userId_interestId: {
                            userId,
                            interestId: interest.id
                        }
                    },
                    update: {},
                    create: {
                        userId,
                        interestId: interest.id
                    }
                });
            }
        });

        return res.status(200).json({
            success: true,
            message: "Interests added successfully",
            interests: names
        });

    } catch (error) {
        console.error("Add interests error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not add interests"
        });
    }
};

// GET MY INTERESTS
const getMyInterests = async (req, res) => {
    try {
        const userId = req.user.id;

        const userInterests = await prisma.userInterest.findMany({
            where: { userId },
            include: {
                interest: true
            }
        });

        return res.status(200).json({
            success: true,
            interests: userInterests.map(item => ({
                id: item.interest.id,
                name: item.interest.name
            }))
        });

    } catch (error) {
        console.error("Get interests error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not fetch interests"
        });
    }
};

// REMOVE AN INTEREST
const removeInterest = async (req, res) => {
    try {
        const interestId = Number(req.params.id);

        if (!Number.isSafeInteger(interestId) || interestId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid interest ID"
            });
        }

        const userId = req.user.id;

        const existing = await prisma.userInterest.findUnique({
            where: {
                userId_interestId: {
                    userId,
                    interestId
                }
            }
        });

        if (!existing) {
            return res.status(404).json({
                success: false,
                message: "Interest not found in your profile"
            });
        }

        await prisma.userInterest.delete({
            where: {
                userId_interestId: {
                    userId,
                    interestId
                }
            }
        });

        return res.status(200).json({
            success: true,
            message: "Interest removed successfully"
        });

    } catch (error) {
        console.error("Remove interest error:", error);

        return res.status(500).json({
            success: false,
            message: "Could not remove interest"
        });
    }
};

module.exports = {
    searchStudents,
    getMyProfile,
    getUserProfile,
    updateMyProfile,
    addInterests,
    getMyInterests,
    removeInterest
};