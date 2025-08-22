// resume.js

document.addEventListener("DOMContentLoaded", () => {
  fetch("data/resume.json")
    .then(response => response.json())
    .then(data => renderResume(data))
    .catch(error => console.error("Error loading resume.json:", error));
});

function renderResume(data) {
  const resumeContainer = document.getElementById("resume-content");

  // Profile Section
  const profileHTML = `
    <section class="resume-section profile">
      <h2>${data.profile.name}</h2>
      <h3>${data.profile.role}</h3>
      <p><strong>Email:</strong> <a href="mailto:${data.profile.contact.email}">${data.profile.contact.email}</a></p>
      <p><strong>Phone:</strong> ${data.profile.contact.phone}</p>
      <p><strong>Website:</strong> <a href="https://${data.profile.contact.website}" target="_blank">${data.profile.contact.website}</a></p>
      <p><strong>Location:</strong> ${data.profile.contact.location}</p>
      <p>
        <a href="${data.profile.social.github}" target="_blank">GitHub</a> |
        <a href="${data.profile.social.linkedin}" target="_blank">LinkedIn</a>
      </p>
    </section>
  `;

  // Education Section
  const educationHTML = `
    <section class="resume-section education">
      <h2>Education</h2>
      <ul>
        ${data.education
          .map(
            edu => `
          <li>
            <h3>${edu.degree}</h3>
            <p>${edu.institution} | ${edu.duration}</p>
            <p>${edu.details}</p>
          </li>
        `
          )
          .join("")}
      </ul>
    </section>
  `;
 // Experience Section
  const experienceHTML = `
    <section class="resume-section experience">
      <h2>Experience</h2>
      <ul>
        ${data.experience
          .map(
            exp => `
          <li>
            <h3>${exp.title}</h3>
            <p>${exp.duration}</p>
            <p>${exp.details}</p>
          </li>
        `
          )
          .join("")}
      </ul>
    </section>
  `;

  // Skills Section
  const skillsHTML = `
    <section class="resume-section skills">
      <h2>Skills</h2>
      <ul class="skills-list">
        ${data.skills.map(skill => `<li>${skill}</li>`).join("")}
      </ul>
    </section>
  `;

  // Achievements Section
  const achievementsHTML = `
    <section class="resume-section achievements">
      <h2>Achievements</h2>
      <ul>
        ${data.achievements.map(ach => `<li>${ach}</li>`).join("")}
      </ul>
    </section>
  `;

  // Append everything
  resumeContainer.innerHTML = `
    ${profileHTML}
    ${educationHTML}
    ${experienceHTML}
    ${skillsHTML}
    ${achievementsHTML}
  `;
}

