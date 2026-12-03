const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const nav = document.querySelector(".nav");
const firstHeading = document.querySelector("h1");

navToggle.addEventListener("click", () => {
  const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isExpanded));
});

const updateNavScrollState = () => {
  const headingBottom = firstHeading.getBoundingClientRect().bottom;
  nav.classList.toggle("nav-scrolled", headingBottom <= nav.offsetHeight);
};

updateNavScrollState();
window.addEventListener("scroll", updateNavScrollState, { passive: true });
window.addEventListener("resize", updateNavScrollState);

navLinks.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.focus();
  }
});
