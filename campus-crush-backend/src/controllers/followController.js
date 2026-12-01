const prisma = require("../config/database");
const { createNotification } = require("../services/notificationService");

// Follow or unfollow a user
exports.toggleFollow = async (req, res) => {
    try {
        const followerId = Number(req.user.id);
        const followingId = Number(req.params.userId);

        if (!Number.isInteger(followingId) || followingId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        if (followerId === followingId) {
            return res.status(400).json({
                success: false,
                message: "You cannot follow yourself."
            });
        }

        const targetUser = await prisma.user.findUnique({
            where: { id: followingId },
            select: { id: true }
        });

        if (!targetUser) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        const existingFollow = await prisma.follow.findUnique({
            where: {
                followerId_followingId: {
                    followerId,
                    followingId
                }
            }
        });

        if (existingFollow) {
            await prisma.follow.delete({
                where: { id: existingFollow.id }
            });

            return res.status(200).json({
                success: true,
                following: false,
                message: "User unfollowed successfully."
            });
        }

        await prisma.follow.create({
            data: {
                followerId,
                followingId
            }
        });

        await createNotification({
    userId: followingId,
    actorId: followerId,
    type: "FOLLOW",
    message: "started following you"
});

        return res.status(201).json({
            success: true,
            following: true,
            message: "User followed successfully."
        });

    } catch (error) {
        console.error("Toggle follow error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to update follow status."
        });
    }
};

// Get a user's followers
exports.getFollowers = async (req, res) => {
    try {
        const userId = Number(req.params.userId);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        const followers = await prisma.follow.findMany({
            where: { followingId: userId },
            include: {
                follower: {
                    select: {
                        id: true,
                        name: true,
                        profile: {
                            select: { profileImage: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return res.status(200).json({
            success: true,
            followers: followers.map(item => item.follower)
        });

    } catch (error) {
        console.error("Get followers error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load followers."
        });
    }
};

// Get users a person is following
exports.getFollowing = async (req, res) => {
    try {
        const userId = Number(req.params.userId);

        if (!Number.isInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        const following = await prisma.follow.findMany({
            where: { followerId: userId },
            include: {
                following: {
                    select: {
                        id: true,
                        name: true,
                        profile: {
                            select: { profileImage: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: "desc" }
        });

        return res.status(200).json({
            success: true,
            following: following.map(item => item.following)
        });

    } catch (error) {
        console.error("Get following error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load following list."
        });
    }
};