const form = document.querySelector("#project-form");
const projectList = document.querySelector("#projects");
const summary = document.querySelector("#summary");
const refreshButton = document.querySelector("#refresh");

const statuses = ["Planning", "Building", "Review", "Done"];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Request failed");
  }

  if (response.status === 204) return null;
  return response.json();
}

async function loadProjects() {
  const projects = await request("/api/projects");
  renderSummary(projects);
  renderProjects(projects);
}

function renderSummary(projects) {
  const activeCount = projects.filter((project) => project.status !== "Done").length;
  const doneCount = projects.length - activeCount;

  summary.innerHTML = `
    <span>${activeCount}<small>Active</small></span>
    <span>${doneCount}<small>Done</small></span>
  `;
}

function renderProjects(projects) {
  if (projects.length === 0) {
    projectList.innerHTML = `<p class="empty">No projects yet.</p>`;
    return;
  }

  projectList.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card">
          <div>
            <h3>${escapeHtml(project.name)}</h3>
            <p>${escapeHtml(project.owner)} ${project.deadline ? `- Due ${escapeHtml(project.deadline)}` : ""}</p>
          </div>
          <label>
            Status
            <select data-action="status" data-id="${project.id}">
              ${statuses
                .map((status) => `<option value="${status}" ${project.status === status ? "selected" : ""}>${status}</option>`)
                .join("")}
            </select>
          </label>
          <label>
            Owner
            <input data-action="owner" data-id="${project.id}" value="${escapeHtml(project.owner)}">
          </label>
          <button class="delete" data-action="delete" data-id="${project.id}" type="button">Delete</button>
        </article>
      `,
    )
    .join("");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  await request("/api/projects", {
    method: "POST",
    body: JSON.stringify(data),
  });

  form.reset();
  loadProjects();
});

projectList.addEventListener("change", async (event) => {
  const control = event.target;
  const action = control.dataset.action;
  if (!action) return;

  await request(`/api/projects/${control.dataset.id}`, {
    method: "PATCH",
    body: JSON.stringify({ [action]: control.value }),
  });

  loadProjects();
});

projectList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action='delete']");
  if (!button) return;

  await request(`/api/projects/${button.dataset.id}`, { method: "DELETE" });
  loadProjects();
});

refreshButton.addEventListener("click", loadProjects);

loadProjects().catch((error) => {
  projectList.innerHTML = `<p class="empty">${error.message}</p>`;
});
