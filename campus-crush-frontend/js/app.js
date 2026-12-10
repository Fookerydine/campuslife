document.addEventListener("DOMContentLoaded", () => {
    console.log("Campus Life frontend loaded successfully.");

    const universalCreateBtn = document.getElementById("universalCreateBtn");
    const mobileCreateBtn = document.getElementById("mobileCreatePostBtn");
    const chooser = document.getElementById("createChooserModal");
    const closeChooserBtn = document.getElementById("closeCreateChooser");
    const choosePostBtn = document.getElementById("chooseCreatePost");
    const chooseStoryBtn = document.getElementById("chooseCreateStory");

    console.log("Create elements:", {
        universalCreateBtn,
        mobileCreateBtn,
        chooser,
        closeChooserBtn,
        choosePostBtn,
        chooseStoryBtn
    });

    function openCreateChooser() {
        console.log("Create button clicked");

        if (!chooser) {
            console.error("Create chooser modal not found.");
            return;
        }

        chooser.hidden = false;
        chooser.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeCreateChooser() {
        if (!chooser) return;

        chooser.hidden = true;
        chooser.style.display = "none";
        document.body.style.overflow = "";
    }

    universalCreateBtn?.addEventListener("click", openCreateChooser);
    mobileCreateBtn?.addEventListener("click", openCreateChooser);

    closeChooserBtn?.addEventListener("click", closeCreateChooser);

    chooser?.addEventListener("click", (event) => {
        if (event.target === chooser) closeCreateChooser();
    });

    choosePostBtn?.addEventListener("click", () => {
        closeCreateChooser();
        document.getElementById("createPostBtn")?.click();
    });

    chooseStoryBtn?.addEventListener("click", () => {
        closeCreateChooser();
        document.getElementById("createStoryBtn")?.click();
    });
});
