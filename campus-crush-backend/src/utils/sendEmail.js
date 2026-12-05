const sendEmail = async ({ to, subject, text, html }) => {
    try {
        const apiKey = process.env.RESEND_API_KEY;
        const fromEmail = process.env.EMAIL_FROM;

        if (!apiKey) {
            throw new Error("RESEND_API_KEY is not configured");
        }

        if (!fromEmail) {
            throw new Error("EMAIL_FROM is not configured");
        }

        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: fromEmail,
                to: [to],
                subject,
                text,
                html
            })
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Resend API error:", {
                status: response.status,
                message: result.message
            });

            throw new Error("Email delivery failed");
        }

        console.log("Email sent successfully:", result.id);

        return {
            success: true,
            messageId: result.id
        };

    } catch (error) {
        console.error("Email sending error:", error.message);
        throw new Error("Email could not be sent");
    }
};

module.exports = sendEmail;
