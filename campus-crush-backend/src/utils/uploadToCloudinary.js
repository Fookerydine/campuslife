const cloudinary = require("../config/cloudinary");

/**
 * Upload a file from Multer memory storage to Cloudinary.
 *
 * @param {Object} file - Multer uploaded file
 * @param {String} folder - Cloudinary folder name
 * @returns {Promise<Object>} Uploaded media details
 */
const uploadToCloudinary = (file, folder = "campus-crush") => {
    return new Promise((resolve, reject) => {
        if (!file || !file.buffer) {
            return reject(new Error("No valid file buffer provided."));
        }

        const isVideo = file.mimetype.startsWith("video/");

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: `campus-crush/${folder}`,
                resource_type: isVideo ? "video" : "image",
                use_filename: false,
                unique_filename: true
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                if (!result || !result.secure_url) {
                    return reject(
                        new Error("Cloudinary did not return a media URL.")
                    );
                }

                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    resourceType: result.resource_type,
                    format: result.format
                });
            }
        );

        uploadStream.end(file.buffer);
    });
};

module.exports = uploadToCloudinary;
