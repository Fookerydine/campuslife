const prisma = require("../config/database");
const fs = require("fs");
const path = require("path");


exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image."
      });
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    const profile = await prisma.profile.upsert({
      where: {
        userId: req.user.id
      },

      update: {
        profileImage: imageUrl
      },

      create: {
        userId: req.user.id,
        profileImage: imageUrl
      }
    });

    return res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully.",
      profileImage: profile.profileImage
    });

  } catch (error) {
    console.error("Profile image upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to upload profile image."
    });
  }
};

exports.removeProfileImage = async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: {
                userId: req.user.id
            }
        });

        if (!profile || !profile.profileImage) {
            return res.status(404).json({
                success: false,
                message: "No profile image found."
            });
        }

        const imagePath = path.join(
            __dirname,
            "../../uploads",
            path.basename(profile.profileImage)
        );

        await prisma.profile.update({
            where: {
                userId: req.user.id
            },
            data: {
                profileImage: null
            }
        });

        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        return res.status(200).json({
            success: true,
            message: "Profile image removed successfully."
        });

    } catch (error) {
        console.error("Profile image removal error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to remove profile image."
        });
    }
};

exports.uploadCoverImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a cover image."
            });
        }

        const newCoverImage = `/uploads/${req.file.filename}`;

        // Get the existing cover image
        const existingProfile = await prisma.profile.findUnique({
            where: {
                userId: req.user.id
            },
            select: {
                coverImage: true
            }
        });

        // Save the new cover image
        const profile = await prisma.profile.upsert({
            where: {
                userId: req.user.id
            },
            update: {
                coverImage: newCoverImage
            },
            create: {
                userId: req.user.id,
                coverImage: newCoverImage
            }
        });

        // Delete the previous cover image
        const oldCoverImage = existingProfile?.coverImage;

        if (oldCoverImage && oldCoverImage !== newCoverImage) {
            const uploadsDir = path.resolve(__dirname, "../../uploads");
            const oldImagePath = path.resolve(
                uploadsDir,
                path.basename(oldCoverImage)
            );

            if (
                oldImagePath.startsWith(uploadsDir + path.sep) &&
                fs.existsSync(oldImagePath)
            ) {
                try {
                    fs.unlinkSync(oldImagePath);
                } catch (fileError) {
                    console.error(
                        "Previous cover image cleanup error:",
                        fileError
                    );
                }
            }
        }

        return res.status(200).json({
            success: true,
            message: "Cover image uploaded successfully.",
            coverImage: profile.coverImage
        });

    } catch (error) {
        console.error("Cover image upload error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to upload cover image."
        });
    }
};


exports.removeCoverImage = async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: {
                userId: req.user.id
            }
        });

        if (!profile || !profile.coverImage) {
            return res.status(404).json({
                success: false,
                message: "No cover image found."
            });
        }

        const uploadsDir = path.resolve(__dirname, "../../uploads");
        const imagePath = path.resolve(
            uploadsDir,
            path.basename(profile.coverImage)
        );

        await prisma.profile.update({
            where: {
                userId: req.user.id
            },
            data: {
                coverImage: null
            }
        });

        if (
            imagePath.startsWith(uploadsDir + path.sep) &&
            fs.existsSync(imagePath)
        ) {
            fs.unlinkSync(imagePath);
        }

        return res.status(200).json({
            success: true,
            message: "Cover image removed successfully."
        });

    } catch (error) {
        console.error("Cover image removal error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to remove cover image."
        });
    }
};