
// EduBridge - Community and Q&A
// Frontend demonstration for UC-11.


// ==========================================
// 1. SAMPLE COMMUNITY POSTS
// ==========================================

const samplePosts = [

    {
        id: "POST-101",
        author: "Ayesha Khan",
        role: "Student",
        type: "Question",
        category: "Mathematics",
        title: "How can I improve my understanding of Calculus?",
        description: "I am currently studying differentiation and integration. I understand the basic formulas, but I find it difficult to solve application-based questions. Can someone suggest a good way to practice?",
        votes: 12,
        voted: false,
        badge: "Active Learner",
        createdAt: Date.now() - 86400000,
        expanded: false,

        answers: [
            {
                author: "Ali Muhammad",
                role: "Tutor",
                text: "Start by understanding the concepts behind each formula. Practice basic examples first and then gradually move towards application-based problems."
            },
            {
                author: "Sara Khan",
                role: "Student",
                text: "Solving previous examination questions also helped me a lot. Try practicing a few questions every day."
            }
        ],

        comments: [
            {
                author: "Ayesha Khan",
                role: "Student",
                text: "Thank you! I will try this approach."
            }
        ]
    },


    {
        id: "POST-102",
        author: "Ali Muhammad",
        role: "Tutor",
        type: "Discussion",
        category: "Computer Science",
        title: "Why is learning Data Structures important?",
        description: "Data Structures help programmers organize and manage information efficiently. Which data structure do you find most useful in real-world programming?",
        votes: 18,
        voted: false,
        badge: "Helpful Tutor",
        createdAt: Date.now() - 172800000,
        expanded: false,

        answers: [
            {
                author: "Hassan Ahmed",
                role: "Student",
                text: "Arrays and linked lists are useful starting points because they help us understand how data is stored and accessed."
            }
        ],

        comments: [
            {
                author: "Sara Khan",
                role: "Student",
                text: "I think trees are also very important for searching and organizing data."
            }
        ]
    },


    {
        id: "POST-103",
        author: "Sara Khan",
        role: "Student",
        type: "Question",
        category: "Physics",
        title: "What is the easiest way to understand Newton's Laws?",
        description: "I am having trouble connecting Newton's three laws with everyday examples. Can a tutor explain them with some practical examples?",
        votes: 8,
        voted: false,
        badge: "",
        createdAt: Date.now() - 259200000,
        expanded: false,

        answers: [
            {
                author: "Hassan Ahmed",
                role: "Tutor",
                text: "Think about pushing a shopping cart, a ball rolling on the ground and the reaction you feel when jumping. These everyday situations demonstrate the three laws."
            }
        ],

        comments: []
    },


    {
        id: "POST-104",
        author: "Hassan Ahmed",
        role: "Tutor",
        type: "Discussion",
        category: "Study Tips",
        title: "What makes an effective study routine?",
        description: "A good study routine should include realistic goals, regular practice and sufficient breaks. What methods do students use to stay consistent with their studies?",
        votes: 15,
        voted: false,
        badge: "Helpful Tutor",
        createdAt: Date.now() - 345600000,
        expanded: false,

        answers: [
            {
                author: "Ayesha Khan",
                role: "Student",
                text: "I use a daily timetable and divide difficult topics into smaller tasks. It helps me stay organized."
            }
        ],

        comments: []
    }

];


// ==========================================
// 2. LOCAL DEMO DATA STORAGE
// ==========================================

const STORAGE_KEY = "edubridge_community_posts_v1";

function loadPosts() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        return saved ? JSON.parse(saved) : null;

    } catch (error) {

        return null;

    }

}


let posts = loadPosts();

if (!Array.isArray(posts)) {
    posts = samplePosts;
}


function savePosts() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(posts)
        );

    } catch (error) {

        console.warn("Community data could not be saved locally.");

    }

}


// ==========================================
// 3. HELPER FUNCTIONS
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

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


function getInitials(name) {

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0).toUpperCase())
        .join("");

}


function formatDate(timestamp) {

    return new Date(timestamp).toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


function getCurrentAuthor() {

    return {
        name: document.getElementById("authorName").value.trim(),
        role: document.getElementById("authorRole").value
    };

}


// ==========================================
// 4. RENDER COMMUNITY POSTS
// ==========================================

function renderFeed() {

    const feed = document.getElementById("postFeed");

    const search = document.getElementById(
        "searchPosts"
    ).value.toLowerCase().trim();

    const category = document.getElementById(
        "categoryFilter"
    ).value;

    const sorting = document.getElementById(
        "sortPosts"
    ).value;


    let filteredPosts = posts.filter(post => {

        const matchesSearch =

            post.title.toLowerCase().includes(search) ||

            post.description.toLowerCase().includes(search) ||

            post.author.toLowerCase().includes(search) ||

            post.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || post.category === category;

        return matchesSearch && matchesCategory;

    });


    // Sorting

    if (sorting === "popular") {

        filteredPosts.sort(
            (a, b) => b.votes - a.votes
        );

    } else {

        filteredPosts.sort(
            (a, b) => b.createdAt - a.createdAt
        );

    }


    document.getElementById("postCount").textContent =
        filteredPosts.length + " Posts";


    if (filteredPosts.length === 0) {

        feed.innerHTML = `

            <div class="empty-feed">

                <h3>No discussions found</h3>

                <p>
                    Try another search or create a new discussion.
                </p>

            </div>

        `;

        return;

    }


    feed.innerHTML = filteredPosts.map(post => {

        const answers = post.answers || [];

        const comments = post.comments || [];


        const answerHTML = answers.length

            ? answers.map(answer => `

                <div class="thread-entry">

                    <strong>${escapeHTML(answer.author)}</strong>

                    <small>${escapeHTML(answer.role)}</small>

                    <p>${escapeHTML(answer.text)}</p>

                </div>

            `).join("")

            : `<p class="thread-label">No answers yet. Be the first to help!</p>`;


        const commentHTML = comments.length

            ? comments.map(comment => `

                <div class="thread-entry">

                    <strong>${escapeHTML(comment.author)}</strong>

                    <small>${escapeHTML(comment.role)}</small>

                    <p>${escapeHTML(comment.text)}</p>

                </div>

            `).join("")

            : `<p class="thread-label">No comments yet.</p>`;


        return `

            <article class="post-card">

                <div class="post-header">

                    <div class="author-info">

                        <div class="author-avatar">
                            ${escapeHTML(getInitials(post.author))}
                        </div>

                        <div>

                            <strong>${escapeHTML(post.author)}</strong>

                            <small>
                                ${escapeHTML(post.role)}
                                · ${formatDate(post.createdAt)}
                            </small>

                        </div>

                    </div>

                    <span class="post-type">
                        ${escapeHTML(post.type)}
                    </span>

                </div>


                <span class="post-category">
                    ${escapeHTML(post.category)}
                </span>


                <h3>${escapeHTML(post.title)}</h3>

                <p class="post-description">
                    ${escapeHTML(post.description)}
                </p>


                ${
                    post.badge
                    ? `<span class="contributor-badge">
                        ★ ${escapeHTML(post.badge)}
                       </span>`
                    : ""
                }


                <div class="post-footer">

                    <button
                        class="post-action ${post.voted ? "voted" : ""}"
                        data-action="vote"
                        data-post-id="${escapeHTML(post.id)}">

                        ${post.voted ? "▲ Upvoted" : "△ Upvote"}
                        (${post.votes})

                    </button>


                    <button
                        class="post-action"
                        data-action="toggle"
                        data-post-id="${escapeHTML(post.id)}">

                        ${post.expanded ? "Hide Discussion" : "View Discussion"}

                    </button>


                    <span class="post-time">
                        ${answers.length} Answers · ${comments.length} Comments
                    </span>

                </div>


                ${
                    post.expanded

                    ? `

                        <div class="thread">

                            <h4>Answers</h4>

                            ${answerHTML}


                            <form
                                class="thread-form"
                                data-thread-form="answer"
                                data-post-id="${escapeHTML(post.id)}">

                                <input
                                    type="text"
                                    name="message"
                                    placeholder="Write an answer..."
                                    maxlength="500"
                                    required
                                >

                                <button type="submit">
                                    Post Answer
                                </button>

                            </form>


                            <p class="thread-label">
                                Comments
                            </p>

                            ${commentHTML}


                            <form
                                class="thread-form"
                                data-thread-form="comment"
                                data-post-id="${escapeHTML(post.id)}">

                                <input
                                    type="text"
                                    name="message"
                                    placeholder="Add a comment..."
                                    maxlength="300"
                                    required
                                >

                                <button type="submit">
                                    Comment
                                </button>

                            </form>

                        </div>

                    `

                    : ""

                }

            </article>

        `;

    }).join("");

}


// ==========================================
// 5. COMMUNITY OVERVIEW
// ==========================================

function renderOverview() {

    const totalAnswers = posts.reduce(
        (total, post) => total + (post.answers || []).length,
        0
    );


    const contributors = new Set();

    posts.forEach(post => {

        contributors.add(post.author);

        (post.answers || []).forEach(answer => {
            contributors.add(answer.author);
        });

        (post.comments || []).forEach(comment => {
            contributors.add(comment.author);
        });

    });


    document.getElementById("totalDiscussions").textContent =
        posts.length;

    document.getElementById("totalAnswers").textContent =
        totalAnswers;

    document.getElementById("totalContributors").textContent =
        contributors.size;

}


// ==========================================
// 6. CREATE A NEW POST
// ==========================================

document.getElementById("createPostForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const author = getCurrentAuthor();

        const title = document.getElementById(
            "postTitle"
        ).value.trim();

        const type = document.getElementById(
            "postType"
        ).value;

        const category = document.getElementById(
            "postCategory"
        ).value;

        const description = document.getElementById(
            "postDescription"
        ).value.trim();


        if (
            !author.name ||
            !title ||
            !category ||
            !description
        ) {

            alert("Please complete all required fields.");

            return;

        }


        const newPost = {

            id: "POST-" + Date.now(),

            author: author.name,

            role: author.role,

            type: type,

            category: category,

            title: title,

            description: description,

            votes: 0,

            voted: false,

            badge: "",

            createdAt: Date.now(),

            expanded: false,

            answers: [],

            comments: []

        };


        posts.unshift(newPost);

        savePosts();

        renderFeed();

        renderOverview();


        this.reset();

        document.getElementById("authorName").value =
            author.name;

        document.getElementById("authorRole").value =
            author.role;

        document.getElementById("postCategory").value = "";


        alert("Your post has been published successfully!");

    }
);


// ==========================================
// 7. UPVOTE AND DISCUSSION BUTTONS
// ==========================================

document.getElementById("postFeed").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest(
            "[data-action]"
        );

        if (!button) return;


        const post = posts.find(
            item => item.id === button.dataset.postId
        );

        if (!post) return;


        const action = button.dataset.action;


        if (action === "vote") {

            post.voted = !post.voted;

            post.votes = Math.max(
                0,
                post.votes + (post.voted ? 1 : -1)
            );

        }


        if (action === "toggle") {

            post.expanded = !post.expanded;

        }


        savePosts();

        renderFeed();

        renderOverview();

    }
);


// ==========================================
// 8. ADD ANSWERS AND COMMENTS
// ==========================================

document.getElementById("postFeed").addEventListener(
    "submit",
    function(event) {

        const form = event.target.closest(
            "[data-thread-form]"
        );

        if (!form) return;

        event.preventDefault();


        const post = posts.find(
            item => item.id === form.dataset.postId
        );

        if (!post) return;


        const message = form.elements.message.value.trim();

        if (!message) return;


        const author = getCurrentAuthor();


        const entry = {

            author: author.name,

            role: author.role,

            text: message

        };


        if (form.dataset.threadForm === "answer") {

            post.answers.push(entry);

        } else {

            post.comments.push(entry);

        }


        post.expanded = true;

        savePosts();

        renderFeed();

        renderOverview();

    }
);


// ==========================================
// 9. SEARCH AND FILTERS
// ==========================================

document.getElementById("searchPosts").addEventListener(
    "input",
    renderFeed
);


document.getElementById("categoryFilter").addEventListener(
    "change",
    renderFeed
);


document.getElementById("sortPosts").addEventListener(
    "change",
    renderFeed
);


// ==========================================
// 10. INITIALIZE COMMUNITY
// ==========================================

function initializeCommunity() {

    renderFeed();

    renderOverview();

}


initializeCommunity();
