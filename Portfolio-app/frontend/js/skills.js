// Skills Page Interactivity with Search + Category Collapse + No Results + Clear Button
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("skill-search");
  const clearBtn = document.getElementById("clear-search");
  const skillCategories = document.querySelectorAll(".skill-category");

  // Create "No results" message
  const noResultsMsg = document.createElement("p");
  noResultsMsg.textContent = "⚠️ No skills found. Try another search.";
  noResultsMsg.classList.add("no-results");
  noResultsMsg.style.display = "none";
  document.querySelector(".skills-grid").after(noResultsMsg);

  const filterSkills = () => {
    const query = searchInput.value.toLowerCase();
    let anyCategoryVisible = false;

    skillCategories.forEach((category) => {
      const skillItems = category.querySelectorAll("ul li");
      let hasMatch = false;

      skillItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = "flex";
          hasMatch = true;
        } else {
          item.style.display = "none";
        }
      });

      category.style.display = hasMatch ? "block" : "none";
      if (hasMatch) anyCategoryVisible = true;
    });

    noResultsMsg.style.display = anyCategoryVisible ? "none" : "block";

    // Show/hide clear button
    clearBtn.style.display = query.length > 0 ? "inline" : "none";
  };

  if (searchInput) {
    searchInput.addEventListener("input", filterSkills);
  }
  // Clear search button handler
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      skillCategories.forEach((category) => {
        category.style.display = "block";
        category.querySelectorAll("ul li").forEach((item) => {
          item.style.display = "flex";
        });
      });
      noResultsMsg.style.display = "none";
    });
  }
});

