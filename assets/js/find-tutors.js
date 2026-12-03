
document.addEventListener("DOMContentLoaded", function () {

    const cards = [...document.querySelectorAll(".tutor-item")];

    const search = document.getElementById("tutorSearch");
    const subject = document.getElementById("subjectFilter");
    const rating = document.getElementById("ratingFilter");
    const price = document.getElementById("priceFilter");
    const availability = document.getElementById("availabilityFilter");
    const mode = document.getElementById("modeFilter");
    const sort = document.getElementById("sortFilter");

    const results = document.getElementById("tutorResults");
    const count = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");

    // Filter tutors
    function filterTutors() {

        const query = search.value.toLowerCase().trim();

        const filtered = cards.filter(card => {

            const name = card.dataset.name.toLowerCase();
            const tutorSubject = card.dataset.subject.toLowerCase();

            const searchMatch =
                name.includes(query) || tutorSubject.includes(query);

            const subjectMatch =
                !subject.value || card.dataset.subject === subject.value;

            const ratingMatch =
                Number(card.dataset.rating) >= Number(rating.value);

            const priceMatch =
                !price.value ||
                Number(card.dataset.price) <= Number(price.value);

            const availabilityMatch =
                !availability.value ||
                card.dataset.availability === availability.value;

            const modeMatch =
                !mode.value ||
                card.dataset.mode === mode.value ||
                card.dataset.mode === "both";

            return searchMatch &&
                subjectMatch &&
                ratingMatch &&
                priceMatch &&
                availabilityMatch &&
                modeMatch;

        });

        // Sorting
        if (sort.value === "rating") {
            filtered.sort((a, b) =>
                Number(b.dataset.rating) - Number(a.dataset.rating)
            );
        } else if (sort.value === "price") {
            filtered.sort((a, b) =>
                Number(a.dataset.price) - Number(b.dataset.price)
            );
        } else {
            filtered.sort((a, b) =>
                Number(a.dataset.rank) - Number(b.dataset.rank)
            );
        }

        // Display results
        filtered.forEach(card => results.appendChild(card));

        cards.forEach(card => {
            card.style.display = filtered.includes(card) ? "" : "none";
        });

        count.textContent = `Showing ${filtered.length} tutors`;

        emptyState.hidden = filtered.length !== 0;
    }

    // Filter event listeners
    [search, subject, rating, price, availability, mode, sort]
        .forEach(element => {
            element.addEventListener(
                element === search ? "input" : "change",
                filterTutors
            );
        });

    // Reset filters
    function resetFilters() {

        search.value = "";
        subject.value = "";
        rating.value = "0";
        price.value = "0";
        availability.value = "";
        mode.value = "";
        sort.value = "recommended";

        filterTutors();
    }

    document.getElementById("resetFilters")
        .addEventListener("click", resetFilters);

    document.getElementById("emptyReset")
        .addEventListener("click", resetFilters);


    // Tutor profile modal
    const profileModal = new bootstrap.Modal(
        document.getElementById("tutorProfileModal")
    );

    const requestModal = new bootstrap.Modal(
        document.getElementById("requestModal")
    );

    let selectedTutor = "";

    cards.forEach(card => {

        card.querySelector("[data-profile]")
            .addEventListener("click", function () {

                selectedTutor = card.dataset.name;

                document.getElementById("profileName").textContent =
                    card.dataset.name;

                document.getElementById("profileSubject").textContent =
                    card.dataset.subject + " Tutor";

                document.getElementById("profileInitials").textContent =
                    card.dataset.name.split(" ")
                        .map(word => word[0]).join("");

                document.getElementById("profileBio").textContent =
                    card.dataset.bio;

                document.getElementById("profileRating").textContent =
                    "★ " + card.dataset.rating;

                document.getElementById("profileExperience").textContent =
                    card.dataset.experience;

                document.getElementById("profilePrice").textContent =
                    "Rs. " + Number(card.dataset.price).toLocaleString("en-PK") + "/hr";

                document.getElementById("profileAvailability").textContent =
                    card.dataset.availability;

                document.getElementById("profileMode").textContent =
                    card.dataset.mode;

                profileModal.show();

            });

    });


    // Open request form
    function openRequestForm() {

        document.getElementById("requestTutorName").textContent =
            selectedTutor;

        document.getElementById("requestFeedback").style.display = "none";

        document.getElementById("requestForm").reset();

        profileModal.hide();

        setTimeout(() => requestModal.show(), 350);
    }

    document.getElementById("profileRequest")
        .addEventListener("click", openRequestForm);


    // Submit request preview
    document.getElementById("requestForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const feedback = document.getElementById("requestFeedback");

            feedback.textContent =
                "Request form completed. This is a frontend preview only; no tutoring request has been sent. Backend integration is pending.";

            feedback.style.display = "block";

        });


    filterTutors();

    console.log("EduBridge Tutor Search loaded successfully.");

});
