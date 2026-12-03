
// EduBridge - Student Payment Management

// Sample transactions for frontend demonstration.
// These are not real payment records.

let transactions = [
    {
        id: "EB-1042",
        service: "Data Structures Course",
        tutor: "Sara Khan",
        date: "2026-11-28",
        amount: 3500,
        paymentStatus: "Successful",
        escrowStatus: "Held",
        method: "Card",
        refundStatus: ""
    },
    {
        id: "EB-1039",
        service: "Algebra Live Session",
        tutor: "Ali Muhammad",
        date: "2026-11-25",
        amount: 1500,
        paymentStatus: "Successful",
        escrowStatus: "Released",
        method: "Bank Transfer",
        refundStatus: ""
    },
    {
        id: "EB-1035",
        service: "Assignment Review",
        tutor: "Hassan Ahmed",
        date: "2026-11-22",
        amount: 800,
        paymentStatus: "Pending",
        escrowStatus: "Not Applicable",
        method: "Digital Wallet",
        refundStatus: ""
    },
    {
        id: "EB-1028",
        service: "Web Development Course",
        tutor: "Sara Khan",
        date: "2026-11-18",
        amount: 4200,
        paymentStatus: "Successful",
        escrowStatus: "Released",
        method: "Card",
        refundStatus: "Requested"
    },
    {
        id: "EB-1021",
        service: "Physics Live Session",
        tutor: "Hassan Ahmed",
        date: "2026-11-15",
        amount: 1200,
        paymentStatus: "Failed",
        escrowStatus: "Not Applicable",
        method: "Card",
        refundStatus: ""
    }
];


// Format currency

function formatCurrency(amount) {
    return "Rs. " + Number(amount).toLocaleString("en-PK");
}


// Format date

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// Safely display text entered by users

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


// Update Summary Cards

function updateSummary() {

    const successfulPayments = transactions.filter(
        item => item.paymentStatus === "Successful"
    );

    const totalPaid = successfulPayments.reduce(
        (total, item) => total + item.amount, 0
    );

    const pendingCount = transactions.filter(
        item => item.paymentStatus === "Pending"
    ).length;

    const escrowTotal = successfulPayments
        .filter(item => item.escrowStatus === "Held")
        .reduce((total, item) => total + item.amount, 0);

    const refundCount = transactions.filter(
        item => item.refundStatus === "Requested"
    ).length;

    document.getElementById("totalPaid").textContent =
        formatCurrency(totalPaid);

    document.getElementById("pendingPayments").textContent =
        pendingCount;

    document.getElementById("escrowHeld").textContent =
        formatCurrency(escrowTotal);

    document.getElementById("refundRequests").textContent =
        refundCount;
}


// Get CSS class for payment status

function getPaymentClass(status) {

    return status.toLowerCase();
}


// Get CSS class for escrow status

function getEscrowClass(status) {

    if (status === "Held") return "held";

    if (status === "Released") return "released";

    return "not-applicable";
}


// Display Transactions

function renderTransactions() {

    const tableBody = document.getElementById("transactionsBody");

    const searchValue = document.getElementById(
        "transactionSearch"
    ).value.toLowerCase();

    const selectedStatus = document.getElementById(
        "statusFilter"
    ).value;

    const filteredTransactions = transactions.filter(item => {

        const matchesSearch =
            item.id.toLowerCase().includes(searchValue) ||
            item.service.toLowerCase().includes(searchValue) ||
            item.tutor.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "All" ||
            item.paymentStatus === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    tableBody.innerHTML = "";

    document.getElementById("emptyState").hidden =
        filteredTransactions.length !== 0;

    filteredTransactions.forEach(item => {

        let actionHTML = "";

        if (
            item.paymentStatus === "Successful" &&
            !item.refundStatus
        ) {
            actionHTML = `
                <button class="action-button"
                    data-refund-id="${escapeHTML(item.id)}">
                    Request Refund
                </button>
            `;
        } else if (item.refundStatus === "Requested") {

            actionHTML = `
                <button class="action-button" disabled>
                    Refund Requested
                </button>
            `;

        } else {
            actionHTML = `<span>—</span>`;
        }

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(item.id)}</td>

            <td>
                <strong>${escapeHTML(item.service)}</strong>
                <br>
                <small>With ${escapeHTML(item.tutor)}</small>
            </td>

            <td>${formatDate(item.date)}</td>

            <td>${formatCurrency(item.amount)}</td>

            <td>
                <span class="status ${getPaymentClass(item.paymentStatus)}">
                    ${escapeHTML(item.paymentStatus)}
                </span>
            </td>

            <td>
                <span class="status ${getEscrowClass(item.escrowStatus)}">
                    ${escapeHTML(item.escrowStatus)}
                </span>
            </td>

            <td>${actionHTML}</td>
        `;

        tableBody.appendChild(row);
    });
}


// Display Refund Requests

function renderRefunds() {

    const refundList = document.getElementById("refundList");

    const requests = transactions.filter(
        item => item.refundStatus === "Requested"
    );

    if (requests.length === 0) {

        refundList.innerHTML = `
            <p class="empty-refund">
                No refund requests yet.
            </p>
        `;

        return;
    }

    refundList.innerHTML = requests.map(item => `

        <div class="refund-item">

            <div>
                <strong>${escapeHTML(item.service)}</strong>
                <p>
                    Transaction: ${escapeHTML(item.id)}
                    | ${formatCurrency(item.amount)}
                </p>
            </div>

            <span class="status pending">
                Request Pending
            </span>

        </div>

    `).join("");
}


// Handle Payment Form

document.getElementById("paymentForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const serviceType =
            document.getElementById("serviceType").value;

        const serviceName =
            document.getElementById("serviceName").value.trim();

        const tutorName =
            document.getElementById("tutorName").value.trim();

        const amount = Number(
            document.getElementById("paymentAmount").value
        );

        const paymentMethod =
            document.getElementById("paymentMethod").value;

        const message =
            document.getElementById("paymentMessage");

        if (
            !serviceType ||
            !serviceName ||
            !tutorName ||
            !paymentMethod ||
            !Number.isFinite(amount) ||
            amount <= 0
        ) {

            message.textContent = "Please enter valid payment details.";
            return;
        }

        const newTransaction = {

            id: "EB-" + Date.now().toString().slice(-6),

            service: serviceType + ": " + serviceName,

            tutor: tutorName,

            date: new Date().toISOString().split("T")[0],

            amount: amount,

            paymentStatus: "Pending",

            escrowStatus: "Not Applicable",

            method: paymentMethod,

            refundStatus: ""
        };

        // Add transaction to demonstration data

        transactions.unshift(newTransaction);

        updateSummary();

        renderTransactions();

        renderRefunds();

        message.textContent =
            "Demo payment request added successfully. No money has been charged.";

        this.reset();

    }
);


// Handle Refund Requests

document.getElementById("transactionsBody").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("[data-refund-id]");

        if (!button) return;

        const transactionId = button.dataset.refundId;

        const transaction = transactions.find(
            item => item.id === transactionId
        );

        if (!transaction || transaction.refundStatus) return;

        const confirmation = confirm(
            "Are you sure you want to request a refund for " +
            transactionId + "?"
        );

        if (!confirmation) return;

        transaction.refundStatus = "Requested";

        updateSummary();

        renderTransactions();

        renderRefunds();

        document.getElementById("paymentMessage").textContent =
            "Demo refund request submitted successfully.";

    }
);


// Search Transactions

document.getElementById("transactionSearch").addEventListener(
    "input",
    renderTransactions
);


// Filter Transactions

document.getElementById("statusFilter").addEventListener(
    "change",
    renderTransactions
);


// Initialize Dashboard

function initializePayments() {

    updateSummary();

    renderTransactions();

    renderRefunds();

}

initializePayments();
