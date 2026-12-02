document.addEventListener("DOMContentLoaded", () => {
    const viewerPage = document.getElementById("postViewerPage");
    const viewerFeed = document.getElementById("postViewerFeed");
    const backButton = document.getElementById("postViewerBackBtn");

    const commentsOverlay = document.getElementById("postCommentsOverlay");
    const commentsList = document.getElementById("postCommentsList");
    const commentForm = document.getElementById("postCommentForm");
    const commentInput = document.getElementById("postCommentInput");
    const closeCommentsButton = document.getElementById("closePostComments");

    let previousPage = "home";
    let activeCommentPostId = null;
    let activeCommentPost = null;

    const mainPageIds = [
        "pageContent",
        "matchingPage",
        "explorePage",
        "savedPage",
        "profilePage",
        "publicProfilePage",
        "campusPage",
        "chatPage",
        "reelsPage"
    ];

    if (!viewerPage || !viewerFeed || !backButton) {
        console.error("Post viewer HTML elements are missing.");
        return;
    }

    if (
        !commentsOverlay ||
        !commentsList ||
        !commentForm ||
        !commentInput ||
        !closeCommentsButton
    ) {
        console.error("Post comments HTML elements are missing.");
        return;
    }

    function getToken() {
        return sessionStorage.getItem("campusToken");
    }

    function closeComments() {
        commentsOverlay.hidden = true;
        activeCommentPostId = null;
        activeCommentPost = null;
        commentInput.value = "";
    }

    function renderComments(comments) {
    commentsList.innerHTML = "";

    if (!comments || comments.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent =
            "No comments yet. Be the first to comment.";
        commentsList.appendChild(emptyMessage);
        return;
    }

    comments.forEach(comment => {
        const commentItem = document.createElement("div");
        commentItem.className = "post-comment-item";

        const authorName = comment.user?.name || "Student";
        const profileImage = comment.user?.profile?.profileImage;

        const avatar = document.createElement("img");
        avatar.className = "post-comment-avatar";

        avatar.src = profileImage
            ? (
                profileImage.startsWith("http")
                    ? profileImage
                    : `https://campuslife-g35b.onrender.com${profileImage}`
            )
            : window.campusAvatarDataUrl(authorName);

        avatar.alt = "";
        avatar.onerror = () => {
            avatar.src = window.campusAvatarDataUrl(authorName);
        };

        const details = document.createElement("div");
        details.className = "post-comment-details";

        const author = document.createElement("button");
        author.type = "button";
        author.className = "post-comment-author";
        author.textContent = authorName;

        author.addEventListener("click", () => {
            if (window.openPublicProfile && comment.user?.id) {
                closeComments();
                viewerPage.style.display = "none";
                window.openPublicProfile(comment.user.id);
            }
        });

        const content = document.createElement("p");
        content.className = "post-comment-text";
        content.textContent = comment.content || "";

        details.append(author, content);
        commentItem.append(avatar, details);

        commentsList.appendChild(commentItem);
    });
}

    async function loadComments(postId) {
        commentsList.innerHTML = "<p>Loading comments...</p>";

        const token = getToken();

        if (!token) {
            commentsList.innerHTML = "<p>Please log in to view comments.</p>";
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

            renderComments(data.comments || []);

            if (activeCommentPost) {
                activeCommentPost.commentCount = (data.comments || []).length;
                updateCommentCount(postId, activeCommentPost.commentCount);
            }

        } catch (error) {
            console.error("Load comments error:", error);
            commentsList.innerHTML = "";

            const errorMessage = document.createElement("p");
            errorMessage.textContent = error.message || "Unable to load comments.";
            commentsList.appendChild(errorMessage);
        }
    }

    function updateCommentCount(postId, count) {
        const postElements = viewerFeed.querySelectorAll(
            `.post-viewer-item[data-post-id="${postId}"]`
        );

        postElements.forEach(postElement => {
            const countElement = postElement.querySelector(
                ".post-viewer-comment span"
            );

            if (countElement) {
                countElement.textContent = count;
            }
        });
    }

    async function openComments(post) {
        if (!getToken()) {
            alert("Please log in to view and add comments.");
            return;
        }

        activeCommentPostId = post.id;
        activeCommentPost = post;

        commentsOverlay.hidden = false;

        await loadComments(post.id);
    }

    commentForm.addEventListener("submit", async event => {
        event.preventDefault();

        const content = commentInput.value.trim();

        if (!content || !activeCommentPostId) {
            return;
        }

        const token = getToken();

        if (!token) {
            alert("Please log in to comment.");
            return;
        }

        const submitButton = document.getElementById("submitPostComment");

        if (submitButton) {
            submitButton.disabled = true;
        }

        try {
            const response = await fetch(
                `${API_BASE_URL}/interactions/posts/${activeCommentPostId}/comments`,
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

            commentInput.value = "";

            await loadComments(activeCommentPostId);

        } catch (error) {
            console.error("Add comment error:", error);
            alert(error.message || "Unable to add comment.");
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    });

    closeCommentsButton.addEventListener("click", closeComments);

    commentsOverlay.addEventListener("click", event => {
        if (event.target === commentsOverlay) {
            closeComments();
        }
    });

    window.openPostViewer = function (postId) {
        
        const posts = window.campusPosts || [];

// Find the selected post.
const requestedPost = posts.find(
    post => String(post.id) === String(postId)
);

if (!requestedPost) {
    console.error("Post not found:", postId);
    return;
}

// If it is a video, open Reels instead.
if (requestedPost.mediaType === "VIDEO") {
    if (window.openReels) {
        window.openReels(requestedPost.id);
    } else {
        console.error("Reels feature is unavailable.");
    }
    return;
}

// Only IMAGE posts are allowed in Post Viewer.
const imagePosts = posts.filter(
    post => post.mediaType === "IMAGE"
);

const selectedPost = imagePosts.find(
    post => String(post.id) === String(postId)
);

if (!selectedPost) {
    console.error("Image post not found:", postId);
    return;
}

viewerFeed.innerHTML = "";

// Selected image appears first; remaining images follow.
const orderedPosts = [
    selectedPost,
    ...imagePosts.filter(
        post => String(post.id) !== String(selectedPost.id)
    )
];

        const visiblePage = mainPageIds
            .map(id => document.getElementById(id))
            .find(page => page && getComputedStyle(page).display !== "none");

        if (visiblePage) {
            if (visiblePage.id === "pageContent") {
                previousPage = "home";
            } else if (visiblePage.id === "publicProfilePage") {
                previousPage = "publicProfile";
            } else if (visiblePage.id === "reelsPage") {
                previousPage = "reels";
            } else {
                previousPage = visiblePage.id.replace("Page", "").toLowerCase();
            }
        }

        console.log("Opening post:", postId);
console.log("Detected previous page:", previousPage);
console.log(
    "Visible pages:",
    mainPageIds.filter(id => {
        const page = document.getElementById(id);
        return page && getComputedStyle(page).display !== "none";
    })
);

        if (typeof window.showAppPage === "function") {
            window.showAppPage("postViewer");
            setTimeout(() => {
    console.log("Page after opening viewer:", {
        viewer: document.getElementById("postViewerPage").style.display,
        explore: document.getElementById("explorePage").style.display,
        home: document.getElementById("pageContent").style.display
    });
}, 100);
        } else {
            mainPageIds.forEach(id => {
                const page = document.getElementById(id);
                if (page) {
                    page.style.display = "none";
                }
            });

            viewerPage.hidden = false;
            viewerPage.style.display = "block";
        }

        orderedPosts.forEach(post => {
            const postElement = document.createElement("div");
            postElement.className = "post-viewer-item";
            postElement.dataset.postId = post.id;

            const authorName = post.user?.name || "Student";
            const avatarPath = post.user?.profile?.profileImage;

            const avatar = avatarPath
                ? (avatarPath.startsWith("http")
                    ? avatarPath
                    : `https://campuslife-g35b.onrender.com${avatarPath}`)
                : window.campusAvatarDataUrl(authorName);

            const mediaPath = post.image || "";
            const mediaUrl = mediaPath.startsWith("http")
                ? mediaPath
                : `https://campuslife-g35b.onrender.com${mediaPath}`;

            postElement.innerHTML = `
                <div class="post-viewer-author">
                    <img class="post-viewer-avatar" src="${avatar}" alt="">
                    <div class="post-viewer-author-info">
                        <h4 class="post-viewer-author-name">${authorName}</h4>
                    </div>
                </div>

                <div class="post-viewer-media">
    <img src="${mediaUrl}" alt="Post image">
</div>

                <div class="post-viewer-actions">
    <button class="post-viewer-action-btn post-viewer-like">
        <i data-lucide="heart"></i>
        <span>${post.likeCount || 0}</span>
    </button>

    <button class="post-viewer-action-btn post-viewer-comment">
        <i data-lucide="message-circle"></i>
        <span>${post.commentCount || 0}</span>
    </button>

    <button class="post-viewer-action-btn post-viewer-share">
        <i data-lucide="send"></i>
        <span>${post.shareCount || 0}</span>
    </button>
</div>

                <div class="post-viewer-caption">
                    <strong>${authorName}</strong>
                    ${post.caption || ""}
                </div>
            `;

            const authorNameElement = postElement.querySelector(
                ".post-viewer-author-name"
            );

            authorNameElement.style.cursor = "pointer";

            authorNameElement.addEventListener("click", () => {
                if (window.openPublicProfile) {
                    viewerPage.style.display = "none";
                    window.openPublicProfile(post.userId);
                }
            });

            const authorAvatar = postElement.querySelector(
                ".post-viewer-avatar"
            );

            authorAvatar.style.cursor = "pointer";

            authorAvatar.addEventListener("click", () => {
                if (window.openPublicProfile) {
                    viewerPage.style.display = "none";
                    window.openPublicProfile(post.userId);
                }
            });

            // LIKE POST
            const likeButton = postElement.querySelector(".post-viewer-like");
            const likeCountElement = likeButton.querySelector("span");

            let isLiked = Boolean(post.isLiked);

            const updateLikeUI = () => {
                likeCountElement.textContent = post.likeCount || 0;
                likeButton.classList.toggle("liked", isLiked);
            };

            updateLikeUI();

            likeButton.addEventListener("click", async () => {
                if (!getToken()) {
                    alert("Please log in to like posts.");
                    return;
                }

                likeButton.disabled = true;

                try {
                    const response = await fetch(
                        `${API_BASE_URL}/interactions/posts/${post.id}/like`,
                        {
                            method: "POST",
                            headers: {
                                Authorization: `Bearer ${getToken()}`
                            }
                        }
                    );

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(data.message || "Unable to like post.");
                    }

                    isLiked = data.liked;
                    post.isLiked = isLiked;
                    post.likeCount = data.likeCount;

                    updateLikeUI();

                } catch (error) {
                    console.error("Viewer like error:", error);
                    alert(error.message);
                } finally {
                    likeButton.disabled = false;
                }
            });

            // OPEN COMMENTS
            const commentButton = postElement.querySelector(
                ".post-viewer-comment"
            );

            commentButton.addEventListener("click", () => {
                openComments(post);
            });

            // SHARE POST
const shareButton = postElement.querySelector(
    ".post-viewer-share"
);

shareButton.addEventListener("click", () => {
    if (window.Chat && typeof window.Chat.openSharePost === "function") {
        window.Chat.openSharePost(post.id);
    } else {
        alert("Post sharing is not available yet.");
    }
});

            viewerFeed.appendChild(postElement);
        });

        if (window.lucide) {
            window.lucide.createIcons();
        }

        console.log("Post viewer opened:", postId);
    };

    backButton.addEventListener("click", () => {
        closeComments();

        viewerPage.style.display = "none";
        viewerPage.hidden = true;
        viewerFeed.innerHTML = "";

        if (previousPage === "publicProfile") {
            document.getElementById("publicProfilePage").style.display = "block";
        } else if (typeof window.showAppPage === "function") {
            window.showAppPage(previousPage);
        }

        document.body.style.overflow = "";
    });
});
