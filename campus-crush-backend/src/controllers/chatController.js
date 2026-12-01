const chatService = require("../services/chatService");

exports.sendMessage = async (req, res) => {
    try {
        const senderId = req.user.id;

        const {
            receiverId,
            content,
            messageType = "TEXT",
            sharedPostId
        } = req.body;

        console.log("Authenticated sender ID:", senderId);
        console.log("Requested receiver ID:", receiverId);
        console.log("Message type:", messageType);

        const message = await chatService.sendMessage(
            senderId,
            receiverId,
            content,
            {
                messageType,
                sharedPostId
            }
        );

        return res.status(201).json({
            success: true,
            message: "Message sent successfully.",
            data: {
                ...message,
                id: message.id.toString(),
                conversationId: message.conversationId.toString()
            }
        });

    } catch (error) {
        console.error("Send message error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to send message."
        });
    }
};

exports.getConversations = async (req, res) => {
    try {
        const conversations = await chatService.getConversations(
            req.user.id
        );

        return res.status(200).json({
            success: true,
            data: conversations
        });

    } catch (error) {
        console.error("Get conversations error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to retrieve conversations."
        });
    }
};


exports.getMessages = async (req, res) => {
    try {
        const { userId } = req.params;
        const { page = 1, limit = 30 } = req.query;

        const messages = await chatService.getMessages(
            req.user.id,
            userId,
            page,
            limit
        );

        return res.status(200).json({
            success: true,
            data: messages,
            pagination: {
                page: Number(page),
                limit: Number(limit),
                count: messages.length
            }
        });

    } catch (error) {
        console.error("Get messages error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to retrieve messages."
        });
    }
};

exports.deleteConversationForMe = async (req, res) => {
    try {
        const result = await chatService.deleteConversationForMe(
            req.user.id,
            req.params.userId
        );

        return res.status(200).json(result);

    } catch (error) {
        console.error("Delete conversation error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to delete conversation."
        });
    }
};

exports.deleteConversationForEveryone = async (req, res) => {
    try {
        const result = await chatService.deleteConversationForEveryone(
            req.user.id,
            req.params.userId
        );

        return res.status(200).json(result);

    } catch (error) {
        console.error("Delete for everyone error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to delete conversation."
        });
    }
};

exports.deleteMessageForMe = async (req, res) => {
    try {
        const result = await chatService.deleteMessageForMe(
            req.user.id,
            req.params.messageId
        );

        return res.status(200).json(result);
    } catch (error) {
        console.error("Delete message for me error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to delete message."
        });
    }
};

exports.deleteMessageForEveryone = async (req, res) => {
    try {
        const result = await chatService.deleteMessageForEveryone(
            req.user.id,
            req.params.messageId
        );

        return res.status(200).json(result);
    } catch (error) {
        console.error("Delete message for everyone error:", error);

        return res.status(400).json({
            success: false,
            message: error.message || "Unable to delete message."
        });
    }
};