// ============================
// Services Dynamic Loader
// ============================

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".services-container");

  if (!container) return;

  fetch("data/services.json")
    .then(res => res.json())
    .then(services => {
      services.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("service-card");

        card.innerHTML = `
          <img src="${item.icon}" alt="${item.title}">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        `;

        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Failed to load services:", err);
      container.innerHTML = "<p>Unable to load services at the moment.</p>";
    });
});
