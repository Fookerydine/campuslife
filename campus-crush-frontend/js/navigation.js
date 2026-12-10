document.addEventListener("DOMContentLoaded", () => {

// All main application pages
const appPages = {
    home: "pageContent",
    notifications: "notificationsPage",
    matching: "matchingPage",
    explore: "explorePage",
    saved: "savedPage",
    profile: "profilePage",
    publicProfile: "publicProfilePage",
    campus: "campusPage",
    chat: "chatPage",
    postViewer: "postViewerPage",
    reels: "reelsPage"
};

const PAGE_STORAGE_KEY = "campusLastPage";

// Central page navigation function
window.showAppPage = function (pageName) {

        const homeHeader = document.getElementById("homeTopHeader");

    if (homeHeader) {
        homeHeader.style.display = pageName === "home" ? "flex" : "none";
    }

    const targetPageId = appPages[pageName];

    console.log("Navigation requested:", pageName);
console.log("Target page ID:", targetPageId);

    if (!targetPageId) {
        console.error("Unknown page:", pageName);
        return;
    }

    // Remember the last main page.
    // Public profiles are excluded because their user ID
    // is not preserved after a browser refresh.
    if (
    pageName !== "publicProfile" &&
    pageName !== "postViewer" &&
    pageName !== "reels"
) {
        sessionStorage.setItem(PAGE_STORAGE_KEY, pageName);
    }

    // Hide every application page
    Object.values(appPages).forEach(id => {
        const page = document.getElementById(id);

        if (page) {
            page.style.display = "none";
        }
    });

    // Display requested page
const targetPage = document.getElementById(targetPageId);

if (targetPage) {
    targetPage.hidden = false;
    targetPage.style.display = "block";
}

// Identify whether the Home page is active
document.body.classList.toggle(
    "home-page-active",
    pageName === "home"
);

// Remember the current page after navigation.
// Public profiles are excluded because their user ID is also required.
if (
    pageName !== "publicProfile" &&
    pageName !== "postViewer" &&
    pageName !== "reels"
) {
    localStorage.setItem("campusCrushCurrentPage", pageName);
}

    // Update desktop and mobile navigation
    document.querySelectorAll(".nav-link, .mobile-nav-link")
        .forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.page === pageName
            );
        });

    // Notify other scripts
    document.dispatchEvent(
        new CustomEvent("appPageChanged", {
            detail: { page: pageName }
        })
    );

    if (window.lucide) {
        lucide.createIcons();
    }

    console.log("Current page:", pageName);
};

// Handle navigation clicks
document.querySelectorAll(".nav-link, .mobile-nav-link")
    .forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            const pageName = link.dataset.page;

            if (pageName) {
                window.showAppPage(pageName);
            }
        });
    });

// RESTORE LAST VISITED PAGE AFTER REFRESH
const savedPage = localStorage.getItem("campusCrushCurrentPage");

if (savedPage && appPages[savedPage] && savedPage !== "publicProfile") {
    window.showAppPage(savedPage);
} else {
    window.showAppPage("home");
}

});
