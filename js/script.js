// =========================
// Get HTML Elements
// =========================
const modal = document.getElementById("projectModal");
const button = document.getElementById("newProject");
const createBtn = document.getElementById("createBtn");
const cancelBtn = document.getElementById("cancelBtn");

const projectName = document.getElementById("projectName");
const storyType = document.getElementById("storyType");
const ageGroup = document.getElementById("ageGroup");
const style = document.getElementById("style");

const projectList = document.getElementById("projectList");
const projectCount = document.getElementById("projectCount");
const searchInput = document.getElementById("searchInput");

// =========================
// Load Projects
// =========================
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// =========================
// Display Projects
// =========================
renderProjects();

// =========================
// Open Modal
// =========================
button.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

// =========================
// Close Modal
// =========================
cancelBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// =========================
// Create Project
// =========================
createBtn.addEventListener("click", () => {

    if (projectName.value.trim() === "") {
        alert("Please enter a project name.");
        return;
    }

    const project = {
        id: Date.now(),
        title: projectName.value,
        category: storyType.value,
        age: ageGroup.value,
        style: style.value
    };

    projects.push(project);

    localStorage.setItem("projects", JSON.stringify(projects));

    renderProjects();

    modal.classList.add("hidden");

    projectName.value = "";
});

// =========================
// Render Projects
// =========================
function renderProjects() {

    projectList.innerHTML = "";

    projectCount.textContent = projects.length;

    projects.forEach(project => {

        projectList.innerHTML += `
        <div class="card">
            <h3>${project.title}</h3>
            <p>📚 ${project.category}</p>
            <p>👶 ${project.age}</p>
            <p>🎨 ${project.style}</p>
        </div>
        `;

    });

}

// =========================
// Search
// =========================
if (searchInput) {

    searchInput.addEventListener("input", () => {

        const keyword = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll("#projectList .card");

        cards.forEach(card => {

            if (card.textContent.toLowerCase().includes(keyword)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}