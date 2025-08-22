// ============================
// Testimonials Dynamic Loader
// ============================

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".testimonials-container");

  if (!container) return;

  fetch("data/testimonials.json")
    .then(res => res.json())
    .then(testimonials => {
      testimonials.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("testimonial-card");

        card.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <span>${item.role}</span>
          <p>"${item.message}"</p>
        `;

        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Failed to load testimonials:", err);
      container.innerHTML = "<p>Unable to load testimonials at the moment.</p>";
    });
});
