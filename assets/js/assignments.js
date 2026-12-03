
document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "edubridge_assignment_demo_v1";

    // Sample assignment data
    const sampleAssignments = [

        {
            id: "A-101",
            title: "Responsive Portfolio Website",
            subject: "Web Development",
            description: "Create a modern, responsive personal portfolio website using HTML, CSS and JavaScript.",
            deadline: "2026-12-08",
            budget: 8000,
            status: "Open",
            attachments: ["project-brief.pdf"],
            proposals: [
                {
                    tutor: "Sara Khan",
                    rating: "4.9",
                    price: 7500,
                    duration: "5 days",
                    message: "I can create a fully responsive portfolio with clean design and interactive sections."
                },
                {
                    tutor: "Ali Muhammad",
                    rating: "4.8",
                    price: 8000,
                    duration: "6 days",
                    message: "I have experience with frontend development and can deliver a professional portfolio."
                },
                {
                    tutor: "Hassan Ahmed",
                    rating: "4.7",
                    price: 7200,
                    duration: "7 days",
                    message: "I can complete this project with responsive layouts and proper documentation."
                }
            ]
        },

        {
            id: "A-102",
            title: "Database Management System Project",
            subject: "Computer Science",
            description: "Design and implement a database management system with proper tables, relationships and queries.",
            deadline: "2026-12-12",
            budget: 12000,
            status: "In Progress",
            attachments: ["database-requirements.docx"],
            acceptedTutor: "Ali Muhammad",
            agreedPrice: 11000,
            proposals: []
        },

        {
            id: "A-103",
            title: "Calculus Problem Set",
            subject: "Mathematics",
            description: "Complete the assigned calculus problems with detailed step-by-step solutions.",
            deadline: "2026-12-04",
            budget: 2500,
            status: "Submitted",
            attachments: ["calculus-questions.pdf"],
            acceptedTutor: "Hassan Ahmed",
            agreedPrice: 2300,
            proposals: [],
            submission: {
                file: "completed-calculus-solutions.pdf",
                note: "All assigned questions have been completed with step-by-step explanations."
            }
        },

        {
            id: "A-104",
            title: "Renewable Energy Research Summary",
            subject: "Research",
            description: "Prepare an academic summary covering renewable energy sources and their environmental impact.",
            deadline: "2026-11-28",
            budget: 5000,
            status: "Completed",
            attachments: [],
            acceptedTutor: "Ayesha Malik",
            agreedPrice: 4800,
            proposals: [],
            rated: false
        }

    ];


    // Load saved demo data
    let assignments;

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        assignments = saved ? JSON.parse(saved) : sampleAssignments;

        if (!Array.isArray(assignments)) {
            assignments = sampleAssignments;
        }

    } catch (error) {

        assignments = sampleAssignments;

    }


    function saveData() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(assignments)
        );

    }


    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[char];

        });

    }


    function formatDate(date) {

        if (!date) return "Not specified";

        return new Date(date + "T00:00:00").toLocaleDateString(
            "en-PK",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );

    }


    function formatMoney(amount) {

        return "Rs. " + Number(amount).toLocaleString("en-PK");

    }


    function getAssignment(id) {

        return assignments.find(item => item.id === id);

    }


    // Status styles
    function getStatusClass(status) {

        const classes = {
            "Open": "status-open",
            "In Progress": "status-progress",
            "Submitted": "status-submitted",
            "Under Revision": "status-revision",
            "Completed": "status-completed"
        };

        return classes[status] || "status-open";

    }


    // Statistics
    function updateStatistics() {

        document.getElementById("openCount").textContent =
            assignments.filter(a => a.status === "Open").length;

        document.getElementById("progressCount").textContent =
            assignments.filter(a =>
                a.status === "In Progress" ||
                a.status === "Under Revision"
            ).length;

        document.getElementById("submittedCount").textContent =
            assignments.filter(a => a.status === "Submitted").length;

        document.getElementById("completedCount").textContent =
            assignments.filter(a => a.status === "Completed").length;

    }


    // Choose card button
    function getAction(assignment) {

        switch (assignment.status) {

            case "Open":
                return {
                    label: `View Proposals (${assignment.proposals.length})`,
                    action: "proposals",
                    highlight: true
                };

            case "In Progress":
                return {
                    label: "View Accepted Agreement",
                    action: "details",
                    highlight: false
                };

            case "Submitted":
                return {
                    label: "Review Submitted Work",
                    action: "submission",
                    highlight: true
                };

            case "Under Revision":
                return {
                    label: "View Revision Update",
                    action: "revision",
                    highlight: false
                };

            case "Completed":
                return {
                    label: assignment.rated ? "View Your Review" : "Rate Tutor",
                    action: "review",
                    highlight: true
                };

            default:
                return {
                    label: "View Details",
                    action: "details",
                    highlight: false
                };

        }

    }


    // Render assignment cards
    function renderAssignments() {

        const grid = document.getElementById("assignmentGrid");

        const query = document.getElementById("assignmentSearch")
            .value.toLowerCase().trim();

        const selectedStatus = document.getElementById("statusFilter").value;

        const filtered = assignments.filter(assignment => {

            const matchesSearch =
                assignment.title.toLowerCase().includes(query) ||
                assignment.subject.toLowerCase().includes(query) ||
                (assignment.acceptedTutor || "").toLowerCase().includes(query);

            const matchesStatus =
                !selectedStatus || assignment.status === selectedStatus;

            return matchesSearch && matchesStatus;

        });

        grid.innerHTML = "";

        document.getElementById("emptyState").hidden =
            filtered.length !== 0;


        filtered.forEach(assignment => {

            const action = getAction(assignment);

            const tutorText = assignment.acceptedTutor
                ? `Accepted Tutor: <strong>${escapeHTML(assignment.acceptedTutor)}</strong>`
                : "Waiting for tutor proposals";

            const attachments = assignment.attachments.length
                ? assignment.attachments.map(file =>
                    `<span>📎 ${escapeHTML(file)}</span>`
                  ).join("<br>")
                : "No attachments added";

            const card = document.createElement("article");

            card.className = "assignment-card";

            card.innerHTML = `

                <div class="card-top">

                    <span class="subject-label">
                        ${escapeHTML(assignment.subject)}
                    </span>

                    <span class="status ${getStatusClass(assignment.status)}">
                        ${escapeHTML(assignment.status)}
                    </span>

                </div>

                <h3>${escapeHTML(assignment.title)}</h3>

                <p class="assignment-description">
                    ${escapeHTML(assignment.description)}
                </p>

                <div class="assignment-meta">

                    <div class="meta-item">
                        <span>📅 Deadline</span>
                        <strong>${formatDate(assignment.deadline)}</strong>
                    </div>

                    <div class="meta-item">
                        <span>💰 Budget</span>
                        <strong>${formatMoney(assignment.budget)}</strong>
                    </div>

                </div>

                <div class="tutor-info">
                    ${tutorText}
                </div>

                <div class="attachment-info">
                    ${attachments}
                </div>

                <button class="card-action ${action.highlight ? "action-highlight" : ""}"
                        data-action="${action.action}"
                        data-id="${escapeHTML(assignment.id)}">

                    ${action.label} →

                </button>

            `;

            grid.appendChild(card);

        });

        updateStatistics();

    }


    // Bootstrap modal helper
    function showModal(id) {

        const element = document.getElementById(id);

        bootstrap.Modal.getOrCreateInstance(element).show();

    }


    function hideModal(id) {

        const element = document.getElementById(id);

        bootstrap.Modal.getOrCreateInstance(element).hide();

    }


    // Create new assignment
    const assignmentForm = document.getElementById("assignmentForm");

    const deadlineInput = document.getElementById("assignmentDeadline");

    deadlineInput.min = new Date().toISOString().split("T")[0];


    assignmentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("assignmentTitle").value.trim();

        const subject = document.getElementById("assignmentSubject").value;

        const description =
            document.getElementById("assignmentDescription").value.trim();

        const budget =
            Number(document.getElementById("assignmentBudget").value);

        const deadline = deadlineInput.value;

        const files =
            document.getElementById("assignmentFiles").files;

        if (!title || !subject || !description || !deadline || budget <= 0) {

            alert("Please complete all required fields correctly.");

            return;

        }

        if (deadline < new Date().toISOString().split("T")[0]) {

            alert("Please select a future deadline.");

            return;

        }

        const attachments = Array.from(files).map(file => file.name);

        const newAssignment = {

            id: "A-" + Date.now(),

            title,
            subject,
            description,
            deadline,
            budget,

            status: "Open",

            attachments,

            proposals: []

        };

        assignments.unshift(newAssignment);

        saveData();

        renderAssignments();

        assignmentForm.reset();

        deadlineInput.min = new Date().toISOString().split("T")[0];

        hideModal("createAssignmentModal");

        alert("Your assignment request has been published successfully!");

    });


    // Assignment card actions
    document.getElementById("assignmentGrid")
        .addEventListener("click", function (event) {

            const button = event.target.closest("[data-action]");

            if (!button) return;

            const assignment = getAssignment(button.dataset.id);

            if (!assignment) return;

            const action = button.dataset.action;

            if (action === "proposals") {

                openProposals(assignment);

            }

            if (action === "details") {

                openDetails(assignment);

            }

            if (action === "submission") {

                openSubmission(assignment);

            }

            if (action === "revision") {

                openRevisionStatus(assignment);

            }

            if (action === "review") {

                openReview(assignment);

            }

        });


    // Proposals
    function openProposals(assignment) {

        document.getElementById("proposalsTitle").textContent =
            "Tutor Proposals – " + assignment.title;

        const body = document.getElementById("proposalsModalBody");

        if (!assignment.proposals.length) {

            body.innerHTML = `
                <div class="detail-box">
                    <strong>No proposals received yet.</strong>
                    <p>Your request is available in the marketplace. Eligible tutors can submit their offers.</p>
                </div>
            `;

        } else {

            body.innerHTML = assignment.proposals.map((proposal, index) => `

                <div class="proposal-card">

                    <h4>${escapeHTML(proposal.tutor)}</h4>

                    <p>⭐ ${escapeHTML(proposal.rating)} Tutor Rating</p>

                    <p>${escapeHTML(proposal.message)}</p>

                    <div class="proposal-details">

                        <span>💰 ${formatMoney(proposal.price)}</span>

                        <span>◷ ${escapeHTML(proposal.duration)}</span>

                    </div>

                    <button data-accept-proposal="${index}"
                            data-assignment-id="${escapeHTML(assignment.id)}">

                        Accept This Proposal

                    </button>

                </div>

            `).join("");

        }

        showModal("proposalsModal");

    }


    // Accept proposal
    document.getElementById("proposalsModalBody")
        .addEventListener("click", function (event) {

            const button = event.target.closest("[data-accept-proposal]");

            if (!button) return;

            const assignment = getAssignment(button.dataset.assignmentId);

            if (!assignment) return;

            const index = Number(button.dataset.acceptProposal);

            const proposal = assignment.proposals[index];

            if (!proposal) return;

            const confirmed = confirm(
                "Accept " + proposal.tutor +
                "'s proposal for " + formatMoney(proposal.price) + "?"
            );

            if (!confirmed) return;

            assignment.acceptedTutor = proposal.tutor;

            assignment.agreedPrice = proposal.price;

            assignment.acceptedProposal = { ...proposal };

            assignment.status = "In Progress";

            saveData();

            hideModal("proposalsModal");

            renderAssignments();

            alert("Proposal accepted! The assignment is now in progress.");

        });


    // Accepted agreement details
    function openDetails(assignment) {

        document.getElementById("proposalsTitle").textContent =
            "Accepted Assignment Agreement";

        document.getElementById("proposalsModalBody").innerHTML = `

            <div class="detail-box">

                <strong>${escapeHTML(assignment.title)}</strong>

                <p>${escapeHTML(assignment.description)}</p>

            </div>

            <div class="detail-box">

                <strong>Accepted Tutor</strong>

                <p>${escapeHTML(assignment.acceptedTutor || "Not assigned")}</p>

            </div>

            <div class="detail-box">

                <strong>Agreed Price</strong>

                <p>${formatMoney(assignment.agreedPrice || assignment.budget)}</p>

            </div>

            <div class="detail-box">

                <strong>Deadline</strong>

                <p>${formatDate(assignment.deadline)}</p>

            </div>

            <div class="detail-box">

                <strong>Current Status</strong>

                <p>${escapeHTML(assignment.status)}</p>

            </div>

            <p class="text-muted small">
                This is a frontend agreement preview. Payment and escrow will be connected separately.
            </p>

        `;

        showModal("proposalsModal");

    }


    // Review submitted work
    let currentAssignmentId = null;

    function openSubmission(assignment) {

        currentAssignmentId = assignment.id;

        const submission = assignment.submission || {};

        document.getElementById("submissionModalBody").innerHTML = `

            <div class="submission-box">

                <strong>Assignment</strong>

                <p>${escapeHTML(assignment.title)}</p>

            </div>

            <div class="submission-box">

                <strong>Submitted By</strong>

                <p>${escapeHTML(assignment.acceptedTutor || "Assigned Tutor")}</p>

            </div>

            <div class="submission-box">

                <strong>Submitted File</strong>

                <p>📎 ${escapeHTML(submission.file || "No file attached")}</p>

            </div>

            <div class="submission-box">

                <strong>Tutor's Message</strong>

                <p>${escapeHTML(submission.note || "The tutor has submitted the completed work.")}</p>

            </div>

        `;

        showModal("submissionModal");

    }


    // Approve work
    document.getElementById("approveSubmissionButton")
        .addEventListener("click", function () {

            const assignment = getAssignment(currentAssignmentId);

            if (!assignment) return;

            const confirmed = confirm(
                "Are you satisfied with the submitted work and ready to approve it?"
            );

            if (!confirmed) return;

            assignment.status = "Completed";

            assignment.completedAt = new Date().toISOString();

            saveData();

            hideModal("submissionModal");

            renderAssignments();

            openReview(assignment);

        });


    // Request revision
    document.getElementById("requestRevisionButton")
        .addEventListener("click", function () {

            hideModal("submissionModal");

            document.getElementById("revisionMessage").value = "";

            showModal("revisionModal");

        });


    document.getElementById("revisionForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const assignment = getAssignment(currentAssignmentId);

            if (!assignment) return;

            const message =
                document.getElementById("revisionMessage").value.trim();

            if (!message) return;

            assignment.status = "Under Revision";

            assignment.revisionNote = message;

            saveData();

            hideModal("revisionModal");

            renderAssignments();

            alert("Revision request recorded successfully.");

        });


    // Revision details
    function openRevisionStatus(assignment) {

        document.getElementById("proposalsTitle").textContent =
            "Revision Update";

        document.getElementById("proposalsModalBody").innerHTML = `

            <div class="detail-box">

                <strong>${escapeHTML(assignment.title)}</strong>

                <p>Current Status: ${escapeHTML(assignment.status)}</p>

            </div>

            <div class="revision-note">

                <strong>Your Revision Instructions:</strong>

                <p>${escapeHTML(assignment.revisionNote || "No revision instructions recorded.")}</p>

            </div>

            <p class="text-muted small mt-3">
                The tutor can use these instructions to prepare a revised submission.
            </p>

        `;

        showModal("proposalsModal");

    }


    // Reviews
    function openReview(assignment) {

        currentAssignmentId = assignment.id;

        document.getElementById("reviewRating").value =
            assignment.rating || "";

        document.getElementById("reviewComment").value =
            assignment.reviewComment || "";

        showModal("reviewModal");

    }


    document.getElementById("reviewForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            const assignment = getAssignment(currentAssignmentId);

            if (!assignment) return;

            if (assignment.status !== "Completed") {

                alert("You can review an assignment only after completion.");

                return;

            }

            const rating = Number(
                document.getElementById("reviewRating").value
            );

            const comment =
                document.getElementById("reviewComment").value.trim();

            if (rating < 1 || rating > 5 || !comment) {

                alert("Please provide a rating and review.");

                return;

            }

            assignment.rating = rating;

            assignment.reviewComment = comment;

            assignment.rated = true;

            saveData();

            hideModal("reviewModal");

            renderAssignments();

            alert("Thank you! Your tutor review has been saved.");

        });


    // Search and filter
    document.getElementById("assignmentSearch")
        .addEventListener("input", renderAssignments);

    document.getElementById("statusFilter")
        .addEventListener("change", renderAssignments);


    // Initial page rendering
    renderAssignments();

    console.log("EduBridge Assignment Marketplace loaded successfully.");

});
