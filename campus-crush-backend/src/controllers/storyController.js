const prisma = require("../config/database");
const { createNotification } = require("../services/notificationService");
const cloudinary = require("../config/cloudinary");
const uploadToCloudinary = require("../utils/uploadToCloudinary");

// CREATE STORY

// CREATE STORY

exports.createStory = async (req, res) => {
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

        if (caption && caption.length > 150) {
            return res.status(400).json({
                success: false,
                message: "Caption cannot exceed 150 characters."
            });
        }

        // Upload story media to Cloudinary
        uploadedMedia = await uploadToCloudinary(
            req.file,
            "stories"
        );

        // Limit video story playback to the first 30 seconds
        const storyMediaUrl = isVideo
            ? cloudinary.url(uploadedMedia.publicId, {
                resource_type: "video",
                secure: true,
                transformation: [
                    {
                        start_offset: 0,
                        duration: 30
                    }
                ]
            })
            : uploadedMedia.url;

        const now = new Date();

        const story = await prisma.story.create({
            data: {
                userId: Number(req.user.id),
                image: storyMediaUrl,
                mediaType,
                caption,
                expiresAt: new Date(
                    now.getTime() + 24 * 60 * 60 * 1000
                )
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

        return res.status(201).json({
            success: true,
            message: "Story shared successfully.",
            story
        });

    } catch (error) {
        console.error("Create story error:", error);

        // Clean up Cloudinary upload if database creation fails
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
                    "Story media cleanup error:",
                    cleanupError
                );
            }
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create story."
        });
    }
};

// GET ACTIVE STORIES
exports.getStories = async (req, res) => {
    try {
        const stories = await prisma.story.findMany({
            where: {
                expiresAt: {
                    gt: new Date()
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
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            stories
        });

    } catch (error) {
        console.error("Get stories error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to load stories."
        });
    }
};

exports.getStories = async (req, res) => {
    try {
        const stories = await prisma.story.findMany({
            where: {
                expiresAt: {
                    gt: new Date()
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
                views: {
                    where: {
                        userId: req.user.id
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

        const formattedStories = stories.map(story => ({
            ...story,
            viewedByCurrentUser: story.views.length > 0,
            views: undefined
        }));

        return res.status(200).json({
            success: true,
            stories: formattedStories
        });
    } catch (error) {
        console.error("Get stories error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load stories."
        });
    }
};


// DELETE OWN STORY
exports.deleteStory = async (req, res) => {
    try {
        const storyId = Number(req.params.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                userId: Number(req.user.id)
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        await prisma.story.delete({
            where: {
                id: storyId
            }
        });

        return res.status(200).json({
            success: true,
            message: "Story deleted successfully."
        });

    } catch (error) {
        console.error("Delete story error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete story."
        });
    }
};

// RECORD STORY VIEW
exports.recordStoryView = async (req, res) => {
    try {
        const storyId = Number(req.params.id);
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                expiresAt: {
                    gt: new Date()
                }
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found or expired."
            });
        }

        // Do not count the owner's own view
        if (story.userId === userId) {
            return res.status(200).json({
                success: true,
                message: "Story owner's view not recorded."
            });
        }

        await prisma.storyView.upsert({
            where: {
                storyId_userId: {
                    storyId,
                    userId
                }
            },
            update: {},
            create: {
                storyId,
                userId
            }
        });

        return res.status(200).json({
            success: true,
            message: "Story view recorded."
        });

    } catch (error) {
        console.error("Record story view error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to record story view."
        });
    }
};

// GET STORY VIEWERS (OWNER ONLY)
exports.getStoryViews = async (req, res) => {
    try {
        const storyId = Number(req.params.id);
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                userId
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        const views = await prisma.storyView.findMany({
            where: {
                storyId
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
            },
            orderBy: {
                viewedAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: views.length,
            views
        });

    } catch (error) {
        console.error("Get story views error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve story viewers."
        });
    }
};

// LIKE / UNLIKE STORY
exports.toggleStoryLike = async (req, res) => {
    try {
        const storyId = Number(req.params.id);
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                expiresAt: { gt: new Date() }
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found or expired."
            });
        }

        const existingLike = await prisma.storyLike.findUnique({
            where: {
                storyId_userId: {
                    storyId,
                    userId
                }
            }
        });

        let liked;

        if (existingLike) {
            await prisma.storyLike.delete({
                where: {
                    storyId_userId: {
                        storyId,
                        userId
                    }
                }
            });

            liked = false;
        } else {
            await prisma.storyLike.create({
                data: {
                    storyId,
                    userId
                }
            });

            liked = true;

            if (story.userId !== userId) {
    await createNotification({
        userId: story.userId,
        actorId: userId,
        type: "STORY_LIKE",
        message: "liked your story"
    });
}
        }

        const likeCount = await prisma.storyLike.count({
            where: { storyId }
        });

        return res.status(200).json({
            success: true,
            liked,
            likeCount
        });

    } catch (error) {
        console.error("Toggle story like error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update story like."
        });
    }
};


// GET STORY LIKE STATUS AND COUNT
exports.getStoryLikes = async (req, res) => {
    try {
        const storyId = Number(req.params.id);
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                expiresAt: { gt: new Date() }
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found or expired."
            });
        }

        const [likeCount, existingLike] = await Promise.all([
            prisma.storyLike.count({
                where: { storyId }
            }),
            prisma.storyLike.findUnique({
                where: {
                    storyId_userId: {
                        storyId,
                        userId
                    }
                }
            })
        ]);

        return res.status(200).json({
            success: true,
            liked: Boolean(existingLike),
            likeCount
        });

    } catch (error) {
        console.error("Get story likes error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve story likes."
        });
    }
};

// GET STORY LIKERS (OWNER ONLY)
exports.getStoryLikers = async (req, res) => {
    try {
        const storyId = Number(req.params.id);
        const userId = Number(req.user.id);

        if (!Number.isSafeInteger(storyId) || storyId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid story ID."
            });
        }

        const story = await prisma.story.findFirst({
            where: {
                id: storyId,
                userId
            }
        });

        if (!story) {
            return res.status(404).json({
                success: false,
                message: "Story not found."
            });
        }

        const likes = await prisma.storyLike.findMany({
            where: {
                storyId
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
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        return res.status(200).json({
            success: true,
            count: likes.length,
            likes
        });

    } catch (error) {
        console.error("Get story likers error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve story likers."
        });
    }
};
