document.addEventListener("DOMContentLoaded", () => {

const reelsPage = document.getElementById("reelsPage");
const reelsFeed = document.getElementById("reelsFeed");
const backButton = document.getElementById("reelsBackBtn");

if (!reelsPage || !reelsFeed || !backButton) {
    console.error("Reels HTML elements are missing.");
    return;
}

let previousPage = "home";
let videoObserver = null;
let activeReelCommentPostId = null;

const reelCommentsOverlay = document.getElementById("reelCommentsOverlay");
const reelCommentsList = document.getElementById("reelCommentsList");
const reelCommentForm = document.getElementById("reelCommentForm");
const reelCommentInput = document.getElementById("reelCommentInput");
const closeReelCommentsButton = document.getElementById("closeReelComments");

function getReelCommentsToken() {
    return sessionStorage.getItem("campusToken");
}

function renderReelComments(comments) {
    reelCommentsList.innerHTML = "";

    if (!comments || comments.length === 0) {
        reelCommentsList.textContent =
            "No comments yet. Be the first to comment.";
        return;
    }

    comments.forEach(comment => {
        const item = document.createElement("div");
        item.className = "reel-comment-item";

        const avatar = document.createElement("img");
        avatar.className = "reel-comment-avatar";
        avatar.src = getAvatarUrl(comment);
        avatar.alt = "";
        avatar.onerror = () => {
            avatar.src = window.campusAvatarDataUrl
                ? window.campusAvatarDataUrl(comment.user?.name || "Student")
                : "";
        };

        const details = document.createElement("div");
        details.className = "reel-comment-details";

        const author = document.createElement("button");
        author.type = "button";
        author.className = "reel-comment-author";
        author.textContent = comment.user?.name || "Student";

        author.addEventListener("click", () => {
            if (window.openPublicProfile && comment.user?.id) {
                reelCommentsOverlay.hidden = true;
                window.openPublicProfile(comment.user.id);
            }
        });

        const content = document.createElement("p");
        content.className = "reel-comment-text";
        content.textContent = comment.content || "";

        details.append(author, content);
        item.append(avatar, details);

        reelCommentsList.appendChild(item);
    });
}

async function loadReelComments(postId) {
    reelCommentsList.textContent = "Loading comments...";

    const token = getReelCommentsToken();

    if (!token) {
        reelCommentsList.textContent = "Please log in to view comments.";
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/interactions/posts/${postId}/comments`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load comments.");
        }

        renderReelComments(data.comments || []);
    } catch (error) {
        console.error("Reel comments error:", error);
        reelCommentsList.textContent =
            error.message || "Unable to load comments.";
    }
}

window.openReelComments = function(postId) {
    activeReelCommentPostId = postId;
    reelCommentsOverlay.hidden = false;
    loadReelComments(postId);
};

closeReelCommentsButton.addEventListener("click", () => {
    reelCommentsOverlay.hidden = true;
    activeReelCommentPostId = null;
});

reelCommentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const content = reelCommentInput.value.trim();

    if (!content || !activeReelCommentPostId) {
        return;
    }

    const token = getReelCommentsToken();

    if (!token) {
        reelCommentsList.textContent = "Please log in to comment.";
        return;
    }

    const submitButton = document.getElementById("submitReelComment");
    submitButton.disabled = true;

    try {
        const response = await fetch(
            `${API_BASE_URL}/interactions/posts/${activeReelCommentPostId}/comments`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ content })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to add comment.");
        }

        reelCommentInput.value = "";
        await loadReelComments(activeReelCommentPostId);

    } catch (error) {
        console.error("Submit reel comment error:", error);
        alert(error.message || "Unable to add comment.");
    } finally {
        submitButton.disabled = false;
    }
});


function getMediaUrl(path) {
    if (!path) return "";
    return path.startsWith("http")
        ? path
        : `https://campuslife-g35b.onrender.com${path}`;
}

function getAvatarUrl(post) {
    const name = post.user?.name || "Student";
    const path = post.user?.profile?.profileImage;

    if (path) return getMediaUrl(path);

    return window.campusAvatarDataUrl
        ? window.campusAvatarDataUrl(name)
        : "";
}

function getCurrentPage() {
    const pages = {
        home: "pageContent",
        matching: "matchingPage",
        explore: "explorePage",
        saved: "savedPage",
        profile: "profilePage",
        publicProfile: "publicProfilePage",
        campus: "campusPage",
        chat: "chatPage"
    };

    for (const [name, id] of Object.entries(pages)) {
        const page = document.getElementById(id);

        if (page && getComputedStyle(page).display !== "none") {
            return name;
        }
    }

    return "home";
}

function stopAllVideos() {
    reelsFeed.querySelectorAll("video").forEach(video => {
        video.pause();
    });
}

function createReel(post) {
    const reel = document.createElement("article");
    reel.className = "reel-item";

    const video = document.createElement("video");
    video.className = "reel-video";
    video.src = getMediaUrl(post.image);
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";

    const overlay = document.createElement("div");
    overlay.className = "reel-overlay";

    const author = document.createElement("div");
    author.className = "reel-author";

    const avatar = document.createElement("img");
    avatar.src = getAvatarUrl(post);
    avatar.alt = "";

    const authorName = document.createElement("strong");
    authorName.textContent = post.user?.name || "Student";

    author.append(avatar, authorName);

    author.addEventListener("click", () => {
        if (window.openPublicProfile) {
            stopAllVideos();
            reelsPage.style.display = "none";
            reelsPage.hidden = true;
            window.openPublicProfile(post.userId);
        }
    });

    const caption = document.createElement("div");
    caption.className = "reel-caption";
    caption.textContent = post.caption || "";

    const actions = document.createElement("div");
    actions.className = "reel-actions";

    const likeButton = document.createElement("button");
    likeButton.type = "button";

    let isLiked = Boolean(post.isLiked);

    function updateLikeButton() {
        likeButton.innerHTML = `
            <i data-lucide="heart"></i>
            <span>${post.likeCount || 0}</span>
        `;

        likeButton.classList.toggle("liked", isLiked);

        if (isLiked) {
            likeButton.style.color = "#ff3040";
        } else {
            likeButton.style.color = "#fff";
        }

        if (window.lucide) lucide.createIcons();
    }

    updateLikeButton();

    likeButton.addEventListener("click", async () => {
        const token = sessionStorage.getItem("campusToken");

        if (!token) {
            alert("Please log in to like videos.");
            return;
        }

        likeButton.disabled = true;

        try {
            const response = await fetch(
                `${API_BASE_URL}/interactions/posts/${post.id}/like`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to like video.");
            }

            isLiked = data.liked;
            post.isLiked = isLiked;
            post.likeCount = data.likeCount;

            updateLikeButton();

        } catch (error) {
            console.error("Reels like error:", error);
            alert(error.message);
        } finally {
            likeButton.disabled = false;
        }
    });

    const commentButton = document.createElement("button");
    commentButton.type = "button";
    commentButton.innerHTML = `
        <i data-lucide="message-circle"></i>
        <span>${post.commentCount || 0}</span>
    `;

commentButton.addEventListener("click", () => {
    if (window.openReelComments) {
        window.openReelComments(post.id);
    } else {
        console.error("Reel comments are not available.");
    }
});
    const shareButton = document.createElement("button");
shareButton.type = "button";
shareButton.innerHTML = `
    <i data-lucide="send"></i>
    <span class="share-count">${Number(post.shareCount || 0)}</span>
`;

shareButton.addEventListener("click", () => {
    if (window.Chat && typeof window.Chat.openShareReel === "function") {
        window.Chat.openShareReel(post.id);
    } else {
        alert("Reel sharing is not available yet.");
    }
});

actions.append(likeButton, commentButton, shareButton);

    reel.append(
        video,
        overlay,
        author,
        caption,
        actions
    );

    return reel;
}

function setupVideoAutoplay() {
    if (videoObserver) {
        videoObserver.disconnect();
    }

    videoObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const video = entry.target;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, {
        root: reelsFeed,
        threshold: [0, 0.7, 1]
    });

    reelsFeed.querySelectorAll("video").forEach(video => {
        videoObserver.observe(video);
    });
}

window.openReels = function (postId) {
    const allPosts = window.campusPosts || [];

    const videoPosts = allPosts.filter(post =>
        post.mediaType === "VIDEO" && post.image
    );

    const selectedPost = videoPosts.find(
        post => String(post.id) === String(postId)
    );

    if (!selectedPost) {
        console.error("Selected video not found:", postId);
        return;
    }

    previousPage = getCurrentPage();

    const orderedVideos = [
        selectedPost,
        ...videoPosts.filter(
            post => String(post.id) !== String(selectedPost.id)
        )
    ];

    reelsFeed.innerHTML = "";

    orderedVideos.forEach(post => {
        reelsFeed.appendChild(createReel(post));
    });

    reelsPage.hidden = false;

    if (typeof window.showAppPage === "function") {
        window.showAppPage("reels");
    } else {
        reelsPage.style.display = "block";
    }

    reelsFeed.scrollTop = 0;

    if (window.lucide) lucide.createIcons();

    setupVideoAutoplay();

    console.log("Reels opened:", postId);
};

backButton.addEventListener("click", () => {
    stopAllVideos();

    if (videoObserver) {
        videoObserver.disconnect();
    }

    reelsPage.style.display = "none";
    reelsPage.hidden = true;
    reelsFeed.innerHTML = "";

    if (typeof window.showAppPage === "function") {
        window.showAppPage(previousPage);
    }
});

document.addEventListener("appPageChanged", event => {
    if (event.detail?.page !== "reels") {
        stopAllVideos();
    }
});

});
