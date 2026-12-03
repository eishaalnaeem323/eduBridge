
document.addEventListener("DOMContentLoaded", function () {

    const sessionCards = [
        ...document.querySelectorAll(".session-item")
    ];

    const search = document.getElementById("sessionSearch");
    const filter = document.getElementById("statusFilter");

    const sessionContent = document.getElementById("sessionsContent");
    const classroom = document.getElementById("classroom");

    const emptyState = document.getElementById("emptyState");

    let cameraStream = null;
    let microphoneStream = null;
    let screenStream = null;

    let cameraOn = false;
    let microphoneOn = false;
    let currentSession = null;


    // Search and filter sessions
    function filterSessions() {

        const query = search.value.toLowerCase().trim();

        const selectedStatus = filter.value;

        let visibleCount = 0;

        sessionCards.forEach(card => {

            const title = card.dataset.title.toLowerCase();
            const tutor = card.dataset.tutor.toLowerCase();

            const matchesSearch =
                title.includes(query) || tutor.includes(query);

            const matchesStatus =
                !selectedStatus ||
                card.dataset.status === selectedStatus;

            const visible = matchesSearch && matchesStatus;

            card.style.display = visible ? "" : "none";

            if (visible) visibleCount++;

        });

        emptyState.hidden = visibleCount !== 0;

    }

    search.addEventListener("input", filterSessions);
    filter.addEventListener("change", filterSessions);


    // Join classroom
    document.querySelectorAll("[data-join-session]")
        .forEach(button => {

            button.addEventListener("click", function () {

                const card = button.closest(".session-item");

                currentSession = card;

                document.getElementById("roomTitle").textContent =
                    card.dataset.title;

                document.getElementById("roomTutor").textContent =
                    "Tutor: " + card.dataset.tutor;

                document.getElementById("attendanceStatus").textContent =
                    "Attendance preview: Joined";

                sessionContent.hidden = true;
                classroom.hidden = false;

                window.scrollTo(0, 0);

            });

        });


    // Upcoming session details
    document.querySelectorAll("[data-session-details]")
        .forEach(button => {

            button.addEventListener("click", function () {

                const card = button.closest(".session-item");

                alert(
                    "Session: " + card.dataset.title +
                    "\nTutor: " + card.dataset.tutor +
                    "\nStatus: " + card.dataset.status +
                    "\n\nYou can join when the session becomes available."
                );

            });

        });


    // Camera
    const cameraButton = document.getElementById("cameraButton");
    const localVideo = document.getElementById("localVideo");
    const localPlaceholder = document.getElementById("localPlaceholder");

    cameraButton.addEventListener("click", async function () {

        if (!cameraOn) {

            try {

                cameraStream = await navigator.mediaDevices.getUserMedia({
                    video: true,
                    audio: false
                });

                localVideo.srcObject = cameraStream;
                localVideo.hidden = false;
                localPlaceholder.hidden = true;

                cameraOn = true;

                cameraButton.classList.add("active");
                cameraButton.innerHTML = "<span>📷</span> Camera On";

            } catch (error) {

                alert("Camera access was not available. Please check your browser permissions.");

            }

        } else {

            cameraStream.getTracks().forEach(track => track.stop());

            cameraStream = null;
            localVideo.srcObject = null;
            localVideo.hidden = true;
            localPlaceholder.hidden = false;

            cameraOn = false;

            cameraButton.classList.remove("active");
            cameraButton.innerHTML = "<span>📷</span> Camera";

        }

    });


    // Microphone
    const micButton = document.getElementById("micButton");

    micButton.addEventListener("click", async function () {

        if (!microphoneOn) {

            try {

                microphoneStream = await navigator.mediaDevices.getUserMedia({
                    audio: true,
                    video: false
                });

                microphoneOn = true;

                micButton.classList.add("active");
                micButton.innerHTML = "<span>🎙️</span> Mic On";

            } catch (error) {

                alert("Microphone access was not available. Please check your browser permissions.");

            }

        } else {

            microphoneStream.getTracks().forEach(track => track.stop());

            microphoneStream = null;
            microphoneOn = false;

            micButton.classList.remove("active");
            micButton.innerHTML = "<span>🎙️</span> Microphone";

        }

        updateMediaStatus();

    });


    function updateMediaStatus() {

        const cameraText = cameraOn ? "Camera On" : "Camera Off";
        const micText = microphoneOn ? "Microphone On" : "Microphone Off";

        document.getElementById("mediaStatus").textContent =
            cameraText + " | " + micText +
            " (local preview only)";

    }


    // Screen sharing
    const screenButton = document.getElementById("screenButton");
    const screenVideo = document.getElementById("screenVideo");

    screenButton.addEventListener("click", async function () {

        if (screenStream) {

            stopScreenShare();

            return;

        }

        try {

            screenStream = await navigator.mediaDevices.getDisplayMedia({
                video: true
            });

            screenVideo.srcObject = screenStream;
            screenVideo.hidden = false;

            screenButton.classList.add("active");
            screenButton.innerHTML = "<span>🖥️</span> Stop Sharing";

            screenStream.getVideoTracks()[0].addEventListener(
                "ended",
                stopScreenShare
            );

        } catch (error) {

            alert("Screen sharing was cancelled or unavailable.");

        }

    });


    function stopScreenShare() {

        if (!screenStream) return;

        screenStream.getTracks().forEach(track => track.stop());

        screenStream = null;
        screenVideo.srcObject = null;
        screenVideo.hidden = true;

        screenButton.classList.remove("active");
        screenButton.innerHTML = "<span>🖥️</span> Share Screen";

    }


    // Whiteboard
    const whiteboardPanel = document.getElementById("whiteboardPanel");
    const whiteboardButton = document.getElementById("whiteboardButton");

    const canvas = document.getElementById("whiteboardCanvas");
    const ctx = canvas.getContext("2d");

    let drawing = false;

    whiteboardButton.addEventListener("click", function () {

        whiteboardPanel.hidden = !whiteboardPanel.hidden;

        whiteboardButton.classList.toggle(
            "active",
            !whiteboardPanel.hidden
        );

    });


    function getCanvasPosition(event) {

        const rect = canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) *
                (canvas.width / rect.width),

            y: (event.clientY - rect.top) *
                (canvas.height / rect.height)
        };

    }


    canvas.addEventListener("pointerdown", function (event) {

        drawing = true;

        const position = getCanvasPosition(event);

        ctx.beginPath();
        ctx.moveTo(position.x, position.y);

        canvas.setPointerCapture(event.pointerId);

    });


    canvas.addEventListener("pointermove", function (event) {

        if (!drawing) return;

        const position = getCanvasPosition(event);

        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.strokeStyle = "#173B63";

        ctx.lineTo(position.x, position.y);
        ctx.stroke();

    });


    function stopDrawing() {

        drawing = false;
        ctx.beginPath();

    }

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);


    document.getElementById("clearBoard")
        .addEventListener("click", function () {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

        });


    // File sharing preview
    const fileButton = document.getElementById("fileButton");
    const fileInput = document.getElementById("fileInput");
    const fileList = document.getElementById("fileList");

    fileButton.addEventListener("click", function () {
        fileInput.click();
    });


    fileInput.addEventListener("change", function () {

        if (!fileInput.files.length) return;

        if (fileList.children.length === 1 &&
            fileList.textContent.includes("No files")) {

            fileList.replaceChildren();

        }

        Array.from(fileInput.files).forEach(file => {

            const item = document.createElement("li");

            const size = (file.size / 1024).toFixed(1);

            item.textContent =
                "📎 " + file.name + " (" + size + " KB)";

            fileList.appendChild(item);

        });

        fileInput.value = "";

    });


    // Chat
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const messageText = chatInput.value.trim();

        if (!messageText) return;

        const message = document.createElement("div");

        message.className = "message sent";

        const name = document.createElement("strong");
        name.textContent = "You";

        const paragraph = document.createElement("p");
        paragraph.textContent = messageText;

        const time = document.createElement("small");
        time.textContent = "Local preview";

        message.append(name, paragraph, time);

        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        chatInput.value = "";

    });


    // Leave classroom
    document.getElementById("leaveRoom")
        .addEventListener("click", function () {

            const confirmed = confirm(
                "Are you sure you want to leave this classroom?"
            );

            if (!confirmed) return;

            stopAllMedia();

            classroom.hidden = true;
            sessionContent.hidden = false;

            // Show sample session summary
            document.getElementById("summaryPreview").hidden = false;

            window.scrollTo(0, 0);

        });


    function stopAllMedia() {

        if (cameraStream) {
            cameraStream.getTracks().forEach(track => track.stop());
            cameraStream = null;
        }

        if (microphoneStream) {
            microphoneStream.getTracks().forEach(track => track.stop());
            microphoneStream = null;
        }

        stopScreenShare();

        cameraOn = false;
        microphoneOn = false;

        localVideo.srcObject = null;
        localVideo.hidden = true;
        localPlaceholder.hidden = false;

        cameraButton.classList.remove("active");
        cameraButton.innerHTML = "<span>📷</span> Camera";

        micButton.classList.remove("active");
        micButton.innerHTML = "<span>🎙️</span> Microphone";

        updateMediaStatus();

    }


    console.log("EduBridge Live Sessions Module loaded successfully.");

});
