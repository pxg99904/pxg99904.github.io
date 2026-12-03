const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isExpanded));
});

navLinks.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});
