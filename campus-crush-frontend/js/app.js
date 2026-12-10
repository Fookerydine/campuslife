document.addEventListener("DOMContentLoaded", () => {
    console.log("Campus Life frontend loaded successfully.");

        // Universal Create menu
    const universalCreateBtn = document.getElementById("universalCreateBtn");
    const mobileCreateBtn = document.getElementById("mobileCreatePostBtn");
    const chooser = document.getElementById("createChooserModal");
    const closeChooserBtn = document.getElementById("closeCreateChooser");
    const choosePostBtn = document.getElementById("chooseCreatePost");
    const chooseStoryBtn = document.getElementById("chooseCreateStory");

    function openCreateChooser() {
        if (!chooser) return;

        chooser.hidden = false;
        document.body.style.overflow = "hidden";
    }

    function closeCreateChooser() {
        if (!chooser) return;

        chooser.hidden = true;
        document.body.style.overflow = "";
    }

    universalCreateBtn?.addEventListener("click", openCreateChooser);
    mobileCreateBtn?.addEventListener("click", openCreateChooser);

    closeChooserBtn?.addEventListener("click", closeCreateChooser);

    chooser?.addEventListener("click", (event) => {
        if (event.target === chooser) {
            closeCreateChooser();
        }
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
