// Fetch and display projects from projects.json
document.addEventListener("DOMContentLoaded", () => {
  const projectsContainer = document.getElementById("projects-container");

  // Check if container exists
  if (!projectsContainer) {
    console.error("❌ Projects container not found!");
    return;
  }

  // Fetch data from JSON
  fetch("data/projects.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load projects.json");
      }
      return response.json();
    })
    .then((projects) => {
      projects.forEach((project) => {
        // Create project card
        const card = document.createElement("div");
        card.classList.add("project-card");

        card.innerHTML = `
          <img src="${project.image}" alt="${project.title}">
          <div class="project-info">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-links">
              <a href="${project.github}" target="_blank">GitHub</a>
              <a href="${project.demo}" target="_blank">Live Demo</a>
            </div>
          </div>
        `;

        projectsContainer.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("⚠️ Error loading projects:", error);
      projectsContainer.innerHTML =
        "<p class='error'>Failed to load projects. Please try again later.</p>";
    });
});
