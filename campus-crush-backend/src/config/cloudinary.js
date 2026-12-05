const { v2: cloudinary } = require("cloudinary");

// Cloudinary reads credentials from CLOUDINARY_URL
cloudinary.config({
    secure: true
});

module.exports = cloudinary;
