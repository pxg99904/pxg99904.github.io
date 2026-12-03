const carousel = document.querySelector("[data-collection-carousel]");
const track = carousel.querySelector(".collection-carousel-track");
const windowElement = carousel.querySelector(".collection-carousel-window");
const slides = Array.from(track.children);
const dots = Array.from(carousel.querySelectorAll(".collection-carousel-dot"));
const desktop = window.matchMedia("(min-width: 768px)");
const cloneCount = Math.min(3, Math.max(0, slides.length - 1));
let activeSlide = 1;
let wrapPending = false;

function makeClone(slide) {
  const clone = slide.cloneNode(true);
  clone.removeAttribute("id");
  clone.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  clone.classList.add("collection-carousel-clone");
  clone.setAttribute("aria-hidden", "true");
  clone.setAttribute("inert", "");
  return clone;
}

track.prepend(...(cloneCount ? slides.slice(-cloneCount).map(makeClone) : []));
track.append(...slides.slice(0, cloneCount).map(makeClone));

function setPosition(index) {
  const cardWidth = windowElement.clientWidth / 3;
  const trackIndex = cloneCount + index;
  track.style.transform = `translateX(-${(trackIndex - 0.5) * cardWidth}px)`;
}

function showSlide(index, animate = true) {
  activeSlide = (index + slides.length) % slides.length;
  wrapPending = animate && (index < 0 || index >= slides.length);

  if (desktop.matches) {
    if (!animate) track.style.transition = "none";
    setPosition(index);
    if (!animate) {
      track.getBoundingClientRect();
      track.style.transition = "";
    }
  } else {
    track.style.transform = "";
    wrapPending = false;
  }

  dots.forEach((dot, dotIndex) => {
    if (dotIndex === activeSlide) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

track.addEventListener("transitionend", (event) => {
  if (event.target !== track || !wrapPending) return;

  wrapPending = false;
  track.style.transition = "none";
  setPosition(activeSlide);
  track.getBoundingClientRect();
  track.style.transition = "";
});

carousel.querySelector("[data-previous]").addEventListener("click", () => {
  showSlide(activeSlide - 1);
});

carousel.querySelector("[data-next]").addEventListener("click", () => {
  showSlide(activeSlide + 1);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

window.addEventListener("resize", () => showSlide(activeSlide, false));
showSlide(activeSlide, false);
