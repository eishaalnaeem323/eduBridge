
// EduBridge - Administration and Moderation
// Frontend demonstration for FR-70 to FR-76.


// ==========================================
// 1. USER ACCOUNT DATA
// ==========================================

const users = [

    {
        id: "EB-001",
        name: "Ayesha Khan",
        email: "ayesha@example.com",
        role: "Student",
        status: "Active"
    },

    {
        id: "EB-002",
        name: "Ali Muhammad",
        email: "ali@example.com",
        role: "Tutor",
        status: "Active"
    },

    {
        id: "EB-003",
        name: "Sara Khan",
        email: "sara@example.com",
        role: "Tutor",
        status: "Active"
    },

    {
        id: "EB-004",
        name: "Hamza Ali",
        email: "hamza@example.com",
        role: "Student",
        status: "Suspended"
    },

    {
        id: "EB-005",
        name: "Fatima Ahmed",
        email: "fatima@example.com",
        role: "Parent",
        status: "Active"
    },

    {
        id: "EB-006",
        name: "Hassan Ahmed",
        email: "hassan@example.com",
        role: "Tutor",
        status: "Active"
    },

    {
        id: "EB-007",
        name: "Admin User",
        email: "admin@edubridge.com",
        role: "Administrator",
        status: "Active"
    }

];


// ==========================================
// 2. TUTOR VERIFICATION DATA
// ==========================================

const verifications = [

    {
        id: "VR-101",
        name: "Usman Tariq",
        subject: "Mathematics",
        qualification: "MSc Mathematics",
        document: "Degree Certificate.pdf",
        status: "Pending"
    },

    {
        id: "VR-102",
        name: "Amina Yusuf",
        subject: "English",
        qualification: "MA English",
        document: "Qualification.pdf",
        status: "Pending"
    },

    {
        id: "VR-103",
        name: "Bilal Ahmed",
        subject: "Computer Science",
        qualification: "BS Computer Science",
        document: "Academic Record.pdf",
        status: "Pending"
    },

    {
        id: "VR-104",
        name: "Maryam Noor",
        subject: "Physics",
        qualification: "MSc Physics",
        document: "Degree.pdf",
        status: "Approved"
    }

];


// ==========================================
// 3. REPORTED CONTENT DATA
// ==========================================

const reports = [

    {
        id: "RP-201",
        reporter: "Ayesha Khan",
        reportedUser: "Unknown User",
        type: "Inappropriate Post",
        content: "Sample reported community post for administrator review.",
        reason: "Inappropriate language",
        status: "Open"
    },

    {
        id: "RP-202",
        reporter: "Hamza Ali",
        reportedUser: "Sample Tutor",
        type: "Misleading Information",
        content: "Sample tutor post containing information that needs verification.",
        reason: "Potentially misleading content",
        status: "Open"
    },

    {
        id: "RP-203",
        reporter: "Fatima Ahmed",
        reportedUser: "Sample Student",
        type: "Spam",
        content: "Sample repeated promotional content.",
        reason: "Repeated unwanted posts",
        status: "Open"
    }

];


// ==========================================
// 4. PAYMENT DISPUTES DATA
// ==========================================

const disputes = [

    {
        id: "DS-301",
        transaction: "EB-1042",
        reportedBy: "Ayesha Khan",
        issue: "Service not completed",
        amount: 3500,
        status: "Open"
    },

    {
        id: "DS-302",
        transaction: "EB-1039",
        reportedBy: "Hamza Ali",
        issue: "Incorrect payment amount",
        amount: 1500,
        status: "Open"
    },

    {
        id: "DS-303",
        transaction: "EB-1028",
        reportedBy: "Fatima Ahmed",
        issue: "Refund not received",
        amount: 4200,
        status: "Resolved"
    }

];


// ==========================================
// 5. TRANSACTION DATA
// ==========================================

const transactions = [

    {
        id: "EB-1042",
        user: "Ayesha Khan",
        service: "Mathematics Course",
        date: "2026-11-28",
        amount: 3500,
        status: "Successful"
    },

    {
        id: "EB-1039",
        user: "Hamza Ali",
        service: "Live Tutoring Session",
        date: "2026-11-25",
        amount: 1500,
        status: "Successful"
    },

    {
        id: "EB-1035",
        user: "Fatima Ahmed",
        service: "Assignment Review",
        date: "2026-11-22",
        amount: 800,
        status: "Pending"
    },

    {
        id: "EB-1028",
        user: "Ayesha Khan",
        service: "Web Development Course",
        date: "2026-11-18",
        amount: 4200,
        status: "Refunded"
    },

    {
        id: "EB-1021",
        user: "Hamza Ali",
        service: "Physics Session",
        date: "2026-11-15",
        amount: 1200,
        status: "Failed"
    }

];


// ==========================================
// 6. COURSE ANALYTICS DATA
// ==========================================

const courseAnalytics = [

    {
        name: "Mathematics",
        enrollments: 85
    },

    {
        name: "Computer Science",
        enrollments: 72
    },

    {
        name: "Physics",
        enrollments: 58
    },

    {
        name: "English",
        enrollments: 46
    }

];


// ==========================================
// 7. AUDIT LOG DATA
// ==========================================

let auditLogs = [

    {
        id: "LOG-001",
        administrator: "Administrator",
        action: "Dashboard Accessed",
        record: "Admin Dashboard",
        date: "02 Dec 2026, 09:00 PM"
    },

    {
        id: "LOG-002",
        administrator: "Administrator",
        action: "Verification Reviewed",
        record: "VR-104",
        date: "02 Dec 2026, 09:10 PM"
    },

    {
        id: "LOG-003",
        administrator: "Administrator",
        action: "Transaction Monitored",
        record: "EB-1042",
        date: "02 Dec 2026, 09:15 PM"
    }

];


// ==========================================
// 8. HELPER FUNCTIONS
// ==========================================

// Escape displayed text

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


// Format date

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


// Generate CSS class from status

function getStatusClass(status) {

    return status.toLowerCase().replace(/\s+/g, "-");

}


// ==========================================
// 9. AUDIT LOGGING
// ==========================================

function addAuditLog(action, record) {

    const now = new Date();

    const date = now.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const newLog = {

        id: "LOG-" + String(Date.now()).slice(-6),

        administrator: "Administrator",

        action: action,

        record: record,

        date: date + ", " + time

    };

    auditLogs.unshift(newLog);

    renderAuditLogs();

}


// ==========================================
// 10. DASHBOARD SUMMARY
// ==========================================

function renderSummary() {

    document.getElementById("totalUsers").textContent =
        users.length;

    document.getElementById("pendingVerifications").textContent =
        verifications.filter(
            item => item.status === "Pending"
        ).length;

    document.getElementById("openReports").textContent =
        reports.filter(
            item => item.status === "Open"
        ).length;

    document.getElementById("openDisputes").textContent =
        disputes.filter(
            item => item.status === "Open"
        ).length;

}


// ==========================================
// 11. USER MANAGEMENT
// ==========================================

function renderUsers() {

    const search = document.getElementById(
        "userSearch"
    ).value.toLowerCase();

    const role = document.getElementById(
        "roleFilter"
    ).value;

    const status = document.getElementById(
        "userStatusFilter"
    ).value;

    const filteredUsers = users.filter(user => {

        const matchesSearch =
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search) ||
            user.id.toLowerCase().includes(search);

        const matchesRole =
            role === "All" || user.role === role;

        const matchesStatus =
            status === "All" || user.status === status;

        return matchesSearch && matchesRole && matchesStatus;

    });

    const table = document.getElementById("usersTable");

    document.getElementById("userEmpty").hidden =
        filteredUsers.length !== 0;

    table.innerHTML = filteredUsers.map(user => {

        const action = user.role === "Administrator"
            ? `<span>Protected Account</span>`
            : `
                <button
                    class="action-button"
                    data-user-id="${escapeHTML(user.id)}">

                    ${user.status === "Active" ? "Suspend" : "Activate"}

                </button>
            `;

        return `

            <tr>

                <td>${escapeHTML(user.id)}</td>

                <td><strong>${escapeHTML(user.name)}</strong></td>

                <td>${escapeHTML(user.email)}</td>

                <td>${escapeHTML(user.role)}</td>

                <td>
                    <span class="status ${getStatusClass(user.status)}">
                        ${escapeHTML(user.status)}
                    </span>
                </td>

                <td>${action}</td>

            </tr>

        `;

    }).join("");

}


// User search and filters

document.getElementById("userSearch").addEventListener(
    "input",
    renderUsers
);

document.getElementById("roleFilter").addEventListener(
    "change",
    renderUsers
);

document.getElementById("userStatusFilter").addEventListener(
    "change",
    renderUsers
);


// User status management

document.getElementById("usersTable").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-user-id]");

        if (!button) return;

        const user = users.find(
            item => item.id === button.dataset.userId
        );

        if (!user || user.role === "Administrator") return;

        const newStatus =
            user.status === "Active" ? "Suspended" : "Active";

        const confirmed = confirm(
            "Are you sure you want to change " +
            user.name + "'s account status to " +
            newStatus + "?"
        );

        if (!confirmed) return;

        user.status = newStatus;

        addAuditLog(
            "User Account " + newStatus,
            user.id
        );

        renderUsers();

        renderSummary();

        renderAnalytics();

    }
);


// ==========================================
// 12. TUTOR VERIFICATION
// ==========================================

function renderVerifications() {

    const table = document.getElementById(
        "verificationTable"
    );

    table.innerHTML = verifications.map(tutor => {

        let actions = "—";

        if (
            tutor.status === "Pending" ||
            tutor.status === "More Info Requested"
        ) {

            actions = `

                <button
                    class="action-button approve"
                    data-verification-action="approve"
                    data-verification-id="${tutor.id}">
                    Approve
                </button>

                <button
                    class="action-button reject"
                    data-verification-action="reject"
                    data-verification-id="${tutor.id}">
                    Reject
                </button>

                <button
                    class="action-button"
                    data-verification-action="request"
                    data-verification-id="${tutor.id}">
                    Request Info
                </button>

            `;

        }

        return `

            <tr>

                <td><strong>${escapeHTML(tutor.name)}</strong></td>

                <td>${escapeHTML(tutor.subject)}</td>

                <td>${escapeHTML(tutor.qualification)}</td>

                <td>${escapeHTML(tutor.document)}</td>

                <td>
                    <span class="status ${getStatusClass(tutor.status)}">
                        ${escapeHTML(tutor.status)}
                    </span>
                </td>

                <td>${actions}</td>

            </tr>

        `;

    }).join("");

}


// Handle verification decisions

document.getElementById("verificationTable").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest(
            "[data-verification-action]"
        );

        if (!button) return;

        const id = button.dataset.verificationId;

        const action = button.dataset.verificationAction;

        const tutor = verifications.find(
            item => item.id === id
        );

        if (!tutor) return;

        let newStatus = "";

        if (action === "approve") {

            newStatus = "Approved";

        } else if (action === "reject") {

            newStatus = "Rejected";

        } else if (action === "request") {

            newStatus = "More Info Requested";

        }

        const confirmed = confirm(
            "Update verification status for " +
            tutor.name + " to " + newStatus + "?"
        );

        if (!confirmed) return;

        tutor.status = newStatus;

        addAuditLog(
            "Tutor Verification: " + newStatus,
            tutor.id
        );

        renderVerifications();

        renderSummary();

        alert(
            "Verification status updated successfully. " +
            "A notification would be sent to the tutor after backend integration."
        );

    }
);


// ==========================================
// 13. CONTENT MODERATION
// ==========================================

function renderReports() {

    const reportsList = document.getElementById(
        "reportsList"
    );

    reportsList.innerHTML = reports.map(report => {

        let actions = "No further action required.";

        if (report.status === "Open") {

            actions = `

                <button
                    class="action-button resolve"
                    data-report-action="resolve"
                    data-report-id="${report.id}">
                    Resolve
                </button>

                <button
                    class="action-button reject"
                    data-report-action="dismiss"
                    data-report-id="${report.id}">
                    Dismiss Report
                </button>

            `;

        }

        return `

            <div class="report-card">

                <div class="report-header">

                    <div>
                        <h3>${escapeHTML(report.type)}</h3>

                        <p>
                            Report ID: ${escapeHTML(report.id)}
                            | Reported by: ${escapeHTML(report.reporter)}
                        </p>
                    </div>

                    <span class="status ${getStatusClass(report.status)}">
                        ${escapeHTML(report.status)}
                    </span>

                </div>

                <div class="report-content">
                    ${escapeHTML(report.content)}
                </div>

                <p class="report-reason">
                    <strong>Reported User:</strong>
                    ${escapeHTML(report.reportedUser)}
                    <br>
                    <strong>Reason:</strong>
                    ${escapeHTML(report.reason)}
                </p>

                <div class="report-actions">
                    ${actions}
                </div>

            </div>

        `;

    }).join("");

}


// Handle report decisions

document.getElementById("reportsList").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest(
            "[data-report-action]"
        );

        if (!button) return;

        const report = reports.find(
            item => item.id === button.dataset.reportId
        );

        if (!report || report.status !== "Open") return;

        const action = button.dataset.reportAction;

        const newStatus =
            action === "resolve" ? "Resolved" : "Dismissed";

        const confirmed = confirm(
            "Are you sure you want to mark " +
            report.id + " as " + newStatus + "?"
        );

        if (!confirmed) return;

        report.status = newStatus;

        addAuditLog(
            "Content Report " + newStatus,
            report.id
        );

        renderReports();

        renderSummary();

    }
);


// ==========================================
// 14. DISPUTE MANAGEMENT
// ==========================================

function renderDisputes() {

    const table = document.getElementById(
        "disputesTable"
    );

    table.innerHTML = disputes.map(dispute => {

        const action = dispute.status === "Open"
            ? `
                <button
                    class="action-button resolve"
                    data-dispute-id="${dispute.id}">
                    Mark Resolved
                </button>
            `
            : `<span>Completed</span>`;

        return `

            <tr>

                <td><strong>${escapeHTML(dispute.id)}</strong></td>

                <td>${escapeHTML(dispute.transaction)}</td>

                <td>${escapeHTML(dispute.reportedBy)}</td>

                <td>${escapeHTML(dispute.issue)}</td>

                <td>${formatCurrency(dispute.amount)}</td>

                <td>
                    <span class="status ${getStatusClass(dispute.status)}">
                        ${escapeHTML(dispute.status)}
                    </span>
                </td>

                <td>${action}</td>

            </tr>

        `;

    }).join("");

}


// Resolve dispute

document.getElementById("disputesTable").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-dispute-id]");

        if (!button) return;

        const dispute = disputes.find(
            item => item.id === button.dataset.disputeId
        );

        if (!dispute || dispute.status !== "Open") return;

        const confirmed = confirm(
            "Mark dispute " + dispute.id + " as resolved?"
        );

        if (!confirmed) return;

        dispute.status = "Resolved";

        addAuditLog(
            "Payment Dispute Resolved",
            dispute.id
        );

        renderDisputes();

        renderSummary();

    }
);


// ==========================================
// 15. TRANSACTION MONITORING
// ==========================================

function renderTransactions() {

    const search = document.getElementById(
        "transactionSearch"
    ).value.toLowerCase();

    const selectedStatus = document.getElementById(
        "transactionFilter"
    ).value;

    const filtered = transactions.filter(transaction => {

        const matchesSearch =
            transaction.id.toLowerCase().includes(search) ||
            transaction.user.toLowerCase().includes(search);

        const matchesStatus =
            selectedStatus === "All" ||
            transaction.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    const table = document.getElementById(
        "transactionsTable"
    );

    table.innerHTML = filtered.map(transaction => `

        <tr>

            <td><strong>${escapeHTML(transaction.id)}</strong></td>

            <td>${escapeHTML(transaction.user)}</td>

            <td>${escapeHTML(transaction.service)}</td>

            <td>${formatDate(transaction.date)}</td>

            <td>${formatCurrency(transaction.amount)}</td>

            <td>
                <span class="status ${getStatusClass(transaction.status)}">
                    ${escapeHTML(transaction.status)}
                </span>
            </td>

        </tr>

    `).join("");

    if (filtered.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6">No matching transactions found.</td>
            </tr>
        `;

    }

}


document.getElementById("transactionSearch").addEventListener(
    "input",
    renderTransactions
);

document.getElementById("transactionFilter").addEventListener(
    "change",
    renderTransactions
);


// ==========================================
// 16. PLATFORM ANALYTICS
// ==========================================

function renderAnalytics() {

    const studentCount = users.filter(
        user => user.role === "Student"
    ).length;

    const tutorCount = users.filter(
        user => user.role === "Tutor"
    ).length;

    const successfulPayments = transactions.filter(
        transaction => transaction.status === "Successful"
    ).length;

    document.getElementById("studentAnalytics").textContent =
        studentCount;

    document.getElementById("tutorAnalytics").textContent =
        tutorCount;

    document.getElementById("courseAnalytics").textContent =
        courseAnalytics.length;

    document.getElementById("paymentAnalytics").textContent =
        successfulPayments;


    // Course enrollment chart

    const totalEnrollments = courseAnalytics.reduce(
        (total, course) => total + course.enrollments,
        0
    );

    document.getElementById("courseChart").innerHTML =
        courseAnalytics.map(course => {

            const percentage = Math.round(
                (course.enrollments / totalEnrollments) * 100
            );

            return `

                <div class="chart-row">

                    <strong>${escapeHTML(course.name)}</strong>

                    <div class="chart-track">

                        <div
                            class="chart-fill"
                            style="width: ${percentage}%">
                        </div>

                    </div>

                    <span>${course.enrollments}</span>

                </div>

            `;

        }).join("");

}


// ==========================================
// 17. AUDIT LOG DISPLAY
// ==========================================

function renderAuditLogs() {

    const table = document.getElementById("auditTable");

    table.innerHTML = auditLogs.map(log => `

        <tr>

            <td><strong>${escapeHTML(log.id)}</strong></td>

            <td>${escapeHTML(log.administrator)}</td>

            <td>${escapeHTML(log.action)}</td>

            <td>${escapeHTML(log.record)}</td>

            <td>${escapeHTML(log.date)}</td>

        </tr>

    `).join("");

}


// ==========================================
// 18. INITIALIZE ADMIN DASHBOARD
// ==========================================

function initializeAdminDashboard() {

    renderSummary();

    renderUsers();

    renderVerifications();

    renderReports();

    renderDisputes();

    renderTransactions();

    renderAnalytics();

    renderAuditLogs();

}


// Start dashboard

initializeAdminDashboard();
