const prisma = require("../config/database");

// CREATE POST
// CREATE POST
exports.createPost = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image or video."
            });
        }

        const isVideo = req.file.mimetype.startsWith("video/");

        const mediaType = isVideo ? "VIDEO" : "IMAGE";

        const caption = req.body.caption?.trim() || null;

        const post = await prisma.post.create({
            data: {
                userId: Number(req.user.id),

                // Existing database field stores both image and video paths
                image: `/uploads/${req.file.filename}`,

                // New Prisma field
                mediaType,

                caption,

                musicProvider: req.body.musicProvider || null,
                musicTrackId: req.body.musicTrackId || null,
                musicTitle: req.body.musicTitle || null,
                musicArtist: req.body.musicArtist || null,
                musicPreviewUrl: req.body.musicPreviewUrl || null,

                musicStartTime: req.body.musicStartTime
                    ? Number(req.body.musicStartTime)
                    : null
            }
        });

        return res.status(201).json({
            success: true,
            message: "Post created successfully.",
            post
        });

    } catch (error) {
        console.error("Create post error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create post."
        });
    }
};


// GET ALL POSTS
exports.getAllPosts = async (req, res) => {
    try {
        const currentUserId = Number(req.user.id);

        const posts = await prisma.post.findMany({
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
                },

                _count: {
                    select: {
                        likes: true,
                        comments: true
                    }
                },

                likes: {
                    where: {
                        userId: currentUserId
                    },
                    select: {
                        id: true
                    }
                }
            },

            orderBy: {
                createdAt: "desc"
            }
        });

        const authorIds = [
            ...new Set(
                posts
                    .map(post => post.userId)
                    .filter(id => Number(id) !== currentUserId)
            )
        ];

        const followRecords = await prisma.follow.findMany({
            where: {
                followerId: currentUserId,
                followingId: {
                    in: authorIds
                }
            },
            select: {
                followingId: true
            }
        });

        const followingIds = new Set(
            followRecords.map(record => Number(record.followingId))
        );

        const formattedPosts = posts.map(post => ({
            ...post,
            likeCount: post._count.likes,
            commentCount: post._count.comments,
            isLiked: post.likes.length > 0,
            isFollowing: followingIds.has(Number(post.userId))
        }));

        return res.status(200).json({
            success: true,
            posts: formattedPosts
        });

    } catch (error) {
        console.error("Get posts error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load posts."
        });
    }
};


// GET MY POSTS
exports.getMyPosts = async (req, res) => {
    try {
        const posts = await prisma.post.findMany({
            where: {
                userId: req.user.id
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            posts
        });

    } catch (error) {
        console.error("Get my posts error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load your posts."
        });
    }
};


// GET ANOTHER USER'S POSTS
exports.getUserPosts = async (req, res) => {
    try {
        const userId = Number(req.params.userId);
        const currentUserId = Number(req.user.id);

        if (!Number.isSafeInteger(userId) || userId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID."
            });
        }

        const posts = await prisma.post.findMany({
            where: {
                userId
            },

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
                },

                _count: {
                    select: {
                        likes: true,
                        comments: true,
                        shares: true
                    }
                },

                likes: {
                    where: {
                        userId: currentUserId
                    },
                    select: {
                        id: true
                    }
                }
            },

            orderBy: {
                createdAt: "desc"
            }
        });

        const formattedPosts = posts.map(post => ({
    ...post,
    likeCount: post._count.likes,
    commentCount: post._count.comments,
    shareCount: post._count.shares,
    isLiked: post.likes.length > 0,
    isFollowing: followingIds.has(Number(post.userId))
}));

        return res.status(200).json({
            success: true,
            posts: formattedPosts
        });

    } catch (error) {
        console.error("Get user posts error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load user posts."
        });
    }
};

// DELETE POST
exports.deletePost = async (req, res) => {
    try {
        const postId = Number(req.params.id);

        const post = await prisma.post.findFirst({
            where: {
                id: postId,
                userId: req.user.id
            }
        });

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found."
            });
        }

        await prisma.post.delete({
            where: {
                id: postId
            }
        });

        return res.status(200).json({
            success: true,
            message: "Post deleted successfully."
        });

    } catch (error) {
        console.error("Delete post error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete post."
        });
    }
};