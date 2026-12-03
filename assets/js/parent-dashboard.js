
// EduBridge - Parent / Guardian Dashboard
// Frontend demonstration with sample student records.

// Sample linked student records

const students = {

    "EB-ST-001": {
        id: "EB-ST-001",
        name: "Ayesha Khan",
        initials: "AK",
        grade: "Grade 9",
        email: "ayesha@example.com",
        school: "City Public School",
        removalRequested: false,

        courses: [
            {
                name: "Mathematics",
                tutor: "Ali Muhammad",
                progress: 78
            },
            {
                name: "General Science",
                tutor: "Sara Khan",
                progress: 85
            },
            {
                name: "English Language",
                tutor: "Hassan Ahmed",
                progress: 92
            }
        ],

        attendance: {
            present: 18,
            late: 2,
            missed: 2,

            records: [
                {
                    date: "2026-11-30",
                    session: "Mathematics",
                    status: "Present"
                },
                {
                    date: "2026-11-28",
                    session: "General Science",
                    status: "Late"
                },
                {
                    date: "2026-11-26",
                    session: "English Language",
                    status: "Present"
                },
                {
                    date: "2026-11-24",
                    session: "Mathematics",
                    status: "Missed"
                }
            ]
        },

        reports: [
            {
                subject: "Mathematics",
                score: 78,
                feedback: "Good understanding of core concepts. More practice with problem-solving is recommended."
            },
            {
                subject: "General Science",
                score: 85,
                feedback: "Strong performance in recent assessments and practical activities."
            },
            {
                subject: "English Language",
                score: 92,
                feedback: "Excellent reading comprehension and written communication."
            }
        ],

        milestones: [
            "Completed Algebra Fundamentals",
            "Finished Science Unit 3",
            "Completed English Grammar Assessment",
            "Submitted Mathematics Project",
            "Completed Weekly Learning Goals"
        ],

        summary: "Ayesha is showing consistent progress across her enrolled subjects. Her strongest performance is currently in English Language, followed by General Science. Mathematics is progressing well, although additional problem-solving practice may help strengthen her understanding. Recent attendance records also show a small number of missed sessions that may need attention.",

        alerts: [
            {
                type: "info",
                icon: "▤",
                title: "New Progress Report",
                message: "A new Mathematics progress report has been recorded.",
                date: "30 November 2026"
            },
            {
                type: "warning",
                icon: "◷",
                title: "Missed Learning Session",
                message: "A Mathematics session was marked as missed.",
                date: "24 November 2026"
            },
            {
                type: "success",
                icon: "✓",
                title: "Learning Milestone Completed",
                message: "Ayesha completed her English Grammar Assessment.",
                date: "22 November 2026"
            }
        ]
    },


    "EB-ST-002": {
        id: "EB-ST-002",
        name: "Hamza Ali",
        initials: "HA",
        grade: "Grade 8",
        email: "hamza@example.com",
        school: "National Education School",
        removalRequested: false,

        courses: [
            {
                name: "Computer Science",
                tutor: "Sara Khan",
                progress: 88
            },
            {
                name: "Mathematics",
                tutor: "Ali Muhammad",
                progress: 69
            },
            {
                name: "Physics",
                tutor: "Hassan Ahmed",
                progress: 74
            }
        ],

        attendance: {
            present: 15,
            late: 1,
            missed: 4,

            records: [
                {
                    date: "2026-11-30",
                    session: "Computer Science",
                    status: "Present"
                },
                {
                    date: "2026-11-28",
                    session: "Mathematics",
                    status: "Missed"
                },
                {
                    date: "2026-11-26",
                    session: "Physics",
                    status: "Late"
                },
                {
                    date: "2026-11-24",
                    session: "Computer Science",
                    status: "Present"
                }
            ]
        },

        reports: [
            {
                subject: "Computer Science",
                score: 88,
                feedback: "Very good understanding of programming fundamentals and logical concepts."
            },
            {
                subject: "Mathematics",
                score: 69,
                feedback: "Basic concepts are developing. More regular practice is recommended."
            },
            {
                subject: "Physics",
                score: 74,
                feedback: "Satisfactory performance with opportunities to improve numerical problem-solving."
            }
        ],

        milestones: [
            "Completed Introduction to Programming",
            "Finished Computer Science Unit 2",
            "Submitted Physics Worksheet"
        ],

        summary: "Hamza is performing well in Computer Science, with developing skills in Mathematics and Physics. Additional practice in numerical problem-solving may help improve his performance. His attendance record includes several missed sessions, so maintaining a more regular learning schedule could support better progress.",

        alerts: [
            {
                type: "warning",
                icon: "◷",
                title: "Attendance Update",
                message: "A Mathematics session was marked as missed.",
                date: "28 November 2026"
            },
            {
                type: "info",
                icon: "▤",
                title: "Progress Report Updated",
                message: "A new Computer Science performance record is available.",
                date: "26 November 2026"
            }
        ]
    }

};


// Pending link requests

let pendingRequests = [];


// Helper: Escape user-provided text before displaying it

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


// Get selected student

function getSelectedStudent() {

    const studentId = document.getElementById(
        "studentSelect"
    ).value;

    return students[studentId];

}


// Calculate attendance percentage.
// Present and Late both count as attended.

function calculateAttendance(attendance) {

    const attended = attendance.present + attendance.late;

    const total =
        attendance.present +
        attendance.late +
        attendance.missed;

    if (total === 0) return 0;

    return Math.round((attended / total) * 100);

}


// Populate student dropdown

function populateStudentSelect() {

    const select = document.getElementById("studentSelect");

    select.innerHTML = Object.values(students)
        .map(student => `
            <option value="${escapeHTML(student.id)}">
                ${escapeHTML(student.name)} - ${escapeHTML(student.grade)}
            </option>
        `)
        .join("");

}


// Update student profile

function renderStudentProfile(student) {

    document.getElementById("studentAvatar").textContent =
        student.initials;

    document.getElementById("studentName").textContent =
        student.name;

    document.getElementById("studentGrade").textContent =
        student.grade;

    document.getElementById("studentEmail").textContent =
        student.email;

    document.getElementById("studentId").textContent =
        student.id;

    document.getElementById("studentSchool").textContent =
        student.school;

    const status = document.getElementById("studentLinkStatus");

    const unlinkButton = document.getElementById("unlinkStudentBtn");

    if (student.removalRequested) {

        status.textContent = "Removal Pending";

        status.className = "link-status removal";

        unlinkButton.textContent = "Removal Request Submitted";

        unlinkButton.disabled = true;

    } else {

        status.textContent = "Linked";

        status.className = "link-status";

        unlinkButton.textContent = "Request Link Removal";

        unlinkButton.disabled = false;

    }

}


// Update summary cards

function renderSummary(student) {

    const attendanceRate = calculateAttendance(
        student.attendance
    );

    document.getElementById("activeCourses").textContent =
        student.courses.length;

    document.getElementById("attendanceRate").textContent =
        attendanceRate + "%";

    document.getElementById("completedMilestones").textContent =
        student.milestones.length;

    document.getElementById("alertCount").textContent =
        student.alerts.length;

}


// Display enrolled courses

function renderCourses(student) {

    const courseList = document.getElementById("courseList");

    courseList.innerHTML = student.courses.map(course => `

        <div class="course-item">

            <div class="course-top">

                <strong>${escapeHTML(course.name)}</strong>

                <span>${course.progress}%</span>

            </div>

            <p class="course-meta">
                Tutor: ${escapeHTML(course.tutor)}
            </p>

            <div class="progress-track">

                <div
                    class="progress-fill"
                    style="width: ${course.progress}%">
                </div>

            </div>

            <div class="course-footer">

                <span>Learning Progress</span>

                <span>${course.progress}% Completed</span>

            </div>

        </div>

    `).join("");

}


// Display attendance records

function renderAttendance(student) {

    const attendance = student.attendance;

    document.getElementById("presentCount").textContent =
        attendance.present;

    document.getElementById("lateCount").textContent =
        attendance.late;

    document.getElementById("missedCount").textContent =
        attendance.missed;

    const table = document.getElementById("attendanceTable");

    table.innerHTML = attendance.records.map(record => `

        <tr>

            <td>${formatDate(record.date)}</td>

            <td>${escapeHTML(record.session)}</td>

            <td>
                <span class="attendance-status ${record.status.toLowerCase()}">
                    ${escapeHTML(record.status)}
                </span>
            </td>

        </tr>

    `).join("");

}


// Display academic progress reports

function renderProgress(student) {

    const progressList = document.getElementById("progressList");

    progressList.innerHTML = student.reports.map(report => `

        <div class="subject-progress">

            <div class="subject-top">

                <strong>${escapeHTML(report.subject)}</strong>

                <span>${report.score}%</span>

            </div>

            <div class="progress-track">

                <div
                    class="progress-fill"
                    style="width: ${report.score}%">
                </div>

            </div>

            <p class="subject-feedback">
                ${escapeHTML(report.feedback)}
            </p>

        </div>

    `).join("");


    // Completed milestones

    const milestoneList = document.getElementById("milestoneList");

    milestoneList.innerHTML = student.milestones.map(milestone => `

        <div class="milestone-item">

            <span class="milestone-check">✓</span>

            <span>${escapeHTML(milestone)}</span>

        </div>

    `).join("");

}


// Display performance summary

function renderAISummary(student) {

    document.getElementById("summaryTitle").textContent =
        student.name + "'s Learning Performance";

    document.getElementById("summaryText").textContent =
        student.summary;

    document.getElementById("summaryBasis").textContent =
        "Sample course performance, attendance records and completed learning milestones.";

}


// Display student alerts

function renderAlerts(student) {

    const alertsList = document.getElementById("alertsList");

    if (student.alerts.length === 0) {

        alertsList.innerHTML = `
            <p class="empty-message">
                No important student alerts at the moment.
            </p>
        `;

        return;
    }

    alertsList.innerHTML = student.alerts.map(alert => `

        <div class="alert-item">

            <div class="alert-icon ${alert.type}">
                ${escapeHTML(alert.icon)}
            </div>

            <div class="alert-content">

                <strong>${escapeHTML(alert.title)}</strong>

                <p>${escapeHTML(alert.message)}</p>

                <small>${escapeHTML(alert.date)}</small>

            </div>

        </div>

    `).join("");

}


// Render all student information

function renderDashboard() {

    const student = getSelectedStudent();

    if (!student) return;

    renderStudentProfile(student);

    renderSummary(student);

    renderCourses(student);

    renderAttendance(student);

    renderProgress(student);

    renderAISummary(student);

    renderAlerts(student);

}


// Display pending student link requests

function renderPendingRequests() {

    const pendingLinks = document.getElementById("pendingLinks");

    if (pendingRequests.length === 0) {

        pendingLinks.innerHTML = `
            <p class="empty-message">
                No pending requests.
            </p>
        `;

        return;
    }

    pendingLinks.innerHTML = pendingRequests.map(request => `

        <div class="pending-item">

            <div>
                <strong>${escapeHTML(request.email)}</strong>

                <p>${escapeHTML(request.relationship)}</p>
            </div>

            <span class="pending-badge">Pending</span>

        </div>

    `).join("");

}


// Handle student linking request

document.getElementById("linkStudentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const emailInput = document.getElementById(
            "studentLinkEmail"
        );

        const relationshipInput = document.getElementById(
            "relationship"
        );

        const message = document.getElementById("linkMessage");

        const email = emailInput.value.trim().toLowerCase();

        const relationship = relationshipInput.value;

        const alreadyLinked = Object.values(students).some(
            student => student.email.toLowerCase() === email
        );

        const alreadyRequested = pendingRequests.some(
            request => request.email === email
        );

        if (alreadyLinked) {

            message.textContent =
                "This student is already linked to your account.";

            message.className = "form-message error";

            return;
        }

        if (alreadyRequested) {

            message.textContent =
                "A link request for this email is already pending.";

            message.className = "form-message error";

            return;
        }

        pendingRequests.push({
            email: email,
            relationship: relationship,
            status: "Pending"
        });

        renderPendingRequests();

        message.textContent =
            "Link request submitted. Student authorization is required before access is granted.";

        message.className = "form-message success";

        this.reset();

    }
);


// Handle link removal request

document.getElementById("unlinkStudentBtn").addEventListener(
    "click",
    function() {

        const student = getSelectedStudent();

        if (!student || student.removalRequested) return;

        const confirmed = confirm(
            "Submit a request to remove the link with " +
            student.name + "?"
        );

        if (!confirmed) return;

        student.removalRequested = true;

        renderStudentProfile(student);

        const message = document.getElementById("unlinkMessage");

        message.textContent =
            "Your removal request has been submitted for review.";

        message.className = "form-message success";

    }
);


// Switch between linked students

document.getElementById("studentSelect").addEventListener(
    "change",
    function() {

        document.getElementById("unlinkMessage").textContent = "";

        renderDashboard();

    }
);


// Initialize Parent Dashboard

function initializeDashboard() {

    populateStudentSelect();

    renderDashboard();

    renderPendingRequests();

}

initializeDashboard();
