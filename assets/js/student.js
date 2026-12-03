
document.addEventListener("DOMContentLoaded", function () {

    // Mobile sidebar
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const overlay = document.getElementById("sidebarOverlay");

    function closeSidebar() {
        sidebar.classList.remove("sidebar-open");
        overlay.classList.remove("active");
    }

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("sidebar-open");
        overlay.classList.toggle("active");
    });

    overlay.addEventListener("click", closeSidebar);

    // Sidebar navigation
    const sideLinks = document.querySelectorAll(".side-link");

    sideLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            sideLinks.forEach(item =>
                item.classList.remove("active")
            );

            link.classList.add("active");
            closeSidebar();

        });

    });

    // Tutor search
    const searchInput = document.getElementById("dashboardSearch");
    const tutorCards = document.querySelectorAll(".tutor-item");

    searchInput.addEventListener("input", function () {

        const query = searchInput.value.toLowerCase();

        tutorCards.forEach(function (card) {

            const content = card.textContent.toLowerCase();

            card.style.display = content.includes(query) ? "" : "none";

        });

    });

    // Notification demonstration
    const notificationButton =
        document.getElementById("notificationButton");

    notificationButton.addEventListener("click", function () {

        alert("Your notification centre will be connected during backend integration.");

    });

    console.log("EduBridge Student Dashboard loaded successfully.");

});
