
// EduBridge - AI and Intelligent Tools
// Frontend demonstration for FR-65 to FR-69.

// ==========================================
// 1. SAMPLE TUTOR RECOMMENDATIONS
// ==========================================

const tutors = [

    {
        id: 1,
        name: "Ali Muhammad",
        initials: "AM",
        subject: "Mathematics",
        rating: 4.9,
        reviews: 32,
        hourlyRate: 1500,
        matchScore: 96,
        experience: "5 years",
        reasons: [
            "Matches your preferred subject",
            "Suitable hourly fee",
            "Experienced in mathematics"
        ]
    },

    {
        id: 2,
        name: "Sara Khan",
        initials: "SK",
        subject: "Computer Science",
        rating: 4.8,
        reviews: 26,
        hourlyRate: 1800,
        matchScore: 94,
        experience: "4 years",
        reasons: [
            "Matches your learning interests",
            "Experienced in programming",
            "Suitable for practical learning"
        ]
    },

    {
        id: 3,
        name: "Hassan Ahmed",
        initials: "HA",
        subject: "Physics",
        rating: 4.7,
        reviews: 19,
        hourlyRate: 1300,
        matchScore: 91,
        experience: "6 years",
        reasons: [
            "Matches your subject preference",
            "Affordable hourly rate",
            "Experienced in physics"
        ]
    },

    {
        id: 4,
        name: "Amina Yusuf",
        initials: "AY",
        subject: "English",
        rating: 4.8,
        reviews: 24,
        hourlyRate: 1200,
        matchScore: 89,
        experience: "3 years",
        reasons: [
            "Suitable for language learning",
            "Within your selected budget",
            "Strong student reviews"
        ]
    },

    {
        id: 5,
        name: "Usman Tariq",
        initials: "UT",
        subject: "Mathematics",
        rating: 4.6,
        reviews: 17,
        hourlyRate: 1100,
        matchScore: 86,
        experience: "3 years",
        reasons: [
            "Matches your preferred subject",
            "Budget-friendly option",
            "Suitable for additional practice"
        ]
    },

    {
        id: 6,
        name: "Fatima Noor",
        initials: "FN",
        subject: "Computer Science",
        rating: 4.9,
        reviews: 29,
        hourlyRate: 1500,
        matchScore: 93,
        experience: "5 years",
        reasons: [
            "Strong programming background",
            "Matches your subject interest",
            "Positive student feedback"
        ]
    }

];


// ==========================================
// 2. LEARNING SUGGESTIONS
// ==========================================

const learningSuggestions = [

    {
        id: 1,
        subject: "Mathematics",
        topic: "Practice Quadratic Equations",
        priority: "High",
        progress: 58,
        description:
            "Your recent mathematics performance indicates that additional practice with quadratic equations may help improve understanding.",
        action:
            "Solve 10 quadratic equation problems."
    },

    {
        id: 2,
        subject: "Computer Science",
        topic: "Improve Programming Skills",
        priority: "Medium",
        progress: 76,
        description:
            "Continue developing programming skills by working on conditional statements, loops and practical coding exercises.",
        action:
            "Complete a small programming exercise."
    },

    {
        id: 3,
        subject: "Physics",
        topic: "Revise Motion and Forces",
        priority: "High",
        progress: 54,
        description:
            "Review important concepts related to motion, velocity and Newton's laws to strengthen your understanding.",
        action:
            "Revise the motion and forces chapter."
    },

    {
        id: 4,
        subject: "English",
        topic: "Improve Reading Comprehension",
        priority: "Low",
        progress: 84,
        description:
            "Your reading performance is improving. Regular reading exercises can further develop comprehension and vocabulary.",
        action:
            "Read one passage and answer its questions."
    }

];


// Track reviewed suggestions

const reviewedSuggestions = new Set();


// Track saved tutors

const savedTutors = new Set();


// ==========================================
// 3. SAMPLE LIVE SESSION SUMMARIES
// ==========================================

const sessionRecords = [

    {
        id: "session-1",
        title: "Introduction to Algebra",
        tutor: "Ali Muhammad",
        date: "2026-11-28",
        duration: "45 minutes",

        summary:
            "This session introduced important algebraic concepts, including variables, algebraic expressions and solving simple equations. The tutor explained the basic methods through examples and guided exercises. The student practiced identifying unknown values and simplifying expressions.",

        topics: [
            "Variables and algebraic expressions",
            "Simplification of algebraic expressions",
            "Solving linear equations",
            "Basic problem-solving techniques"
        ],

        tasks: [
            "Complete the assigned algebra worksheet",
            "Practice solving 10 linear equations",
            "Review the examples discussed during the session"
        ]
    },

    {
        id: "session-2",
        title: "Programming Fundamentals",
        tutor: "Sara Khan",
        date: "2026-11-25",
        duration: "60 minutes",

        summary:
            "The session covered basic programming concepts and introduced conditional statements and loops. Practical examples were used to explain how programs make decisions and repeat instructions. The tutor also discussed common coding errors and debugging techniques.",

        topics: [
            "Introduction to programming logic",
            "Conditional statements",
            "For and while loops",
            "Basic debugging techniques"
        ],

        tasks: [
            "Write a program using if-else conditions",
            "Practice five loop-based programming questions",
            "Review the debugging examples"
        ]
    },

    {
        id: "session-3",
        title: "Physics: Motion and Forces",
        tutor: "Hassan Ahmed",
        date: "2026-11-22",
        duration: "50 minutes",

        summary:
            "This session focused on the relationship between motion, velocity and acceleration. The tutor explained Newton's laws of motion and demonstrated their application through everyday examples and numerical problems.",

        topics: [
            "Distance and displacement",
            "Speed and velocity",
            "Acceleration",
            "Newton's laws of motion"
        ],

        tasks: [
            "Revise Newton's three laws",
            "Solve numerical questions on acceleration",
            "Review the session notes"
        ]
    }

];


// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

// Safely display text

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


// Format Pakistani currency

function formatCurrency(amount) {

    return "Rs. " + Number(amount).toLocaleString("en-PK");

}


// Format dates

function formatDate(date) {

    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


// ==========================================
// 5. TUTOR RECOMMENDATIONS
// ==========================================

function renderTutorRecommendations() {

    const subject = document.getElementById(
        "subjectFilter"
    ).value;

    const maxBudget = Number(
        document.getElementById("budgetFilter").value
    );

    const filteredTutors = tutors.filter(tutor => {

        const subjectMatches =
            subject === "all" || tutor.subject === subject;

        const budgetMatches =
            tutor.hourlyRate <= maxBudget;

        return subjectMatches && budgetMatches;

    });

    document.getElementById("tutorCount").textContent =
        filteredTutors.length;

    const tutorGrid = document.getElementById("tutorGrid");

    if (filteredTutors.length === 0) {

        tutorGrid.innerHTML = `
            <div class="no-results">
                No tutors match your selected filters.
                Try another subject or budget.
            </div>
        `;

        return;
    }

    tutorGrid.innerHTML = filteredTutors.map(tutor => `

        <div class="tutor-card">

            <div class="tutor-header">

                <div class="tutor-avatar">
                    ${escapeHTML(tutor.initials)}
                </div>

                <div>
                    <h3>${escapeHTML(tutor.name)}</h3>

                    <p>
                        ${escapeHTML(tutor.subject)} Tutor
                    </p>
                </div>

                <span class="match-score">
                    ${tutor.matchScore}% Match
                </span>

            </div>

            <div class="tutor-rating">
                ★ ${tutor.rating}
                (${tutor.reviews} reviews)
                · ${escapeHTML(tutor.experience)} experience
            </div>

            <div class="tutor-price">
                ${formatCurrency(tutor.hourlyRate)}
                <small>/ hour</small>
            </div>

            <div class="match-reasons">

                <strong>Why this tutor matches</strong>

                ${tutor.reasons.map(reason => `
                    <p>${escapeHTML(reason)}</p>
                `).join("")}

            </div>

            <button
                type="button"
                class="save-button ${savedTutors.has(tutor.id) ? "saved" : ""}"
                data-tutor-id="${tutor.id}">

                ${savedTutors.has(tutor.id) ? "✓ Saved" : "Save Tutor"}

            </button>

        </div>

    `).join("");

}


// Tutor filter events

document.getElementById("subjectFilter").addEventListener(
    "change",
    renderTutorRecommendations
);

document.getElementById("budgetFilter").addEventListener(
    "change",
    renderTutorRecommendations
);


// Save tutor event

document.getElementById("tutorGrid").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-tutor-id]");

        if (!button) return;

        const tutorId = Number(button.dataset.tutorId);

        if (savedTutors.has(tutorId)) {

            savedTutors.delete(tutorId);

        } else {

            savedTutors.add(tutorId);

        }

        renderTutorRecommendations();

    }
);


// ==========================================
// 6. LEARNING SUGGESTIONS
// ==========================================

function renderLearningSuggestions() {

    const suggestionGrid = document.getElementById(
        "suggestionGrid"
    );

    suggestionGrid.innerHTML = learningSuggestions.map(suggestion => {

        const reviewed = reviewedSuggestions.has(suggestion.id);

        return `

            <div class="suggestion-card">

                <div class="suggestion-top">

                    <h3>${escapeHTML(suggestion.topic)}</h3>

                    <span class="priority ${suggestion.priority.toLowerCase()}">
                        ${escapeHTML(suggestion.priority)} Priority
                    </span>

                </div>

                <p>
                    ${escapeHTML(suggestion.description)}
                </p>

                <div class="progress-track">

                    <div
                        class="progress-fill"
                        style="width: ${suggestion.progress}%">
                    </div>

                </div>

                <div class="suggestion-action">

                    <span>
                        ${escapeHTML(suggestion.subject)}
                        · ${suggestion.progress}% progress
                    </span>

                    <button
                        type="button"
                        class="review-button ${reviewed ? "reviewed" : ""}"
                        data-suggestion-id="${suggestion.id}">

                        ${reviewed ? "✓ Reviewed" : "Mark Reviewed"}

                    </button>

                </div>

            </div>

        `;

    }).join("");

    document.getElementById("suggestionCount").textContent =
        learningSuggestions.length;

    document.getElementById("reviewedCount").textContent =
        reviewedSuggestions.size;

}


// Mark suggestion as reviewed

document.getElementById("suggestionGrid").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest(
            "[data-suggestion-id]"
        );

        if (!button) return;

        const suggestionId = Number(
            button.dataset.suggestionId
        );

        if (reviewedSuggestions.has(suggestionId)) {

            reviewedSuggestions.delete(suggestionId);

        } else {

            reviewedSuggestions.add(suggestionId);

        }

        renderLearningSuggestions();

    }
);


// ==========================================
// 7. LIVE SESSION SUMMARIES
// ==========================================

function populateSessionSelect() {

    const select = document.getElementById("sessionSelect");

    select.innerHTML = sessionRecords.map(session => `

        <option value="${escapeHTML(session.id)}">
            ${escapeHTML(session.title)}
        </option>

    `).join("");

}


function renderSessionSummary() {

    const selectedId = document.getElementById(
        "sessionSelect"
    ).value;

    const session = sessionRecords.find(
        item => item.id === selectedId
    );

    if (!session) return;

    document.getElementById("sessionTitle").textContent =
        session.title;

    document.getElementById("sessionDetails").textContent =
        "Tutor: " + session.tutor +
        " | Date: " + formatDate(session.date) +
        " | Duration: " + session.duration;

    document.getElementById("sessionSummary").textContent =
        session.summary;


    // Key Topics

    document.getElementById("sessionTopics").innerHTML =
        session.topics.map(topic => `
            <li>${escapeHTML(topic)}</li>
        `).join("");


    // Follow-up Tasks

    document.getElementById("sessionTasks").innerHTML =
        session.tasks.map(task => `
            <li>${escapeHTML(task)}</li>
        `).join("");

}


// Session selector event

document.getElementById("sessionSelect").addEventListener(
    "change",
    renderSessionSummary
);


// ==========================================
// 8. RAG ASSISTANT - SAMPLE KNOWLEDGE BASE
// ==========================================

// This local knowledge base demonstrates the frontend.
// It is not a real AI or RAG connection.

const knowledgeBase = [

    {
        keywords: [
            "course",
            "enroll",
            "enrollment",
            "join a course"
        ],

        answer:
            "To enroll in a course, visit the course section, select a published course and review its details. Follow the enrollment process and complete any required payment. Once enrollment is confirmed, the course should appear in your student dashboard."
    },

    {
        keywords: [
            "tutor",
            "teacher",
            "find tutor",
            "recommendation"
        ],

        answer:
            "You can find suitable tutors through the tutor discovery section. Review their subjects, qualifications, experience, ratings and hourly fees. EduBridge's proposed recommendation feature uses authorized subject preferences, previous learning activity and search filters to identify relevant tutors."
    },

    {
        keywords: [
            "attendance",
            "absent",
            "missed session"
        ],

        answer:
            "Attendance is recorded for individual learning sessions. Records can distinguish present, late and missed attendance. You can review available attendance information through your student dashboard."
    },

    {
        keywords: [
            "payment",
            "escrow",
            "refund",
            "transaction"
        ],

        answer:
            "EduBridge maintains transaction records for courses, tutoring sessions and assignments. Selected transactions may use escrow, where funds are held until the agreed service completion and approval conditions are satisfied. Refund requests and payment disputes follow the platform's defined rules."
    },

    {
        keywords: [
            "assignment",
            "project",
            "proposal",
            "submission"
        ],

        answer:
            "Students can create assignment requests containing descriptions, deadlines and budgets. Tutors can respond with proposals. After a proposal is accepted, the tutor can submit the completed work for student review and approval."
    },

    {
        keywords: [
            "live session",
            "online class",
            "video class",
            "meeting"
        ],

        answer:
            "Scheduled live sessions allow students and tutors to interact. The platform's planned session features include audio/video communication, chat, file sharing and attendance recording. Check your Live Sessions section for scheduled learning activities."
    },

    {
        keywords: [
            "summary",
            "session summary",
            "ai summary"
        ],

        answer:
            "EduBridge plans to provide summaries of live learning sessions. These summaries can highlight the main topics discussed and identify useful follow-up learning tasks. The actual summary will depend on the authorized session information available to the system."
    },

    {
        keywords: [
            "progress",
            "improve",
            "learning suggestion",
            "performance"
        ],

        answer:
            "Learning suggestions are intended to use recorded student progress to identify topics that may need additional practice. Review your subject-wise reports and focus on areas where your performance can improve."
    }

];


// ==========================================
// 9. CHAT INTERFACE
// ==========================================

let aiOffline = false;


// Add message to chat

function appendChatMessage(message, sender) {

    const chatMessages = document.getElementById(
        "chatMessages"
    );

    const messageElement = document.createElement("div");

    messageElement.className =
        "chat-message " +
        (sender === "user" ? "user-message" : "assistant-message");

    const avatar = document.createElement("div");

    avatar.className = "message-avatar";

    avatar.textContent =
        sender === "user" ? "ST" : "E";

    const content = document.createElement("div");

    content.className = "message-content";

    const heading = document.createElement("strong");

    heading.textContent =
        sender === "user" ? "You" : "EduBridge Assistant";

    const paragraph = document.createElement("p");

    // textContent prevents user input from being interpreted as HTML

    paragraph.textContent = message;

    content.appendChild(heading);

    content.appendChild(paragraph);

    messageElement.appendChild(avatar);

    messageElement.appendChild(content);

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// Find answer in sample knowledge base

function getKnowledgeAnswer(question) {

    const normalizedQuestion = question.toLowerCase();

    const result = knowledgeBase.find(item => {

        return item.keywords.some(keyword =>
            normalizedQuestion.includes(keyword)
        );

    });

    if (result) {

        if (aiOffline) {

            return "Offline Help: " + result.answer;

        }

        return "Demo Knowledge-Base Answer: " + result.answer;

    }

    if (aiOffline) {

        return "The AI service is currently unavailable, and the built-in knowledge base does not contain an answer to this particular question. You can still use the course section, tutor search and your existing learning records.";

    }

    return "I couldn't find a matching answer in the sample knowledge base. Try asking about course enrollment, tutor discovery, attendance, payments, assignments, live sessions or learning progress.";

}


// Handle user question

function sendQuestion(question) {

    const cleanedQuestion = question.trim();

    if (!cleanedQuestion) return;

    appendChatMessage(cleanedQuestion, "user");

    const answer = getKnowledgeAnswer(cleanedQuestion);

    appendChatMessage(answer, "assistant");

}


// Chat form submission

document.getElementById("chatForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const input = document.getElementById("chatInput");

        const question = input.value;

        if (!question.trim()) return;

        sendQuestion(question);

        input.value = "";

        input.focus();

    }
);


// Quick question buttons

document.getElementById("quickQuestions").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-question]");

        if (!button) return;

        sendQuestion(button.dataset.question);

    }
);


// ==========================================
// 10. AI SERVICE FALLBACK
// ==========================================

function updateAIStatus() {

    const status = document.getElementById("assistantStatus");

    const dot = document.querySelector(".status-dot");

    const notice = document.getElementById("fallbackNotice");

    const toggle = document.getElementById("fallbackToggle");

    if (aiOffline) {

        status.textContent = "AI Service Unavailable - Offline Help";

        dot.classList.add("offline");

        notice.hidden = false;

        toggle.textContent = "Restore Demo Mode";

    } else {

        status.textContent = "Demo Knowledge Base";

        dot.classList.remove("offline");

        notice.hidden = true;

        toggle.textContent = "Simulate AI Outage";

    }

}


// Simulate AI service outage and recovery

document.getElementById("fallbackToggle").addEventListener(
    "click",
    function() {

        aiOffline = !aiOffline;

        updateAIStatus();

    }
);


// ==========================================
// 11. INITIALIZE AI MODULE
// ==========================================

function initializeAITools() {

    renderTutorRecommendations();

    renderLearningSuggestions();

    document.getElementById("sessionCount").textContent =
        sessionRecords.length;

    populateSessionSelect();

    renderSessionSummary();

    updateAIStatus();

}


// Start the module

initializeAITools();
