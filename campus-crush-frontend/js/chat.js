const Chat = (() => {
let conversations = [];
let chatSearchQuery = "";
let chatSearchRequestId = 0;
let activeUserId = null;
let currentUser = null;
let initialized = false;
let socket = null;

let societyChats = [];  
let activeSocietyChat = null;  
let activeTeamChat = null;  
let activeChatType = "regular";  

const getToken = () => localStorage.getItem("campusToken");  

const getCurrentUser = () => {  
    try {  
        return JSON.parse(  
            localStorage.getItem("campusUser") || "null"  
        );  
    } catch {  
        return null;  
    }  
};  

// --------------------------------------------------  
// MEDIA URL  
// --------------------------------------------------  

function getMediaUrl(path) {  
    if (!path) return "";  

    if (  
        path.startsWith("http://") ||  
        path.startsWith("https://")  
    ) {  
        return path;  
    }  

    const backendOrigin = new URL(API_BASE_URL).origin;  

    return `${backendOrigin}${path.startsWith("/") ? "" : "/"}${path}`;  
}  

// --------------------------------------------------  
// SOCKET CONNECTION  
// --------------------------------------------------  

function connectSocket() {  
if (socket?.connected) return;  

if (socket) {  
    socket.disconnect();  
}  

socket = io(new URL(API_BASE_URL).origin, {  
    auth: {  
        token: getToken()  
    }  
});  

socket.on("connect", () => {  
    console.log("Campus Life chat connected:", socket.id);  
});  

socket.on("connect_error", error => {  
    console.error("Socket connection failed:", error.message);  
});  

socket.on("disconnect", reason => {  
    console.log("Chat disconnected:", reason);  
});  

// Receive new messages  
socket.on("new_message", async (message) => {  
    console.log("New message received:", message);  

    socket.emit("message_delivered", {  
        messageId: message.id  
    });  

    await loadConversations();  

    if (activeUserId === Number(message.senderId)) {  
        await loadMessages(activeUserId);  
    }  
});  

// Refresh unread conversation counts  
socket.on("chat_unread_refresh", async () => {  
    await loadConversations();  
});  

// Update message delivery/read status  
socket.on("message_status", (data) => {  
    const statusElement = document.querySelector(  
        `[data-message-status="${data.messageId}"]`  
    );  

    if (!statusElement) return;  

    statusElement.textContent =  
        data.status === "DELIVERED"  
            ? "Delivered"  
            : data.status === "READ"  
                ? "Read"  
                : "Sent";  
});

}

// --------------------------------------------------  
// HTML ESCAPING  
// --------------------------------------------------  

const escapeHTML = value =>  
    String(value ?? "").replace(/[&<>"']/g, char => ({  
        "&": "&amp;",  
        "<": "&lt;",  
        ">": "&gt;",  
        '"': "&quot;",  
        "'": "&#39;"  
    })[char]);  

// --------------------------------------------------  
// API REQUEST  
// --------------------------------------------------  

async function apiRequest(url, options = {}) {  
    const response = await fetch(`${API_BASE_URL}${url}`, {  
        ...options,  
        headers: {  
            "Content-Type": "application/json",  
            Authorization: `Bearer ${getToken()}`,  
            ...options.headers  
        }  
    });  

    let result;  

    try {  
        result = await response.json();  
    } catch {  
        throw new Error(  
            `Server returned an invalid response (${response.status}).`  
        );  
    }  

    if (!response.ok || result.success === false) {  
        throw new Error(  
            result.message || "Request failed."  
        );  
    }  

    return result;  
}  

// --------------------------------------------------  
// SOCIETY CHATS  
// --------------------------------------------------  

async function loadSocietyChats() {  
    const list = document.getElementById(  
        "societyConversationList"  
    );  

    if (!list) return;  

    list.innerHTML = `  
        <p class="chat-message-placeholder">  
            Loading society chats...  
        </p>  
    `;  

    try {  
        const result = await apiRequest("/societies/my");  

        societyChats = (  
            result.memberships || []  
        ).filter(  
            membership => membership.status === "APPROVED"  
        );  

        for (const membership of societyChats) {  
            const societyId = membership.society?.id;  

            if (!societyId) continue;  

            const teamResult = await apiRequest(  
                `/societies/${societyId}/teams`  
            );  

            membership.availableTeams =  
                teamResult.teams || [];  
        }  

        renderSocietyChats();  

    } catch (error) {  
        list.innerHTML = `  
            <p class="chat-message-placeholder">  
                ${escapeHTML(error.message)}  
            </p>  
        `;  
    }  
}  

function renderSocietyChats() {  
    const list = document.getElementById(  
        "societyConversationList"  
    );  

    if (!list) return;  

    list.innerHTML = "";  

    if (!societyChats.length) {  
        list.innerHTML = `  
            <div class="chat-empty-state">  
                <i data-lucide="users"></i>  
                <h3>No society chats</h3>  
                <p>  
                    Your approved society chats  
                    will appear here.  
                </p>  
            </div>  
        `;  

        if (window.lucide) lucide.createIcons();  
        return;  
    }  

    societyChats.forEach(membership => {  
        const society = membership.society;  

        if (!society) return;  

        const leadershipButton =  
            document.createElement("button");  

        leadershipButton.type = "button";  
        leadershipButton.className =  
            "society-conversation-item";  

        leadershipButton.innerHTML = `  
            <span class="society-conversation-name">  
                ${escapeHTML(society.name)}  
            </span>  

            <span class="society-conversation-role">  
                Leadership Chat  
            </span>  
        `;  

        leadershipButton.addEventListener("click", () => {  
            openSocietyConversation(society.id);  
        });  

        list.appendChild(leadershipButton);  

        (membership.availableTeams || [])  
            .filter(team => team.canAccessChat)  
            .forEach(team => {  
                const teamButton =  
                    document.createElement("button");  

                teamButton.type = "button";  
                teamButton.className =  
                    "society-conversation-item";  

                teamButton.innerHTML = `  
                    <span class="society-conversation-name">  
                        ${escapeHTML(team.name)}  
                    </span>  

                    <span class="society-conversation-role">  
                        ${escapeHTML(society.name)}  
                        · Team Chat  
                    </span>  
                `;  

                teamButton.addEventListener("click", () => {  
                    openTeamConversation(  
                        society.id,  
                        team.id,  
                        team.name  
                    );  
                });  

                list.appendChild(teamButton);  
            });  
    });  

    if (window.lucide) lucide.createIcons();  
}  

async function openSocietyConversation(societyId) {  
    const membership = societyChats.find(  
        item =>  
            Number(item.society?.id) === Number(societyId)  
    );  

    if (!membership?.society) return;  

    activeSocietyChat = membership.society;  
    activeTeamChat = null;  
    activeChatType = "society";  
    activeUserId = null;  

    openSocietyChatWindow(  
        activeSocietyChat.name,  
        "Society Leadership Chat",  
        "Message society members..."  
    );  

    await loadSocietyMessages();  
}  

async function openTeamConversation(  
    societyId,  
    teamId,  
    teamName  
) {  
    const membership = societyChats.find(  
        item =>  
            Number(item.society?.id) === Number(societyId)  
    );  

    if (!membership?.society) return;  

    activeSocietyChat = membership.society;  

    activeTeamChat = {  
        id: Number(teamId),  
        name: teamName  
    };  

    activeChatType = "team";  
    activeUserId = null;  

    openSocietyChatWindow(  
        teamName,  
        `${activeSocietyChat.name} • Team Chat`,  
        `Message ${teamName} team...`  
    );  

    await loadSocietyMessages();  
}  

function openSocietyChatWindow(  
    name,  
    status,  
    placeholder  
) {  
    document.getElementById("chatWelcome").style.display =  
        "none";  

    document.getElementById("activeChat").style.display =  
        "flex";  

    document.querySelector(".chat-layout")  
        ?.classList.add("chat-open");  

    const activeName =  
        document.getElementById("activeChatName");  

    const avatar =  
        document.getElementById("activeChatAvatar");  

    activeName.textContent = name;  
    activeName.style.cursor = "default";  
    activeName.onclick = null;  

    avatar.textContent =  
        name?.charAt(0).toUpperCase() || "S";  

    avatar.style.cursor = "default";  
    avatar.onclick = null;  

    document.getElementById(  
        "activeChatStatus"  
    ).textContent = status;  

    document.getElementById(  
        "chatMessageInput"  
    ).placeholder = placeholder;  
}  

async function loadSocietyMessages() {  
    const container =  
        document.getElementById("chatMessages");  

    if (!container || !activeSocietyChat) return;  

    container.innerHTML = `  
        <p class="chat-message-placeholder">  
            Loading messages...  
        </p>  
    `;  

    try {  
        const chatType =  
            activeChatType === "team"  
                ? "TEAM"  
                : "LEADERSHIP";  

        let url =  
            `/societies/${activeSocietyChat.id}/messages` +  
            `?chatType=${chatType}`;  

        if (chatType === "TEAM") {  
            if (!activeTeamChat) return;  

            url += `&teamId=${activeTeamChat.id}`;  
        }  

        const result = await apiRequest(url);  
        const messages = result.messages || [];  

        if (!messages.length) {  
            container.innerHTML = `  
                <p class="chat-message-placeholder">  
                    No messages yet.  
                    Start the conversation!  
                </p>  
            `;  
            return;  
        }  

        container.innerHTML = messages.map(message => {  
            const sent =  
                Number(message.senderId) ===  
                Number(currentUser?.id);  

            const messageDate =  
                new Date(message.createdAt);  

            const timestamp =  
                !isNaN(messageDate.getTime())  
                    ? messageDate.toLocaleTimeString(  
                        "en-IN",  
                        {  
                            hour: "2-digit",  
                            minute: "2-digit",  
                            hour12: true  
                        }  
                    )  
                    : "";  

            let messageContent = "";  

            if (message.messageType === "REEL") {  
                const post = message.sharedPost;  

                if (  
                    post?.mediaType === "VIDEO" &&  
                    post.image  
                ) {  
                    const videoUrl =  
                        getMediaUrl(post.image);  

                    messageContent = `  
                        <button  
                            type="button"  
                            class="shared-reel-card"  
                            data-shared-reel-id="${escapeHTML(post.id)}"  
                        >  
                            <video  
                                src="${escapeHTML(videoUrl)}"  
                                muted  
                                playsinline  
                                preload="metadata"  
                            ></video>  

                            <span class="shared-reel-label">  
                                ▶ Shared a Reel  
                            </span>  
                        </button>  
                    `;  
                } else {  
                    messageContent = `  
                        <div class="message-text">  
                            This Reel is unavailable.  
                        </div>  
                    `;  
                }  

            } else {  
                messageContent = `  
                    <div class="message-text">  
                        ${escapeHTML(message.content)}  
                    </div>  
                `;  
            }  

            return `  
                <div class="chat-message ${  
                    sent ? "sent" : "received"  
                }">  

                    <div class="chat-message-content">  

                        ${messageContent}  

                        <span class="chat-message-time">  
                            ${escapeHTML(timestamp)}  
                        </span>  

                        ${sent ? `  
                            <span  
                                class="chat-message-status"  
                                data-message-status="${escapeHTML(message.id)}"  
                            >  
                                ${message.readAt  
                                    ? "Read"  
                                    : message.deliveredAt  
                                        ? "Delivered"  
                                        : "Sent"}  
                            </span>  
                        ` : ""}  

                    </div>  

                    <div class="message-options">  

                        <button  
                            type="button"  
                            class="message-options-btn"  
                            aria-label="Message options"  
                            aria-expanded="false"  
                        >  
                            <i data-lucide="chevron-down"></i>  
                        </button>  

                        <div class="message-options-menu">  

                            <button  
                                type="button"  
                                class="delete-message-me"  
                                data-message-id="${escapeHTML(message.id)}"  
                            >  
                                Delete for me  
                            </button>  

                            ${sent ? `  
                                <button  
                                    type="button"  
                                    class="delete-message-everyone"  
                                    data-message-id="${escapeHTML(message.id)}"  
                                >  
                                    Delete for everyone  
                                </button>  
                            ` : ""}  

                        </div>  
                    </div>  
                </div>  
            `;  
        }).join("");  

        if (window.lucide) lucide.createIcons();  

        container.scrollTop = container.scrollHeight;  

    } catch (error) {  
        container.innerHTML = `  
            <p class="chat-message-placeholder">  
                ${escapeHTML(error.message)}  
            </p>  
        `;  
    }  
}  

// --------------------------------------------------  
// REGULAR CONVERSATIONS  
// --------------------------------------------------  

async function loadConversations() {  
    const list = document.getElementById(  
        "chatConversationList"  
    );  

    if (!list) return;  

    list.innerHTML = `  
        <p class="chat-message-placeholder">  
            Loading...  
        </p>  
    `;  

    try {  
        const result = await apiRequest(  
            "/chat/conversations"  
        );  

        conversations = result.data || [];  

        renderConversations(chatSearchQuery);

if (chatSearchQuery.length >= 2) {
    performUnifiedSearch(chatSearchQuery);
}  
        updateUnreadChatBadges();  

    } catch (error) {  
        list.innerHTML = `  
            <p class="chat-message-placeholder">  
                ${escapeHTML(error.message)}  
            </p>  
        `;  
    }  
}  

function updateUnreadChatBadges() {  
    const totalUnread = conversations.reduce(  
        (total, conversation) =>  
            total +  
            Number(conversation.unreadCount || 0),  
        0  
    );  

    [  
        "desktopUnreadChatBadge",  
        "mobileUnreadChatBadge"  
    ].forEach(id => {  
        const badge = document.getElementById(id);  

        if (!badge) return;  

        badge.textContent =  
            totalUnread > 99 ? "99+" : totalUnread;  

        badge.style.display =  
            totalUnread > 0 ? "inline-flex" : "none";  
    });  
}  

function renderConversations(query = "") {
    const list = document.getElementById("chatConversationList");

    if (!list) return;

    const normalizedQuery = query.trim().toLowerCase();

    const filteredConversations = conversations.filter(conversation => {
        const user = conversation.otherUser;

        return user?.name?.toLowerCase().includes(normalizedQuery);
    });

    if (!filteredConversations.length) {
        list.innerHTML = normalizedQuery
            ? `<p class="chat-message-placeholder">
                   No matching conversations.
               </p>`
            : `
                <div class="chat-empty-state">
                    <i data-lucide="messages-square"></i>
                    <h3>No conversations yet</h3>
                    <p>Start a new conversation.</p>
                </div>
            `;

        if (window.lucide) lucide.createIcons();

        return;
    }

    list.innerHTML = filteredConversations.map(conversation => {
        const user = conversation.otherUser;

        if (!user) return "";

        const preview =
            conversation.lastMessage?.content ||
            "Start a conversation";

        const profileImage = user.profile?.profileImage;

        const avatar = profileImage
            ? `
                <img
                    src="${escapeHTML(getMediaUrl(profileImage))}"
                    alt="${escapeHTML(user.name)}"
                    style="width:100%;height:100%;object-fit:cover;border-radius:50%;"
                    onerror="this.remove()"
                >
            `
            : escapeHTML(user.name?.charAt(0).toUpperCase() || "U");

        const unreadCount = Number(conversation.unreadCount || 0);

        return `
            <button
                type="button"
                class="chat-conversation ${
                    activeChatType === "regular" &&
                    String(activeUserId) === String(user.id)
                        ? "active"
                        : ""
                }"
                data-user-id="${escapeHTML(user.id)}"
            >

                <div class="chat-avatar">
                    ${avatar}
                </div>

                <div class="chat-conversation-info">
                    <h4>${escapeHTML(user.name)}</h4>
                    <p>${escapeHTML(preview)}</p>
                </div>

                ${unreadCount > 0 ? `
                    <span class="conversation-unread-badge">
                        ${unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                ` : ""}

            </button>
        `;
    }).join("");

    list.querySelectorAll("[data-user-id]").forEach(button => {
        button.addEventListener("click", () => {
            openConversation(button.dataset.userId);
        });
    });
}

// --------------------------------------------------
// UNIFIED CHAT + STUDENT SEARCH
// --------------------------------------------------

async function performUnifiedSearch(query) {
    const list = document.getElementById("chatConversationList");

    if (!list) return;

    chatSearchQuery = query.trim();

    const requestId = ++chatSearchRequestId;

    // Immediately filter existing conversations.
    renderConversations(chatSearchQuery);

    // Only search the server after 2 characters.
    if (chatSearchQuery.length < 2) return;

    try {
        const result = await apiRequest(
            `/profile/search?q=${encodeURIComponent(chatSearchQuery)}`
        );

        // Ignore outdated responses.
        if (requestId !== chatSearchRequestId) return;

        const users = result.users || [];

        const existingUserIds = new Set(
            conversations.map(conversation =>
                String(conversation.otherUser?.id)
            )
        );

        // Do not show existing conversations twice.
        const newStudents = users.filter(user =>
            !existingUserIds.has(String(user.id))
        );

        if (!newStudents.length) {
            if (!list.innerHTML.trim()) {
                list.innerHTML = `
                    <p class="chat-message-placeholder">
                        No matching students found.
                    </p>
                `;
            }

            return;
        }

        const heading = document.createElement("div");

        heading.className = "chat-search-section-heading";
        heading.textContent = "New students";

        const resultsContainer = document.createElement("div");

        resultsContainer.innerHTML = newStudents.map(user => {
            const profileImage = user.profile?.profileImage;

            const avatar = profileImage
                ? `
                    <img
                        src="${escapeHTML(getMediaUrl(profileImage))}"
                        alt=""
                        style="width:100%;height:100%;object-fit:cover;border-radius:50%;"
                    >
                `
                : escapeHTML(
                    user.name?.charAt(0).toUpperCase() || "U"
                );

            return `
                <button
                    type="button"
                    class="chat-conversation"
                    data-student-id="${escapeHTML(user.id)}"
                >

                    <div class="chat-avatar">
                        ${avatar}
                    </div>

                    <div class="chat-conversation-info">
                        <h4>${escapeHTML(user.name)}</h4>
                        <p>${escapeHTML(user.college || "Student")}</p>
                    </div>

                    <span class="chat-search-action">
                        Message
                    </span>

                </button>
            `;
        }).join("");

        list.appendChild(heading);
        list.appendChild(resultsContainer);

        resultsContainer.querySelectorAll("[data-student-id]")
            .forEach(button => {
                button.addEventListener("click", () => {
                    const user = newStudents.find(
                        item =>
                            String(item.id) === button.dataset.studentId
                    );

                    if (user) {
                        openConversation(user.id, user);
                    }
                });
            });

        if (window.lucide) lucide.createIcons();

    } catch (error) {
        if (requestId !== chatSearchRequestId) return;

        console.error("Unified chat search failed:", error);

        const errorElement = document.createElement("p");

        errorElement.className = "chat-message-placeholder";
        errorElement.textContent = error.message;

        list.appendChild(errorElement);
    }
}
    
async function openConversation(  
    userId,  
    userDetails = null  
) {  
    activeUserId = String(userId);  

    // Important: switch back to regular chat mode.  
    activeChatType = "regular";  

    activeSocietyChat = null;  
    activeTeamChat = null;  

    const conversation = conversations.find(  
        item =>  
            String(item.otherUser?.id) === activeUserId  
    );  

    const user =  
        userDetails || conversation?.otherUser;  

    if (!user) return;  

    document.getElementById("chatWelcome").style.display =  
        "none";  

    document.getElementById("activeChat").style.display =  
        "flex";  

    document.querySelector(".chat-layout")  
        ?.classList.add("chat-open");  

    const activeChatName =  
        document.getElementById("activeChatName");  

    const activeChatAvatar =  
        document.getElementById("activeChatAvatar");  

    activeChatName.textContent =  
        user.name || "Student";  

    activeChatName.style.cursor = "pointer";  
    activeChatAvatar.style.cursor = "pointer";  

    activeChatName.onclick = () => {  
        if (window.openPublicProfile) {  
            window.openPublicProfile(Number(user.id));  
        }  
    };  

    activeChatAvatar.onclick = () => {  
        if (window.openPublicProfile) {  
            window.openPublicProfile(Number(user.id));  
        }  
    };  

    const profileImage =  
        user.profile?.profileImage;  

    if (profileImage) {  
        activeChatAvatar.innerHTML = `  
            <img  
                src="${escapeHTML(getMediaUrl(profileImage))}"  
                alt="${escapeHTML(user.name)}"  
                style="  
                    width:100%;  
                    height:100%;  
                    object-fit:cover;  
                    border-radius:50%;  
                "  
                onerror="this.remove()"  
            >  
        `;  
    } else {  
        activeChatAvatar.textContent =  
            user.name?.charAt(0).toUpperCase() || "U";  
    }  

    document.getElementById(  
        "activeChatStatus"  
    ).textContent = "Student";  

    document.getElementById(  
        "chatMessageInput"  
    ).placeholder = "Type a message...";  

    renderConversations();  

    await loadMessages(userId);  
}  

// --------------------------------------------------  
// LOAD MESSAGES  
// --------------------------------------------------  

async function loadMessages(userId) {  
    const container =  
        document.getElementById("chatMessages");  

    if (!container) return;  

    container.innerHTML = `  
        <p class="chat-message-placeholder">  
            Loading messages...  
        </p>  
    `;  

    try {  
        const result = await apiRequest(  
            `/chat/messages/${encodeURIComponent(userId)}?page=1&limit=30`  
        );  

        const messages =  
            (result.data || []).reverse();  

        // Mark received messages as read.  
        if (socket?.connected) {  
            messages.forEach(message => {  
                if (  
                    Number(message.receiverId) ===  
                    Number(currentUser?.id)  
                ) {  
                    socket.emit("message_read", {  
                        messageId: message.id  
                    });  
                }  
            });  
        }  

        if (!messages.length) {  
            container.innerHTML = `  
                <p class="chat-message-placeholder">  
                    No messages yet.  
                    Send the first message!  
                </p>  
            `;  

            return;  
        }  

        container.innerHTML = messages.map(message => {  
            const sent =  
                Number(message.senderId) ===  
                Number(currentUser?.id);  

            const messageDate =  
                new Date(message.createdAt);  

            const timestamp =  
                !isNaN(messageDate.getTime())  
                    ? messageDate.toLocaleTimeString(  
                        "en-IN",  
                        {  
                            hour: "2-digit",  
                            minute: "2-digit",  
                            hour12: true  
                        }  
                    )  
                    : "";  

            let messageContent = "";  

            if (  
                message.messageType === "REEL" ||  
                message.messageType === "POST"  
            ) {  
                const post = message.sharedPost;  

                if (post?.image) {  
                    const mediaUrl =  
                        getMediaUrl(post.image);  

                    if (  
                        message.messageType === "REEL" &&  
                        post.mediaType === "VIDEO"  
                    ) {  
                        messageContent = `  
                            <button  
                                type="button"  
                                class="shared-reel-card"  
                                data-shared-post-id="${escapeHTML(post.id)}"  
                            >  
                                <video  
                                    src="${escapeHTML(mediaUrl)}"  
                                    muted  
                                    playsinline  
                                    preload="metadata"  
                                ></video>  

                                <span class="shared-reel-label">  
                                    ▶ Shared a Reel  
                                </span>  
                            </button>  
                        `;  

                    } else if (  
                        message.messageType === "POST" &&  
                        post.mediaType === "IMAGE"  
                    ) {  
                        messageContent = `  
                            <button  
                                type="button"  
                                class="shared-post-card"  
                                data-shared-post-id="${escapeHTML(post.id)}"  
                            >  
                                <img  
                                    src="${escapeHTML(mediaUrl)}"  
                                    alt="Shared post"  
                                >  

                                <span class="shared-reel-label">  
                                    ▧ Shared a Post  
                                </span>  

                                <span class="shared-reel-caption">  
                                    ${escapeHTML(  
                                        post.caption ||  
                                        "View this post"  
                                    )}  
                                </span>  
                            </button>  
                        `;  
                    }  
                }  

                if (!messageContent) {  
                    messageContent = `  
                        <div class="message-text">  
                            This post is unavailable.  
                        </div>  
                    `;  
                }  

            } else {  
                messageContent = `  
                    <div class="message-text">  
                        ${escapeHTML(message.content)}  
                    </div>  
                `;  
            }  

            return `  
                <div class="chat-message ${  
                    sent ? "sent" : "received"  
                }">  

                    <div class="chat-message-content">  

                        ${messageContent}  

                        <span class="chat-message-time">  
                            ${escapeHTML(timestamp)}  
                        </span>  

                        ${sent ? `  
                            <span  
                                class="chat-message-status"  
                                data-message-status="${escapeHTML(message.id)}"  
                            >  
                                ${message.readAt  
                                    ? "Read"  
                                    : message.deliveredAt  
                                        ? "Delivered"  
                                        : "Sent"}  
                            </span>  
                        ` : ""}  

                    </div>  

                    <div class="message-options">  

                        <button  
                            type="button"  
                            class="message-options-btn"  
                            aria-label="Message options"  
                            aria-expanded="false"  
                        >  
                            <i data-lucide="chevron-down"></i>  
                        </button>  

                        <div class="message-options-menu">  

                            <button  
                                type="button"  
                                class="delete-message-me"  
                                data-message-id="${escapeHTML(message.id)}"  
                            >  
                                Delete for me  
                            </button>  

                            ${sent ? `  
                                <button  
                                    type="button"  
                                    class="delete-message-everyone"  
                                    data-message-id="${escapeHTML(message.id)}"  
                                >  
                                    Delete for everyone  
                                </button>  
                            ` : ""}  

                        </div>  
                    </div>  
                </div>  
            `;  
        }).join("");  

        if (window.lucide) {  
            lucide.createIcons();  
        }  

        container.scrollTop =  
            container.scrollHeight;  

    } catch (error) {  
        container.innerHTML = `  
            <p class="chat-message-placeholder">  
                ${escapeHTML(error.message)}  
            </p>  
        `;  
    }  
}  

// --------------------------------------------------  
// SEND MESSAGE  
// --------------------------------------------------  

async function sendMessage(event) {
    event.preventDefault();

    if (
        activeChatType === "regular" &&
        !activeUserId
    ) return;

    if (
        activeChatType === "society" &&
        !activeSocietyChat
    ) return;

    if (
        activeChatType === "team" &&
        (!activeSocietyChat || !activeTeamChat)
    ) return;

    const input = document.getElementById("chatMessageInput");
    const button = document.getElementById("sendChatMessageBtn");

    if (!input || !button) return;

    const content = input.value.trim();

    if (!content) return;

    button.disabled = true;

    try {
        if (
            activeChatType === "society" ||
            activeChatType === "team"
        ) {
            const isTeamChat = activeChatType === "team";

            await apiRequest(
                `/societies/${activeSocietyChat.id}/messages`,
                {
                    method: "POST",
                    body: JSON.stringify({
                        content,
                        chatType: isTeamChat
                            ? "TEAM"
                            : "LEADERSHIP",
                        ...(isTeamChat
                            ? { teamId: activeTeamChat.id }
                            : {})
                    })
                }
            );

            input.value = "";

            await loadSocietyMessages();

        } else {
            const result = await apiRequest("/chat/send", {
                method: "POST",
                body: JSON.stringify({
                    receiverId: Number(activeUserId),
                    content
                })
            });

            input.value = "";

            // Refresh only the conversation list.
            // Do not reload the complete message history.
            await loadConversations();

            console.log("Message sent:", result.data);
        }

    } catch (error) {
        alert(error.message);

    } finally {
        button.disabled = false;
        input.focus();
    }
}

// --------------------------------------------------  
// NEW CHAT: STUDENT SEARCH  
// --------------------------------------------------  

function showStudentSearch() {  
    const list = document.getElementById(  
        "chatConversationList"  
    );  

    if (!list) return;  

    list.innerHTML = `  
        <button  
            type="button"  
            id="backFromStudentSearch"  
            class="back-from-student-search"  
        >  
            <i data-lucide="arrow-left"></i>  
            <span>Back to Chats</span>  
        </button>  

        <div class="new-chat-search">  

            <input  
                type="text"  
                id="newChatSearchInput"  
                placeholder="Search students by name..."  
                autocomplete="off"  
            >  

            <div id="newChatSearchResults"></div>  

        </div>  
    `;  

    document.getElementById(  
        "backFromStudentSearch"  
    )?.addEventListener("click", () => {  
        loadConversations();  
    });  

    if (window.lucide) {  
        lucide.createIcons();  
    }  

    const input = document.getElementById(  
        "newChatSearchInput"  
    );  

    input.focus();  

    let timer;  

    input.addEventListener("input", () => {  
        clearTimeout(timer);  

        const query = input.value.trim();  

        const results = document.getElementById(  
            "newChatSearchResults"  
        );  

        if (query.length < 2) {  
            results.innerHTML = `  
                <p>Type at least 2 characters.</p>  
            `;  

            return;  
        }  

        results.innerHTML = `  
            <p>Searching...</p>  
        `;  

        timer = setTimeout(() => {  
            searchStudents(query);  
        }, 350);  
    });  
}  

async function searchStudents(query) {  
    const results = document.getElementById(  
        "newChatSearchResults"  
    );  

    if (!results) return;  

    try {  
        const result = await apiRequest(  
            `/profile/search?q=${encodeURIComponent(query)}`  
        );  

        const users = result.users || [];  

        if (!users.length) {  
            results.innerHTML = `  
                <p>No students found.</p>  
            `;  

            return;  
        }  

        results.innerHTML = users.map(user => `  
            <button  
                type="button"  
                class="chat-conversation"  
                data-student-id="${escapeHTML(user.id)}"  
            >  

                <div class="chat-avatar">  
                    ${escapeHTML(  
                        user.name?.charAt(0).toUpperCase() || "U"  
                    )}  
                </div>  

                <div class="chat-conversation-info">  
                    <h4>${escapeHTML(user.name)}</h4>  
                    <p>${escapeHTML(user.college || "")}</p>  
                </div>  

            </button>  
        `).join("");  

        results.querySelectorAll(  
            "[data-student-id]"  
        ).forEach(button => {  
            button.addEventListener("click", () => {  
                const user = users.find(  
                    item =>  
                        String(item.id) ===  
                        button.dataset.studentId  
                );  

                if (user) {  
                    openConversation(user.id, user);  
                }  
            });  
        });  

    } catch (error) {  
        results.innerHTML = `  
            <p>${escapeHTML(error.message)}</p>  
        `;  
    }  
}  

// --------------------------------------------------  
// SHARE POSTS AND REELS  
// --------------------------------------------------  

async function openShareContent(  
    postId,  
    messageType = "REEL"  
) {  
    try {  
        if (!["REEL", "POST"].includes(messageType)) {  
            throw new Error("Invalid content type.");  
        }  

        await loadConversations();  

        const existingModal =  
            document.getElementById("contentShareModal");  

        existingModal?.remove();  

        const modal = document.createElement("div");  

        modal.id = "contentShareModal";  
        modal.className = "content-share-modal";  

        modal.innerHTML = `  
            <div class="content-share-dialog">  

                <div class="content-share-header">  
                    <h3>  
                        Share ${  
                            messageType === "REEL"  
                                ? "Reel"  
                                : "Post"  
                        }  
                    </h3>  

                    <button  
                        type="button"  
                        id="closeContentShare"  
                    >  
                        ×  
                    </button>  
                </div>  

                <input  
                    type="search"  
                    id="contentShareSearch"  
                    placeholder="Search students..."  
                    autocomplete="off"  
                >  

                <div id="contentShareContacts">  
                    <p>Loading contacts...</p>  
                </div>  

                <button  
                    type="button"  
                    id="sendSharedContent"  
                    disabled  
                >  
                    Send  
                </button>  

                <div class="content-share-extra">  

                    <button  
                        type="button"  
                        id="copySharedContentLink"  
                    >  
                        Copy Link  
                    </button>  

                    <button  
                        type="button"  
                        id="whatsappSharedContent"  
                    >  
                        WhatsApp  
                    </button>  

                </div>  
            </div>  
        `;  

        document.body.appendChild(modal);  

        const contactsContainer =  
            modal.querySelector("#contentShareContacts");  

        const selectedUsers = new Set();  

        let searchTimer;  

        function renderContacts(users) {  
            if (!users.length) {  
                contactsContainer.innerHTML = `  
                    <p>No students found.</p>  
                `;  

                return;  
            }  

            contactsContainer.innerHTML =  
                users.map(user => {  
                    const profileImage =  
                        user.profile?.profileImage;  

                    const avatar = profileImage  
                        ? `  
                            <img  
                                src="${escapeHTML(getMediaUrl(profileImage))}"  
                                alt=""  
                            >  
                        `  
                        : escapeHTML(  
                            user.name?.charAt(0).toUpperCase() || "U"  
                        );  

                    return `  
                        <label class="content-share-contact">  

                            <span class="content-share-avatar">  
                                ${avatar}  
                            </span>  

                            <span class="content-share-user">  
                                <strong>  
                                    ${escapeHTML(user.name)}  
                                </strong>  

                                <small>  
                                    ${escapeHTML(user.college || "")}  
                                </small>  
                            </span>  

                            <input  
                                type="checkbox"  
                                value="${escapeHTML(user.id)}"  
                                ${  
                                    selectedUsers.has(Number(user.id))  
                                        ? "checked"  
                                        : ""  
                                }  
                            >  

                        </label>  
                    `;  
                }).join("");  

            contactsContainer  
                .querySelectorAll(  
                    'input[type="checkbox"]'  
                )  
                .forEach(input => {  
                    input.addEventListener(  
                        "change",  
                        () => {  
                            const id = Number(input.value);  

                            if (input.checked) {  
                                selectedUsers.add(id);  
                            } else {  
                                selectedUsers.delete(id);  
                            }  

                            modal.querySelector(  
                                "#sendSharedContent"  
                            ).disabled =  
                                selectedUsers.size === 0;  
                        }  
                    );  
                });  
        }  

        const recentUsers = conversations  
            .map(conversation => conversation.otherUser)  
            .filter(Boolean);  

        renderContacts(recentUsers);  

        modal.querySelector("#contentShareSearch")  
            .addEventListener("input", event => {  
                clearTimeout(searchTimer);  

                const query =  
                    event.target.value.trim();  

                if (query.length < 2) {  
                    renderContacts(recentUsers);  
                    return;  
                }  

                contactsContainer.innerHTML = `  
                    <p>Searching...</p>  
                `;  

                searchTimer = setTimeout(async () => {  
                    try {  
                        const result = await apiRequest(  
                            `/profile/search?q=${encodeURIComponent(query)}`  
                        );  

                        renderContacts(result.users || []);  

                    } catch (error) {  
                        contactsContainer.innerHTML = `  
                            <p>  
                                ${escapeHTML(error.message)}  
                            </p>  
                        `;  
                    }  
                }, 350);  
            });  

        modal.querySelector("#closeContentShare")  
            .addEventListener("click", () => {  
                modal.remove();  
            });  

        modal.addEventListener("click", event => {  
            if (event.target === modal) {  
                modal.remove();  
            }  
        });  

        modal.querySelector("#sendSharedContent")  
            .addEventListener("click", async () => {  
                const sendButton =  
                    modal.querySelector("#sendSharedContent");  

                if (!selectedUsers.size) return;  

                sendButton.disabled = true;  
                sendButton.textContent = "Sending...";  

                try {  
                    for (const receiverId of selectedUsers) {  
                        await apiRequest("/chat/send", {  
                            method: "POST",  

                            body: JSON.stringify({  
                                receiverId,  
                                messageType,  
                                sharedPostId: Number(postId)  
                            })  
                        });  
                    }  

                    modal.remove();  

                    alert("Shared successfully!");  

                    await loadConversations();  

                } catch (error) {  
                    sendButton.disabled = false;  
                    sendButton.textContent = "Send";  

                    alert(  
                        error.message ||  
                        "Unable to share content."  
                    );  
                }  
            });  

        function getContentLink() {  
            return (  
                `${window.location.origin}/?post=` +  
                encodeURIComponent(postId)  
            );  
        }  

        modal.querySelector("#copySharedContentLink")  
            .addEventListener("click", async () => {  
                try {  
                    await navigator.clipboard.writeText(  
                        getContentLink()  
                    );  

                    alert("Link copied.");  

                } catch {  
                    alert("Unable to copy the link.");  
                }  
            });  

        modal.querySelector("#whatsappSharedContent")  
            .addEventListener("click", () => {  
                const text = encodeURIComponent(  
                    getContentLink()  
                );  

                window.open(  
                    `https://wa.me/?text=${text}`,  
                    "_blank"  
                );  
            });  

    } catch (error) {  
        console.error("Share content error:", error);  

        alert(  
            error.message ||  
            "Unable to open sharing."  
        );  
    }  
}  

function openShareReel(postId) {  
    return openShareContent(postId, "REEL");  
}  

function openSharePost(postId) {  
    return openShareContent(postId, "POST");  
}  

// --------------------------------------------------  
// INITIALIZE  
// --------------------------------------------------  

function initialize() {  
    currentUser = getCurrentUser();  

    if (!getToken() || !currentUser) {  
        console.warn(  
            "Please log in to use chats."  
        );  

        return;  
    }  

    connectSocket();  

    if (!initialized) {  
        document.getElementById("refreshChatsBtn")  
            ?.addEventListener(  
                "click",  
                loadConversations  
            );  

        // Category tabs  
        const categoryTabs =  
            document.querySelectorAll(  
                ".chat-category-tab"  
            );  

        const regularList =  
            document.getElementById(  
                "chatConversationList"  
            );  

        const societyList =  
            document.getElementById(  
                "societyConversationList"  
            );  

        categoryTabs.forEach(tab => {  
            tab.addEventListener("click", () => {  
                const category =  
                    tab.dataset.chatCategory;  

                categoryTabs.forEach(item => {  
                    item.classList.toggle(  
                        "active",  
                        item === tab  
                    );  
                });  

                if (regularList) {  
                    regularList.style.display =  
                        category === "regular"  
                            ? ""  
                            : "none";  
                }  

                if (societyList) {  
                    societyList.style.display =  
                        category === "society"  
                            ? ""  
                            : "none";  
                }  

                if (category === "regular") {  
                    activeChatType = "regular";  
                    loadConversations();  
                }  

                if (category === "society") {  
                    loadSocietyChats();  
                }  
            });  
        });  

        // Back to chats  
        document.getElementById("backToChatsBtn")  
            ?.addEventListener("click", () => {  
                activeUserId = null;  
                activeSocietyChat = null;  
                activeTeamChat = null;  
                activeChatType = "regular";  

                document.getElementById(  
                    "activeChat"  
                ).style.display = "none";  

                document.getElementById(  
                    "chatWelcome"  
                ).style.display = "flex";  

                document.querySelector(".chat-layout")  
                    ?.classList.remove("chat-open");  

                renderConversations();  
            });  

        // Message actions  
        document.getElementById("chatMessages")  
            ?.addEventListener(  
                "click",  
                async event => {  

                    // Open shared post/reel  
                    const sharedPost = event.target.closest(  
                        "[data-shared-post-id]"  
                    );  

                    if (sharedPost) {  
                        const postId = Number(  
                            sharedPost.dataset.sharedPostId  
                        );  

                        if (  
                            sharedPost.classList.contains(  
                                "shared-reel-card"  
                            )  
                        ) {  
                            if (window.openReels) {  
                                window.openReels(postId);  
                            } else {  
                                console.error(  
                                    "Reels feature is unavailable."  
                                );  
                            }  

                        } else if (  
                            sharedPost.classList.contains(  
                                "shared-post-card"  
                            )  
                        ) {  
                            if (window.openPostViewer) {  
                                window.openPostViewer(postId);  
                            } else {  
                                console.error(  
                                    "Post viewer is unavailable."  
                                );  
                            }  
                        }  

                        return;  
                    }  

                    // Toggle options menu  
                    const optionsButton =  
                        event.target.closest(  
                            ".message-options-btn"  
                        );  

                    if (optionsButton) {  
                        const menu =  
                            optionsButton.nextElementSibling;  

                        document.querySelectorAll(  
                            ".message-options-menu"  
                        ).forEach(item => {  
                            if (item !== menu) {  
                                item.classList.remove("show");  
                            }  
                        });  

                        const isOpen =  
                            menu.classList.toggle("show");  

                        optionsButton.setAttribute(  
                            "aria-expanded",  
                            String(isOpen)  
                        );  

                        return;  
                    }  

                    // Delete for me  
                    const deleteMeButton =  
                        event.target.closest(  
                            ".delete-message-me"  
                        );  

                    if (deleteMeButton) {  
                        const messageId =  
                            deleteMeButton.dataset.messageId;  

                        if (  
                            !confirm(  
                                "Delete this message for you?"  
                            )  
                        ) return;  

                        try {  
                            await apiRequest(  
                                `/chat/messages/${messageId}`,  
                                {  
                                    method: "DELETE"  
                                }  
                            );  

                            if (activeChatType === "regular") {  
                                await loadMessages(activeUserId);  
                            } else {  
                                await loadSocietyMessages();  
                            }  

                        } catch (error) {  
                            alert(  
                                error.message ||  
                                "Unable to delete message."  
                            );  
                        }  

                        return;  
                    }  

                    // Delete for everyone  
                    const deleteEveryoneButton =  
                        event.target.closest(  
                            ".delete-message-everyone"  
                        );  

                    if (deleteEveryoneButton) {  
                        const messageId =  
                            deleteEveryoneButton.dataset.messageId;  

                        if (  
                            !confirm(  
                                "Delete this message for everyone?"  
                            )  
                        ) return;  

                        try {  
                            await apiRequest(  
                                `/chat/messages/${messageId}/everyone`,  
                                {  
                                    method: "DELETE"  
                                }  
                            );  

                            await loadMessages(activeUserId);  

                        } catch (error) {  
                            alert(  
                                error.message ||  
                                "Unable to delete message."  
                            );  
                        }  
                    }  
                }  
            );  

        // Close menus on outside click  
        document.addEventListener("click", event => {  
            if (  
                !event.target.closest(".message-options")  
            ) {  
                document.querySelectorAll(  
                    ".message-options-menu"  
                ).forEach(menu => {  
                    menu.classList.remove("show");  
                });  
            }  
        });  

        // Unified conversation and student search

const chatSearchInput = document.getElementById("chatSearch");

let chatSearchTimer;

chatSearchInput?.addEventListener("input", event => {
    clearTimeout(chatSearchTimer);

    const query = event.target.value.trim();

    chatSearchTimer = setTimeout(() => {
        performUnifiedSearch(query);
    }, 300);
});

// Plus button focuses the existing search bar.

document.getElementById("newChatBtn")
    ?.addEventListener("click", () => {

        chatSearchInput?.focus();

        chatSearchInput?.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    });  

        // Send message form  
        document.getElementById("chatMessageForm")  
            ?.addEventListener(  
                "submit",  
                sendMessage  
            );  

        initialized = true;  
    }  

    loadConversations();  
}  

// --------------------------------------------------  
// PAGE CHANGE  
// --------------------------------------------------  

document.addEventListener(  
    "appPageChanged",  
    event => {  
        if (event.detail?.page === "chat") {  
            initialize();  
        }  
    }  
);  

// --------------------------------------------------  
// PUBLIC METHODS  
// --------------------------------------------------  

return {  
    initialize,  
    loadConversations,  
    openConversation,  
    openSocietyConversation,  
    openTeamConversation,  
    openShareReel,  
    openSharePost  
};

})();

window.Chat = Chat;
