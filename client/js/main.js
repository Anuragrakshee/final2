/* =====================================================
   GLOBAL SKILLS ARRAY
===================================================== */
let skills = [];

/* =====================================================
   LOAD SKILLS (FROM BACKEND API)
===================================================== */
async function loadSkills() {

    const container = document.getElementById("skillContainer");
    if (!container) return; // run only on skills page

    try {
        const response = await fetch("http://localhost:5000/api/skills");
        skills = await response.json();
        displaySkills(skills);
    } catch (error) {
        console.log("Error loading skills from server", error);
    }
}

/* =====================================================
   DISPLAY SKILLS
===================================================== */
function displaySkills(data) {

    const container = document.getElementById("skillContainer");
    if (!container) return;

    container.innerHTML = "";

    data.forEach(skill => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <span class="badge">${skill.category}</span>
            <h3>${skill.title}</h3>
            <p>${skill.description}</p>

            <div class="card-button">
            <button onclick="editSkill('${skill._id}')">Edit</button>
            <button onclick="deleteSkill('${skill._id}')">Delete</button>
            </div>
        `;

        container.appendChild(card);
    });
}

/* =====================================================
   SEARCH & FILTER (CLIENT SIDE)
===================================================== */

const searchInput = document.getElementById("searchInput");

// Get the dropdown used to filter by category
const categoryFilter = document.getElementById("categoryFilter");

// Function to filter skills based on search text and category
function filterSkills() {

    // Convert search text to lowercase for case-insensitive search
    const keyword = searchInput.value.toLowerCase();

    // Get selected category from dropdown
    const category = categoryFilter.value;

    // Filter the skills array
    const filtered = skills.filter(skill => {

        // Check if skill title contains the typed keyword
        const matchName = skill.title.toLowerCase().includes(keyword);

        // Check if category matches or "all" is selected
        const matchCategory =
            category === "all" || skill.category === category;

        // Show skill only if both name and category match
        return matchName && matchCategory;
    });

    // Display only the filtered skills on the page
    displaySkills(filtered);
}

// Check if both elements exist on the page
if (searchInput && categoryFilter) {

    // Run filter when user types in search box
    searchInput.addEventListener("input", filterSkills);

    // Run filter when user changes category
    categoryFilter.addEventListener("change", filterSkills);
}




// delete skill
async function deleteSkill(id) {

    const confirmDelete = confirm("Are you sure you want to delete this skill?");
    if (!confirmDelete) return;

    try {
        await fetch(`http://localhost:5000/api/skills/${id}`, {
            method: "DELETE"
        });

        alert("Skill deleted");
        loadSkills(); // reload skills after delete

    } catch (error) {
        console.log("Delete error", error);
    }
}


// EDIT SKILL
async function editSkill(id) {

    const newTitle = prompt("Enter new skill title:");
    const newCategory = prompt("Enter new category:");
    const newDescription = prompt("Enter new description:");

    if (!newTitle || !newCategory || !newDescription) {
        alert("All fields required");
        return;
    }

    try {
        await fetch(`http://localhost:5000/api/skills/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle,
                category: newCategory,
                description: newDescription
            })
        });

        alert("Skill updated");
        loadSkills(); // reload updated skills

    } catch (error) {
        console.log("Update error", error);
    }
}


/* =====================================================
   POST SKILL (SEND TO BACKEND)
===================================================== */
const skillForm = document.getElementById("skillForm");

if (skillForm) {

    skillForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const title = document.getElementById("skillName").value.trim();
        const category = document.getElementById("skillCategory").value;
        const description = document.getElementById("skillDesc").value.trim();

        if (!title || !category || !description) {
            alert("All fields are required");
            return;
        }

        try {
            await fetch("http://localhost:5000/api/skills/add", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title, category, description })
            });

            alert("Skill posted successfully");
            window.location.href = "skills.html";

        } catch (error) {
            console.log("Error posting skill", error);
        }
    });
}

/* =====================================================
   LOGIN (CONNECT TO BACKEND)
===================================================== */
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email || !password) {
            alert("All fields are required");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();
            alert(result.message);

            if (response.ok) {
                window.location.href = "profile.html";
            }

        } catch (error) {
            console.log("Login error", error);
        }
    });
}

/* =====================================================
   REGISTER (CONNECT TO BACKEND)
===================================================== */
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const confirm = document.getElementById("confirm").value.trim();

        if (!name || !email || !password || !confirm) {
            alert("All fields required");
            return;
        }

        if (password !== confirm) {
            alert("Passwords do not match");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const result = await response.json();
            alert(result.message);

            if (response.ok) {
                registerForm.reset();
                window.location.href = "login.html";
            }

        } catch (error) {
            console.log("Register error", error);
        }
    });
}

/* =====================================================
   INIT
===================================================== */
loadSkills();
