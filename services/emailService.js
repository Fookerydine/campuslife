const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_APP_PASSWORD
    }
});

async function sendVerificationEmail(email, otp) {
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Campus Crush - College Email Verification",
        text: `Your college verification OTP is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`
    });
}

module.exports = {
    sendVerificationEmail
};