
/* EDUBRIDGE AUTHENTICATION JAVASCRIPT */

document.addEventListener("DOMContentLoaded", function () {

    // Show and hide passwords
    const toggleButtons = document.querySelectorAll(
        "[data-toggle-password]"
    );

    toggleButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                button.dataset.togglePassword
            );

            if (!input) return;

            const isPassword = input.type === "password";

            input.type = isPassword ? "text" : "password";
            button.textContent = isPassword ? "Hide" : "Show";

        });

    });


    // Authentication form handling
    const forms = document.querySelectorAll("[data-auth-form]");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }

            const message = form.querySelector(".auth-message");

            const formType = form.dataset.authForm;

            // Check matching passwords during registration
            if (formType === "register") {

                const password = form.querySelector("#password").value;
                const confirmPassword =
                    form.querySelector("#confirmPassword").value;

                if (password !== confirmPassword) {

                    message.textContent =
                        "Your passwords do not match. Please try again.";

                    message.className = "auth-message error";

                    return;
                }

            }

            // Frontend demonstration messages
            const messages = {

                login:
                    "Your login form has passed validation. Actual sign-in will be enabled after backend integration.",

                register:
                    "Your registration details have passed frontend validation. Account creation and email verification will be connected to the backend.",

                forgot:
                    "Your email format is valid. Password reset emails will be enabled after backend integration."

            };

            message.textContent = messages[formType];

            message.className = "auth-message success";

        });

    });


    console.log("EduBridge authentication module loaded.");

});
