
// ==========================================
// SOCIALCALENDAR AI - MAIN JAVASCRIPT
// ==========================================

let generatedPosts = [];

// DOM ELEMENTS
const calendarForm = document.getElementById("calendarForm");
const generateBtn = document.getElementById("generateBtn");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
const calendarResults = document.getElementById("calendarResults");
const downloadBtn = document.getElementById("downloadBtn");

// ==========================================
// GENERATE CONTENT CALENDAR USING GEMINI
// ==========================================

calendarForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const platform = document.getElementById("platform").value;
    const niche = document.getElementById("niche").value.trim();
    const audience = document.getElementById("audience").value.trim();
    const goal = document.getElementById("goal").value;
    const duration = document.getElementById("duration").value;
    const postsPerWeek = document.getElementById("postsPerWeek").value;

    if (!niche) {
        errorMessage.textContent = "Please enter your business niche.";
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating Your Calendar...";
    loadingMessage.textContent = "✦ Gemini AI is creating your content strategy. Please wait...";
    errorMessage.textContent = "";

    calendarResults.innerHTML = `
        <div class="empty-state">
            <div>✨</div>
            <h3>Creating your content calendar...</h3>
            <p>Our AI is preparing creative content ideas for you.</p>
        </div>
    `;

    try {
        const response = await fetch("/api/generate-calendar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                platform,
                niche,
                audience,
                goal,
                duration,
                postsPerWeek
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.error || "Calendar generation failed.");
        }

        if (!Array.isArray(result.calendar)) {
            throw new Error("Invalid calendar response from AI.");
        }

        generatedPosts = result.calendar.map((post, index) => ({
            id: Date.now() + index,
            day: post.day || `Day ${index + 1}`,
            platform: post.platform || platform,
            contentType: post.contentType || "Post",
            topic: post.topic || "Social Media Content",
            caption: post.caption || "",
            hashtags: Array.isArray(post.hashtags)
                ? post.hashtags
                : [],
            bestTime: post.bestTime || "6:00 PM",
            status: post.status || "Planned"
        }));

        displayCalendar();
        updateStatistics();

        loadingMessage.textContent = "✓ Your content calendar was generated successfully!";

    } catch (error) {
        console.error("Generation error:", error);

        errorMessage.textContent = error.message;

        calendarResults.innerHTML = `
            <div class="empty-state">
                <div>⚠️</div>
                <h3>Unable to generate calendar</h3>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;

    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "✦ Generate My Content Calendar";
    }
});

// ==========================================
// DISPLAY GENERATED CALENDAR
// ==========================================

function displayCalendar() {

    if (generatedPosts.length === 0) {
        calendarResults.innerHTML = `
            <div class="empty-state">
                <div>📅</div>
                <h3>No posts available</h3>
                <p>Generate your first content calendar.</p>
            </div>
        `;
        return;
    }

    calendarResults.innerHTML = `
        <div class="post-grid">
            ${generatedPosts.map(post => `
                <article class="post-card">

                    <div class="post-top">
                        <span class="post-day">
                            ${escapeHTML(post.day)}
                        </span>

                        <span class="post-status">
                            ${escapeHTML(post.status)}
                        </span>
                    </div>

                    <h3>${escapeHTML(post.topic)}</h3>

                    <div class="post-meta">
                        ${escapeHTML(post.platform)}
                        · ${escapeHTML(post.contentType)}
                        · ${escapeHTML(post.bestTime)}
                    </div>

                    <p>${escapeHTML(post.caption)}</p>

                    <p class="hashtags">
                        ${post.hashtags.map(tag =>
                            escapeHTML(tag)
                        ).join(" ")}
                    </p>

                    <div class="post-actions">
                        <button onclick="copyCaption(${post.id})">
                            Copy
                        </button>

                        <button onclick="editPost(${post.id})">
                            Edit
                        </button>

                        <button onclick="deletePost(${post.id})">
                            Delete
                        </button>
                    </div>

                </article>
            `).join("")}
        </div>
    `;
}

// ==========================================
// ESCAPE HTML FOR SAFE DISPLAY
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

// ==========================================
// UPDATE DASHBOARD STATISTICS
// ==========================================

function updateStatistics() {

    document.getElementById("totalPosts").textContent =
        generatedPosts.length;

    document.getElementById("aiPosts").textContent =
        generatedPosts.length;

    document.getElementById("plannedPosts").textContent =
        generatedPosts.filter(post =>
            post.status.toLowerCase() === "planned"
        ).length;
}

// ==========================================
// COPY CAPTION
// ==========================================

async function copyCaption(id) {

    const post = generatedPosts.find(item => item.id === id);

    if (!post) return;

    const text = `${post.caption}\n\n${post.hashtags.join(" ")}`;

    try {
        await navigator.clipboard.writeText(text);
        alert("Caption copied successfully!");
    } catch (error) {
        alert("Unable to copy caption. Please try again.");
    }
}

// ==========================================
// EDIT POST
// ==========================================

function editPost(id) {

    const post = generatedPosts.find(item => item.id === id);

    if (!post) return;

    const updatedCaption = prompt(
        "Edit your caption:",
        post.caption
    );

    if (updatedCaption === null) return;

    if (!updatedCaption.trim()) {
        alert("Caption cannot be empty.");
        return;
    }

    post.caption = updatedCaption.trim();

    displayCalendar();
}

// ==========================================
// DELETE POST
// ==========================================

function deletePost(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    generatedPosts = generatedPosts.filter(
        post => post.id !== id
    );

    displayCalendar();
    updateStatistics();
}

// ==========================================
// DOWNLOAD CALENDAR AS CSV
// ==========================================

downloadBtn.addEventListener("click", function () {

    if (generatedPosts.length === 0) {
        alert("Please generate a content calendar first.");
        return;
    }

    const headers = [
        "Day",
        "Platform",
        "Content Type",
        "Topic",
        "Caption",
        "Hashtags",
        "Best Time",
        "Status"
    ];

    const rows = generatedPosts.map(post => [
        post.day,
        post.platform,
        post.contentType,
        post.topic,
        post.caption,
        post.hashtags.join(" "),
        post.bestTime,
        post.status
    ]);

    function escapeCSV(value) {
        return `"${String(value ?? "").replace(/"/g, '""')}"`;
    }

    const csvContent = [
        headers,
        ...rows
    ].map(row =>
        row.map(escapeCSV).join(",")
    ).join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SocialCalendar-AI-Content-Calendar.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
});

// ==========================================
// INITIAL DASHBOARD
// ==========================================

updateStatistics();

console.log("SocialCalendar AI JavaScript loaded successfully!");
