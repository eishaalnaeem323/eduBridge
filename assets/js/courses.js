
document.addEventListener("DOMContentLoaded", function () {

    const cards = [...document.querySelectorAll(".course-item")];

    const search = document.getElementById("courseSearch");
    const subject = document.getElementById("subjectFilter");
    const sort = document.getElementById("sortFilter");

    const results = document.getElementById("courseResults");
    const count = document.getElementById("courseCount");
    const emptyState = document.getElementById("emptyState");

    // Course search and filtering
    function filterCourses() {

        const query = search.value.toLowerCase().trim();

        const filtered = cards.filter(card => {

            const title = card.dataset.title.toLowerCase();
            const tutor = card.dataset.tutor.toLowerCase();
            const category = card.dataset.subject.toLowerCase();

            const searchMatch =
                title.includes(query) ||
                tutor.includes(query) ||
                category.includes(query);

            const subjectMatch =
                !subject.value ||
                card.dataset.subject === subject.value;

            return searchMatch && subjectMatch;

        });

        // Sort courses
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

        filtered.forEach(card => results.appendChild(card));

        cards.forEach(card => {
            card.style.display = filtered.includes(card) ? "" : "none";
        });

        count.textContent = `Showing ${filtered.length} courses`;

        emptyState.hidden = filtered.length !== 0;

    }

    search.addEventListener("input", filterCourses);
    subject.addEventListener("change", filterCourses);
    sort.addEventListener("change", filterCourses);


    // Reset filters
    document.getElementById("resetFilters")
        .addEventListener("click", function () {

            search.value = "";
            subject.value = "";
            sort.value = "recommended";

            filterCourses();

        });


    // Course details modal
    const detailsModal = new bootstrap.Modal(
        document.getElementById("courseDetailsModal")
    );

    let selectedCourse = null;

    function openCourseDetails(card) {

        selectedCourse = card;

        document.getElementById("detailTitle").textContent =
            card.dataset.title;

        document.getElementById("detailSubject").textContent =
            card.dataset.subject;

        document.getElementById("detailOverview").textContent =
            card.dataset.overview;

        document.getElementById("detailTutor").textContent =
            card.dataset.tutor;

        document.getElementById("detailDuration").textContent =
            card.dataset.duration;

        document.getElementById("detailRating").textContent =
            card.dataset.rating;

        document.getElementById("detailPrice").textContent =
            Number(card.dataset.price).toLocaleString("en-PK");

        document.getElementById("detailPrerequisites").textContent =
            card.dataset.prerequisites;


        // Learning outcomes
        const outcomes = document.getElementById("detailOutcomes");

        outcomes.replaceChildren();

        card.dataset.outcomes.split("|").forEach(item => {

            const li = document.createElement("li");
            li.textContent = item;

            outcomes.appendChild(li);

        });


        // Course modules
        const outline = document.getElementById("detailOutline");

        outline.replaceChildren();

        card.dataset.outline.split("|").forEach(item => {

            const module = document.createElement("div");
            module.textContent = "▤  " + item;

            outline.appendChild(module);

        });


        // Reset enrollment notice
        document.getElementById("enrollmentFeedback").hidden = true;

        detailsModal.show();

    }


    // Open details from course cards
    cards.forEach(card => {

        card.querySelector("[data-course-details]")
            .addEventListener("click", function () {

                openCourseDetails(card);

            });

    });


    // Open details from learning progress
    document.querySelectorAll("[data-open-course]")
        .forEach(button => {

            button.addEventListener("click", function () {

                const courseId = button.dataset.openCourse;

                const card = document.getElementById(courseId);

                if (card) {
                    openCourseDetails(card);
                }

            });

        });


    // Enrollment preview
    document.getElementById("enrollButton")
        .addEventListener("click", function () {

            if (!selectedCourse) return;

            const feedback =
                document.getElementById("enrollmentFeedback");

            feedback.textContent =
                "Course selected: " + selectedCourse.dataset.title +
                ". The enrollment interface is ready. Actual enrollment " +
                "records and payment processing will be connected during backend integration.";

            feedback.hidden = false;

        });


    filterCourses();

    console.log("EduBridge Courses Module loaded successfully.");

});
