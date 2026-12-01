const prisma = require("../config/database");
const { createNotification } = require("../services/notificationService");

// TOGGLE LIKE
exports.toggleLike = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const postId = Number(req.params.postId);

        if (!Number.isInteger(postId) || postId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid post ID."
            });
        }

        const post = await prisma.post.findUnique({
            where: { id: postId }
        });

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found."
            });
        }

        const existingLike = await prisma.like.findUnique({
            where: {
                userId_postId: {
                    userId,
                    postId
                }
            }
        });

        let liked;

        if (existingLike) {
            await prisma.like.delete({
                where: { id: existingLike.id }
            });

            liked = false;
        } else {
            await prisma.like.create({
                data: {
                    userId,
                    postId
                }
            });

            liked = true;

            if (post.userId !== userId) {
    await createNotification({
        userId: post.userId,
        actorId: userId,
        type: "LIKE",
        message: "liked your post",
        postId
    });
}
        }

        const likeCount = await prisma.like.count({
            where: { postId }
        });

        return res.status(200).json({
            success: true,
            liked,
            likeCount
        });

    } catch (error) {
        console.error("Toggle like error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update like."
        });
    }
};


// ADD COMMENT
exports.addComment = async (req, res) => {
    try {
        const userId = Number(req.user.id);
        const postId = Number(req.params.postId);
        const content = req.body.content?.trim();

        if (!Number.isInteger(postId) || postId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid post ID."
            });
        }

        if (!content || content.length > 1000) {
            return res.status(400).json({
                success: false,
                message: "Comment must contain 1–1000 characters."
            });
        }

        const post = await prisma.post.findUnique({
            where: { id: postId }
        });

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found."
            });
        }

        const comment = await prisma.comment.create({
            data: {
                userId,
                postId,
                content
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
                }
            }
        });

        if (post.userId !== userId) {
    await createNotification({
        userId: post.userId,
        actorId: userId,
        type: "COMMENT",
        message: "commented on your post",
        postId
    });
}

        return res.status(201).json({
            success: true,
            message: "Comment added successfully.",
            comment
        });

    } catch (error) {
        console.error("Add comment error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add comment."
        });
    }
};


// GET POST COMMENTS
exports.getPostComments = async (req, res) => {
    try {
        const postId = Number(req.params.postId);

        if (!Number.isInteger(postId) || postId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid post ID."
            });
        }

        const post = await prisma.post.findUnique({
            where: { id: postId }
        });

        if (!post) {
            return res.status(404).json({
                success: false,
                message: "Post not found."
            });
        }

        const comments = await prisma.comment.findMany({
            where: { postId },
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
            },
            orderBy: {
                createdAt: "asc"
            }
        });

        return res.status(200).json({
            success: true,
            comments
        });

    } catch (error) {
        console.error("Get comments error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load comments."
        });
    }
};