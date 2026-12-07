const prisma = require("../config/database");
const cloudinary = require("../config/cloudinary");
const uploadToCloudinary = require("../utils/uploadToCloudinary");

// CREATE POST
exports.createPost = async (req, res) => {
    let uploadedMedia = null;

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

        // Upload media to Cloudinary
        uploadedMedia = await uploadToCloudinary(
            req.file,
            "posts"
        );

        const post = await prisma.post.create({
            data: {
                userId: Number(req.user.id),
                image: uploadedMedia.url,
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

        // Remove uploaded media if database creation fails
        if (uploadedMedia?.publicId) {
            try {
                await cloudinary.uploader.destroy(
                    uploadedMedia.publicId,
                    {
                        resource_type: uploadedMedia.resourceType
                    }
                );
            } catch (cleanupError) {
                console.error(
                    "Cloudinary cleanup error:",
                    cleanupError
                );
            }
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create post."
        });
    }
};


    // GET ALL POSTS - STABLE RANDOMIZED PAGINATION
exports.getAllPosts = async (req, res) => {
    try {
        const currentUserId = Number(req.user.id);

        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            20,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const skip = (page - 1) * limit;

        // Validate feed session seed
        const seed = String(req.query.seed || "");

        if (!/^[a-zA-Z0-9-]{8,64}$/.test(seed)) {
            return res.status(400).json({
                success: false,
                message: "Invalid feed session."
            });
        }

        // Get or create the feed snapshot
        let snapshotMaxId;

        if (req.query.snapshotMaxId === undefined) {
            const latestPost = await prisma.post.findFirst({
                orderBy: {
                    id: "desc"
                },
                select: {
                    id: true
                }
            });

            snapshotMaxId = latestPost ? latestPost.id : 0;
        } else {
            snapshotMaxId = Number(req.query.snapshotMaxId);

            if (
                !Number.isSafeInteger(snapshotMaxId) ||
                snapshotMaxId < 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid feed snapshot."
                });
            }
        }

        // Count posts inside this feed snapshot
        const totalPosts = await prisma.post.count({
            where: {
                id: {
                    lte: snapshotMaxId
                }
            }
        });

        // Fetch IDs in a deterministic randomized order
        const orderedIds = await prisma.$queryRaw`
            SELECT id
            FROM posts
            WHERE id <= ${snapshotMaxId}
            ORDER BY CRC32(CONCAT(id, ${seed})) ASC, id ASC
            LIMIT ${limit + 1}
            OFFSET ${skip}
        `;

        const hasMore = orderedIds.length > limit;

        const postIds = orderedIds
            .slice(0, limit)
            .map(row => Number(row.id));

        // Fetch post details
        const fetchedPosts = postIds.length
            ? await prisma.post.findMany({
                where: {
                    id: {
                        in: postIds
                    }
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
                }
            })
            : [];

        // Restore the randomized SQL order
        const postMap = new Map(
            fetchedPosts.map(post => [post.id, post])
        );

        const posts = postIds
            .map(id => postMap.get(id))
            .filter(Boolean);

        // Get follow status
        const authorIds = [
            ...new Set(
                posts
                    .map(post => Number(post.userId))
                    .filter(id => id !== currentUserId)
            )
        ];

        const followRecords = authorIds.length
            ? await prisma.follow.findMany({
                where: {
                    followerId: currentUserId,
                    followingId: {
                        in: authorIds
                    }
                },
                select: {
                    followingId: true
                }
            })
            : [];

        const followingIds = new Set(
            followRecords.map(record => Number(record.followingId))
        );

        // Format posts
        const formattedPosts = posts.map(post => ({
            ...post,
            likeCount: post._count.likes,
            commentCount: post._count.comments,
            isLiked: post.likes.length > 0,
            isFollowing: followingIds.has(Number(post.userId))
        }));

        return res.status(200).json({
            success: true,
            posts: formattedPosts,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalPosts / limit),
                totalPosts,
                hasMore,
                snapshotMaxId
            }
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
                userId: Number(req.user.id)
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

        // Check whether the current user follows the post owner
        const followRecord = userId !== currentUserId
            ? await prisma.follow.findUnique({
                where: {
                    followerId_followingId: {
                        followerId: currentUserId,
                        followingId: userId
                    }
                }
            })
            : null;

        const formattedPosts = posts.map(post => ({
            ...post,
            likeCount: post._count.likes,
            commentCount: post._count.comments,
            shareCount: post._count.shares,
            isLiked: post.likes.length > 0,
            isFollowing: Boolean(followRecord)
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
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(postId) || postId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid post ID."
            });
        }

        const post = await prisma.post.findFirst({
            where: {
                id: postId,
                userId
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
