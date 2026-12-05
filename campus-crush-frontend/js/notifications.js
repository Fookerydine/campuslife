const notificationsList = document.getElementById("notificationsList");
const markAllNotificationsReadBtn = document.getElementById("markAllNotificationsRead");

let notifications = [];

function getNotificationAvatar(actor) {
    const name = actor?.name || "Campus Life";
    const image = actor?.profile?.profileImage;

    if (image) {
        const imageUrl = new URL(
    image,
    API_BASE_URL.replace(/\/api\/?$/, "/")
).href;
        return `
            <img
                class="notification-avatar"
                src="${imageUrl}"
                alt="${name}"
                onerror="this.outerHTML='<span class=\\'notification-avatar notification-initial\\'>${name.charAt(0).toUpperCase()}</span>'"
            >
        `;
    }

    return `
        <span class="notification-avatar notification-initial">
            ${name.charAt(0).toUpperCase()}
        </span>
    `;
}
async function loadUnreadNotificationCount() {
    try {
        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(
            `${API_BASE_URL}/notifications/unread-count`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load unread count.");
        }

        const badge = document.getElementById("headerNotificationBadge");

        if (!badge) return;

        const count = Number(data.unreadCount) || 0;

        badge.textContent = count > 99 ? "99+" : count;
        badge.style.display = count > 0 ? "flex" : "none";

    } catch (error) {
        console.error("Unread notification count error:", error);
    }
}

async function loadNotifications() {
    try {
        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(`${API_BASE_URL}/notifications`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load notifications.");
        }

        notifications = data.notifications || [];
        console.log("Notifications received:", notifications);

        renderNotifications();
        renderHomeNotifications();
        loadUnreadNotificationCount();

    } catch (error) {
        console.error("Notifications error:", error);

        notificationsList.textContent = "Unable to load notifications.";
    }
}

function renderNotifications() {
    if (!notifications.length) {
        notificationsList.textContent = "You're all caught up!";
        return;
    }

    notificationsList.innerHTML = notifications.map(notification => `
        <div class="notification-item ${notification.isRead ? "read" : "unread"}"
             data-id="${notification.id}">

            <div class="notification-content">

    ${getNotificationAvatar(notification.actor)}

    <div class="notification-text">
        <strong>${notification.actor?.name || "Campus Life"}</strong>
        <span>${notification.message}</span>
    </div>

</div>

            <small>${new Date(notification.createdAt).toLocaleString()}</small>

        </div>
    `).join("");

    console.log("Rendered HTML:", notificationsList.innerHTML);
console.log("Notifications list element:", notificationsList);
console.log("Notifications page:", document.getElementById("notificationsPage"));
}

notificationsList.addEventListener("click", async (event) => {
    const item = event.target.closest(".notification-item");

    if (!item) return;

    const notificationId = item.dataset.id;
    const notification = notifications.find(
        n => String(n.id) === String(notificationId)
    );

    if (!notification || notification.isRead) return;

    try {
        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(
            `${API_BASE_URL}/notifications/${notificationId}/read`,
            {
                method: "PATCH",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Could not mark notification as read.");
        }

        notification.isRead = true;
        renderNotifications();

    } catch (error) {
        console.error(error);
    }
});

markAllNotificationsReadBtn.addEventListener("click", markAllNotificationsRead);

async function markAllNotificationsRead() {
    try {
        const token = sessionStorage.getItem("campusToken");

        const response = await fetch(`${API_BASE_URL}/notifications/read-all`, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to update notifications.");
        }

        await loadNotifications();
        await loadUnreadNotificationCount();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

document.addEventListener("appPageChanged", (event) => {
    if (event.detail.page === "notifications") {
        loadNotifications();
    }
});

function renderHomeNotifications() {
    const homeList = document.getElementById("homeNotificationsList");

    if (!homeList) return;

    if (!notifications.length) {
        homeList.innerHTML = "<p>No recent notifications.</p>";
        return;
    }

    homeList.innerHTML = notifications.slice(0, 3).map(notification => `
    <div class="home-notification-item ${notification.isRead ? "read" : "unread"}">

        ${getNotificationAvatar(notification.actor)}

        <div class="notification-text">
            <strong>${notification.actor?.name || "Campus Life"}</strong>
            <span>${notification.message}</span>
        </div>

    </div>
`).join("");
}

loadNotifications();
