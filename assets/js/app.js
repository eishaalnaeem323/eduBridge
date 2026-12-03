


document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Navigation
    const navbar = document.getElementById("mainNavbar");

    if (navbar && window.bootstrap) {

        const menu = bootstrap.Collapse.getOrCreateInstance(navbar, {
            toggle: false
        });

        const navLinks = navbar.querySelectorAll('a[href^="#"]');

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (
                    window.innerWidth < 992 &&
                    navbar.classList.contains("show")
                ) {
                    menu.hide();
                }

            });

        });

    }


    // 2. Highlight Active Navigation Link
    const navigationLinks = document.querySelectorAll(
        '.navbar .nav-link[href^="#"]'
    );

    const sections = Array.from(navigationLinks)
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(section => section !== null);

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop;

            if (window.scrollY >= sectionTop - 180) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();


    // 3. Automatically Update Copyright Year
    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    console.log("EduBridge frontend initialized successfully.");

});
