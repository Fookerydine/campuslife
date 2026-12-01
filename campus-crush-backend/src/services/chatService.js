const prisma = require("../config/database");
const chatArchivePrisma = require("../config/chatArchiveDatabase");
const { createNotification } = require("./notificationService");

const { getIO } = require("../config/socket");

const chatService = {
    async sendMessage(senderId, receiverId, content, options = {}) {
        const sender = Number(senderId);
        const receiver = Number(receiverId);

        if (
            !Number.isSafeInteger(sender) ||
            !Number.isSafeInteger(receiver) ||
            sender <= 0 ||
            receiver <= 0 ||
            sender === receiver
        ) {
            throw new Error("Invalid sender or receiver.");
        }

        const messageType = options.messageType || "TEXT";
const sharedPostId = options.sharedPostId
    ? Number(options.sharedPostId)
    : null;

if (!["TEXT", "REEL", "POST"].includes(messageType)) {
    throw new Error("Invalid message type.");
}

let cleanContent = "";

if (messageType === "TEXT") {
    if (typeof content !== "string" || !content.trim()) {
        throw new Error("Message cannot be empty.");
    }

    cleanContent = content.trim();

    if (cleanContent.length > 5000) {
        throw new Error("Message is too long.");
    }
}

if (messageType === "REEL" || messageType === "POST") {
    if (
        !Number.isSafeInteger(sharedPostId) ||
        sharedPostId <= 0
    ) {
        throw new Error("Invalid post ID.");
    }

    const sharedPost = await prisma.post.findUnique({
        where: { id: sharedPostId },
        select: {
            id: true,
            mediaType: true
        }
    });

    if (!sharedPost) {
        throw new Error("The selected post is unavailable.");
    }

    if (messageType === "REEL" && sharedPost.mediaType !== "VIDEO") {
        throw new Error("The selected Reel is unavailable.");
    }

    if (messageType === "POST" && sharedPost.mediaType !== "IMAGE") {
        throw new Error("The selected post is unavailable.");
    }

    cleanContent = messageType === "REEL"
        ? "Shared a Reel"
        : "Shared a Post";
}

        const users = await prisma.user.findMany({
            where: {
                id: { in: [sender, receiver] },
                isSuspended: false
            },
            select: {
                id: true,
                name: true
            }
        });

        if (users.length !== 2) {
            throw new Error("Sender or receiver is unavailable.");
        }

        const senderUser = users.find(user => user.id === sender);
        const receiverUser = users.find(user => user.id === receiver);

        const userOneId = Math.min(sender, receiver);
        const userTwoId = Math.max(sender, receiver);

        let conversation = await prisma.conversation.findUnique({
            where: {
                userOneId_userTwoId: {
                    userOneId,
                    userTwoId
                }
            }
        });

        if (!conversation) {
            try {
                conversation = await prisma.conversation.create({
                    data: {
                        userOneId,
                        userTwoId
                    }
                });
            } catch (error) {
                // Another request may have created the same conversation.
                if (error.code !== "P2002") {
                    throw error;
                }

                conversation = await prisma.conversation.findUnique({
                    where: {
                        userOneId_userTwoId: {
                            userOneId,
                            userTwoId
                        }
                    }
                });

                if (!conversation) {
                    throw error;
                }
            }
        }

        if (conversation.deletedForEveryoneAt) {
            throw new Error("This conversation is no longer available.");
        }

        const messageTime = new Date();

        const message = await prisma.message.create({
            data: {
                conversationId: conversation.id,
                senderId: sender,
                receiverId: receiver,
                content: cleanContent,
                messageType,
                sharedPostId,
                createdAt: messageTime
            }
        });

        try {
            let archivedConversation =
                await chatArchivePrisma.archivedConversation.findUnique({
                    where: {
                        operationalConversationId: conversation.id
                    }
                });

            if (!archivedConversation) {
                archivedConversation =
                    await chatArchivePrisma.archivedConversation.create({
                        data: {
                            operationalConversationId: conversation.id,
                            userOneId,
                            userTwoId,
                            userOneName:
                                users.find(user => user.id === userOneId).name,
                            userTwoName:
                                users.find(user => user.id === userTwoId).name,
                            createdAt: conversation.createdAt
                        }
                    });
            }

            await chatArchivePrisma.archivedMessage.upsert({
                where: {
                    operationalMessageId: message.id
                },
                update: {},
                create: {
    archivedConversationId: archivedConversation.id,
    operationalMessageId: message.id,
    senderId: sender,
    receiverId: receiver,
    senderName: senderUser.name,
    receiverName: receiverUser.name,
    content: cleanContent,
    messageType,
    sharedPostId,
    createdAt: messageTime
}
            });

        } catch (archiveError) {
            try {
                await prisma.message.delete({
                    where: { id: message.id }
                });
            } catch (rollbackError) {
                console.error("Message rollback failed:", rollbackError);
            }

            console.error("Message archive failed:", archiveError);
            throw new Error("Message could not be archived. Please try again.");
        }

if (messageType === "REEL" || messageType === "POST") {
    await prisma.postShare.create({
        data: {
            postId: sharedPostId,
            userId: sender,
            shareType: "CHAT"
        }
    });
}

await createNotification({
    userId: receiver,
    actorId: sender,
    type: "MESSAGE",
    message:
        messageType === "TEXT"
            ? "sent you a message"
            : messageType === "REEL"
                ? "shared a Reel with you"
                : "shared a post with you",
    conversationId: conversation.id
});

        getIO().to(`user:${receiverId}`).emit("new_message", {
    id: message.id.toString(),
    conversationId: message.conversationId.toString(),
    senderId: Number(senderId),
    receiverId: Number(receiverId),
    content: message.content,
    messageType: message.messageType,
    sharedPostId: message.sharedPostId,
    createdAt: message.createdAt
});

        return message;
    },
    
async getConversations(userId) {
        const user = Number(userId);

        if (!Number.isSafeInteger(user) || user <= 0) {
            throw new Error("Invalid user ID.");
        }

        const conversations = await prisma.conversation.findMany({
            where: {
                OR: [
                    {
                        userOneId: user,
                        userOneHiddenAt: null
                    },
                    {
                        userTwoId: user,
                        userTwoHiddenAt: null
                    }
                ],
                deletedForEveryoneAt: null
            },
            include: {
                userOne: {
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
userTwo: {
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
                messages: {
                    orderBy: {
                        createdAt: "desc"
                    },
                    take: 1,
                    select: {
    id: true,
    senderId: true,
    receiverId: true,
    content: true,
    messageType: true,
    sharedPostId: true,
    createdAt: true
}
                }
                
            },
           
            orderBy: {
                updatedAt: "desc"
            }
        });

        const unreadCounts = await prisma.message.groupBy({
    by: ["conversationId"],
    where: {
        receiverId: user,
        readAt: null,
        deletedForReceiverAt: null,
        deletedForEveryoneAt: null,
        conversationId: {
            in: conversations.map(conversation => conversation.id)
        }
    },
    _count: {
        _all: true
    }
});

const unreadCountMap = new Map(
    unreadCounts.map(item => [
        item.conversationId.toString(),
        item._count._all
    ])
);

        return conversations.map(conversation => ({
            id: conversation.id.toString(),
            otherUser:
                conversation.userOneId === user
                    ? conversation.userTwo
                    : conversation.userOne,
            lastMessage: conversation.messages[0]
                ? {
                    ...conversation.messages[0],
                    id: conversation.messages[0].id.toString()
                }
                : null,
                
            unreadCount: unreadCountMap.get(conversation.id.toString()) || 0,    
            updatedAt: conversation.updatedAt
        }));
    },

    async getMessages(userId, otherUserId, page = 1, limit = 30) {
    const user = Number(userId);
    const other = Number(otherUserId);
    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
        !Number.isSafeInteger(user) ||
        !Number.isSafeInteger(other) ||
        user <= 0 ||
        other <= 0 ||
        user === other
    ) {
        throw new Error("Invalid user IDs.");
    }

    if (
        !Number.isSafeInteger(currentPage) ||
        currentPage < 1 ||
        !Number.isSafeInteger(pageLimit) ||
        pageLimit < 1 ||
        pageLimit > 100
    ) {
        throw new Error("Invalid pagination values.");
    }

    const userOneId = Math.min(user, other);
    const userTwoId = Math.max(user, other);

    const conversation = await prisma.conversation.findUnique({
        where: {
            userOneId_userTwoId: {
                userOneId,
                userTwoId
            }
        }
    });

    if (!conversation || conversation.deletedForEveryoneAt) {
        throw new Error("Conversation not found.");
    }

    const hiddenAt =
        conversation.userOneId === user
            ? conversation.userOneHiddenAt
            : conversation.userTwoHiddenAt;

    if (hiddenAt) {
        throw new Error("Conversation not found.");
    }

    const messages = await prisma.message.findMany({
        where: {
            conversationId: conversation.id,
            deletedForEveryoneAt: null,
            OR: [
                {
                    senderId: user,
                    deletedForSenderAt: null
                },
                {
                    receiverId: user,
                    deletedForReceiverAt: null
                }
            ]
        },
        orderBy: {
            createdAt: "desc"
        },
        skip: (currentPage - 1) * pageLimit,
        take: pageLimit,
        select: {
            id: true,
            conversationId: true,
            senderId: true,
            receiverId: true,
            content: true,
            messageType: true,
            sharedPostId: true,
            createdAt: true,
            deliveredAt: true,
            readAt: true
        }
    });

    const sharedPostIds = [
        ...new Set(
            messages
                .filter(message => message.sharedPostId)
                .map(message => message.sharedPostId)
        )
    ];

    const sharedPosts = sharedPostIds.length
        ? await prisma.post.findMany({
            where: {
                id: { in: sharedPostIds }
            },
            select: {
                id: true,
                image: true,
                caption: true,
                mediaType: true,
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
        })
        : [];

    const postMap = new Map(
        sharedPosts.map(post => [post.id, post])
    );

    return messages.map(message => ({
        ...message,
        id: message.id.toString(),
        conversationId: message.conversationId.toString(),
        sharedPost: message.sharedPostId
            ? postMap.get(message.sharedPostId) || null
            : null
    }));
},

    async deleteConversationForMe(userId, otherUserId) {
    const user = Number(userId);
    const other = Number(otherUserId);

    if (
        !Number.isSafeInteger(user) ||
        !Number.isSafeInteger(other) ||
        user <= 0 ||
        other <= 0 ||
        user === other
    ) {
        throw new Error("Invalid user IDs.");
    }

    const userOneId = Math.min(user, other);
    const userTwoId = Math.max(user, other);

    const conversation = await prisma.conversation.findUnique({
        where: {
            userOneId_userTwoId: {
                userOneId,
                userTwoId
            }
        }
    });

    if (!conversation || conversation.deletedForEveryoneAt) {
        throw new Error("Conversation not found.");
    }

    const updateData =
        conversation.userOneId === user
            ? { userOneHiddenAt: new Date() }
            : { userTwoHiddenAt: new Date() };

    await prisma.conversation.update({
        where: { id: conversation.id },
        data: updateData
    });

    return {
        success: true,
        message: "Conversation deleted for you."
    };
},

async deleteConversationForEveryone(userId, otherUserId) {
    const user = Number(userId);
    const other = Number(otherUserId);

    if (
        !Number.isSafeInteger(user) ||
        !Number.isSafeInteger(other) ||
        user <= 0 ||
        other <= 0 ||
        user === other
    ) {
        throw new Error("Invalid user IDs.");
    }

    const userOneId = Math.min(user, other);
    const userTwoId = Math.max(user, other);

    const conversation = await prisma.conversation.findUnique({
        where: {
            userOneId_userTwoId: {
                userOneId,
                userTwoId
            }
        },
        include: {
            messages: {
                select: {
                    id: true,
                    createdAt: true
                }
            }
        }
    });

    if (!conversation || conversation.deletedForEveryoneAt) {
        throw new Error("Conversation not found.");
    }

    if (conversation.userOneId !== user && conversation.userTwoId !== user) {
        throw new Error("You are not part of this conversation.");
    }

    if (conversation.messages.length === 0) {
        throw new Error("Conversation has no messages.");
    }

    const now = new Date();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    const hasExpiredMessage = conversation.messages.some(message => {
        return now.getTime() - message.createdAt.getTime() > twentyFourHours;
    });

    if (hasExpiredMessage) {
        throw new Error(
            "This conversation cannot be deleted for everyone because at least one message is older than 24 hours."
        );
    }

    const archivedConversation =
        await chatArchivePrisma.archivedConversation.findUnique({
            where: {
                operationalConversationId: conversation.id
            },
            include: {
                messages: {
                    select: {
                        id: true,
                        operationalMessageId: true
                    }
                }
            }
        });

    if (!archivedConversation) {
        throw new Error("Archived conversation not found. Deletion cancelled.");
    }

    // Record the deletion request in Database B first.
    await chatArchivePrisma.archiveDeletionLog.create({
        data: {
            archivedConversationId: archivedConversation.id,
            requestedBy: user,
            deletionType: "DELETE_FOR_EVERYONE",
            deletedAt: now
        }
    });

    // Hide the conversation for both users in Database A.
    await prisma.conversation.update({
        where: {
            id: conversation.id
        },
        data: {
            deletedForEveryoneAt: now
        }
    });

    return {
        success: true,
        message: "Conversation deleted for everyone."
    };
},

async deleteMessageForMe(userId, messageId) {
    const user = Number(userId);
    const id = BigInt(messageId);

    if (!Number.isSafeInteger(user) || user <= 0 || id <= 0n) {
        throw new Error("Invalid user or message ID.");
    }

    const message = await prisma.message.findUnique({
        where: { id }
    });

    if (!message) {
        throw new Error("Message not found.");
    }

    const isSender = message.senderId === user;
    const isReceiver = message.receiverId === user;

    if (!isSender && !isReceiver) {
        throw new Error("You are not part of this message.");
    }

    const field = isSender
        ? "deletedForSenderAt"
        : "deletedForReceiverAt";

    await prisma.message.update({
        where: { id },
        data: { [field]: new Date() }
    });

    return {
        success: true,
        message: "Message deleted for you."
    };
},

async deleteMessageForEveryone(userId, messageId) {
    const user = Number(userId);
    const id = BigInt(messageId);

    if (!Number.isSafeInteger(user) || user <= 0 || id <= 0n) {
        throw new Error("Invalid user or message ID.");
    }

    const message = await prisma.message.findUnique({
        where: { id }
    });

    if (!message) {
        throw new Error("Message not found.");
    }

    if (message.senderId !== user) {
        throw new Error("Only the sender can delete this message for everyone.");
    }

    if (message.deletedForEveryoneAt) {
        throw new Error("Message has already been deleted for everyone.");
    }

    const twentyFourHours = 24 * 60 * 60 * 1000;

    if (Date.now() - message.createdAt.getTime() > twentyFourHours) {
        throw new Error("Messages can only be deleted for everyone within 24 hours.");
    }

    await prisma.message.update({
        where: { id },
        data: { deletedForEveryoneAt: new Date() }
    });

    return {
        success: true,
        message: "Message deleted for everyone."
    };
},

};

module.exports = chatService;