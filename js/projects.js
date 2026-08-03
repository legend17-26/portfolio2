/* ==========================================================
   PROJECTS.JS — render cards & modals from portfolioData
========================================================== */

"use strict";

const modal = document.getElementById("projectModal");
const modalBody = document.getElementById("modalBody");
const projectCloseBtn = modal ? modal.querySelector(".close") : null;
const projectsGrid = document.getElementById("projectsGrid");

function truncate(text, max = 120) {
  if (text.length <= max) return text;
  return text.slice(0, max).trim() + "…";
}

function renderProjects() {
  if (!projectsGrid || typeof portfolioData === "undefined") return;

  projectsGrid.innerHTML = portfolioData.projects
    .map(
      (project) => `
<div class="project-card glass-card">
  <div class="project-image">
    <img src="${project.image}" alt="${project.shortTitle}" loading="lazy">
    <div class="project-overlay">
      <button class="view-btn" data-project="${project.id}" type="button">View Details</button>
    </div>
  </div>
  <div class="project-content">
    <h3>${project.shortTitle}</h3>
    <p>${project.shortDescription}</p>
    <div class="project-stack">
      ${project.technologies.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
    </div>
    <div class="project-links">
      <a href="${project.github}" target="_blank" rel="noopener">
        <i class="fab fa-github"></i> GitHub
      </a>
      <a href="${project.live}" target="_blank" rel="noopener">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> View Project
      </a>
    </div>
  </div>
</div>`
    )
    .join("");

  bindProjectEvents();
  if (typeof initScrollRevealForSelector === "function") {
    initScrollRevealForSelector(".project-card", "reveal-left", "reveal-right");
  }
}

function openProject(id) {
  const project = portfolioData.projects.find((p) => p.id === id);
  if (!project || !modal || !modalBody) return;

  modalBody.innerHTML = `
<div class="modal-project">
  <img src="${project.image}" alt="${project.title}" class="modal-img">
  <h2>${project.title}</h2>
  <p class="modal-desc">${project.description}</p>
  <div class="modal-section">
    <h4>Key Features</h4>
    <ul class="modal-features">${project.features.map((f) => `<li>${f}</li>`).join("")}</ul>
  </div>
  <div class="modal-section">
    <h4>Technologies</h4>
    <div class="modal-tech">${project.technologies.map((t) => `<span class="tech-badge">${t}</span>`).join("")}</div>
  </div>
  <div class="modal-section">
    <h4>Challenge</h4>
    <p>${project.challenges}</p>
  </div>
  <div class="modal-section">
    <h4>Solution</h4>
    <p>${project.solution}</p>
  </div>
  <div class="modal-actions">
    <a href="${project.github}" target="_blank" rel="noopener" class="primary-btn"><i class="fab fa-github"></i> GitHub</a>
    <a href="${project.live}" target="_blank" rel="noopener" class="secondary-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Project</a>
  </div>
</div>`;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeProject() {
  if (!modal) return;
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

function bindProjectEvents() {
  document.querySelectorAll(".view-btn[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProject(parseInt(btn.dataset.project, 10)));
  });

  document.querySelectorAll("#projectsGrid .project-image img").forEach((img) => {
    img.addEventListener("click", () => {
      const card = img.closest(".project-card");
      const btn = card ? card.querySelector(".view-btn[data-project]") : null;
      if (btn) openProject(parseInt(btn.dataset.project, 10));
    });
  });
}

if (projectCloseBtn) projectCloseBtn.addEventListener("click", closeProject);

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProject();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && modal.style.display === "flex") closeProject();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderProjects);
} else {
  renderProjects();
}
