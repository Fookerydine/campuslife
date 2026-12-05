const prisma = require("../config/database");
const cloudinary = require("../config/cloudinary");
const uploadToCloudinary = require("../utils/uploadToCloudinary");

// Upload profile image
exports.uploadProfileImage = async (req, res) => {
    let uploadedMedia;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image."
            });
        }

        uploadedMedia = await uploadToCloudinary(req.file, "profiles");

        const profile = await prisma.profile.upsert({
            where: {
                userId: Number(req.user.id)
            },
            update: {
                profileImage: uploadedMedia.url
            },
            create: {
                userId: Number(req.user.id),
                profileImage: uploadedMedia.url
            }
        });

        return res.status(200).json({
            message: "Profile image uploaded successfully.",
            profile
        });

    } catch (error) {
        if (uploadedMedia?.publicId) {
            await cloudinary.uploader.destroy(
                uploadedMedia.publicId,
                { resource_type: uploadedMedia.resourceType }
            ).catch(() => {});
        }

        console.error("Profile image upload error:", error);

        return res.status(500).json({
            message: "Failed to upload profile image."
        });
    }
};

// Remove profile image
exports.removeProfileImage = async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: {
                userId: Number(req.user.id)
            }
        });

        if (!profile || !profile.profileImage) {
            return res.status(404).json({
                message: "Profile image not found."
            });
        }

        await prisma.profile.update({
            where: {
                userId: Number(req.user.id)
            },
            data: {
                profileImage: null
            }
        });

        return res.status(200).json({
            message: "Profile image removed successfully."
        });

    } catch (error) {
        console.error("Remove profile image error:", error);

        return res.status(500).json({
            message: "Failed to remove profile image."
        });
    }
};

// Upload cover image
exports.uploadCoverImage = async (req, res) => {
    let uploadedMedia;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image."
            });
        }

        uploadedMedia = await uploadToCloudinary(req.file, "covers");

        const profile = await prisma.profile.upsert({
            where: {
                userId: Number(req.user.id)
            },
            update: {
                coverImage: uploadedMedia.url
            },
            create: {
                userId: Number(req.user.id),
                coverImage: uploadedMedia.url
            }
        });

        return res.status(200).json({
            message: "Cover image uploaded successfully.",
            profile
        });

    } catch (error) {
        if (uploadedMedia?.publicId) {
            await cloudinary.uploader.destroy(
                uploadedMedia.publicId,
                { resource_type: uploadedMedia.resourceType }
            ).catch(() => {});
        }

        console.error("Cover image upload error:", error);

        return res.status(500).json({
            message: "Failed to upload cover image."
        });
    }
};

// Remove cover image
exports.removeCoverImage = async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: {
                userId: Number(req.user.id)
            }
        });

        if (!profile || !profile.coverImage) {
            return res.status(404).json({
                message: "Cover image not found."
            });
        }

        await prisma.profile.update({
            where: {
                userId: Number(req.user.id)
            },
            data: {
                coverImage: null
            }
        });

        return res.status(200).json({
            message: "Cover image removed successfully."
        });

    } catch (error) {
        console.error("Remove cover image error:", error);

        return res.status(500).json({
            message: "Failed to remove cover image."
        });
    }
};
