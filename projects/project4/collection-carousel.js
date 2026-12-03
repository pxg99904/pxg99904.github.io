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

function setPosition(index, previousIndex) {
  const trackIndex = cloneCount + index;
  const cards = Array.from(track.children);
  const precedingWidth = cards
    .slice(0, trackIndex)
    .reduce((width, card) => width + card.getBoundingClientRect().width, 0);
  const activeWidth = cards[trackIndex].getBoundingClientRect().width;
  const offset = precedingWidth + (activeWidth - windowElement.clientWidth) / 2;
  const visibleIndices = new Set([trackIndex - 1, trackIndex, trackIndex + 1]);

  if (previousIndex !== undefined) {
    const previousTrackIndex = cloneCount + previousIndex;
    visibleIndices.add(previousTrackIndex - 1);
    visibleIndices.add(previousTrackIndex);
    visibleIndices.add(previousTrackIndex + 1);
  }

  cards.forEach((card, cardIndex) => {
    card.style.visibility = visibleIndices.has(cardIndex) ? "visible" : "hidden";
  });

  track.style.transform = `translateX(-${offset}px)`;
}

function showSlide(index, animate = true) {
  const previousSlide = activeSlide;
  activeSlide = (index + slides.length) % slides.length;
  wrapPending = animate && (index < 0 || index >= slides.length);

  if (desktop.matches) {
    if (!animate) track.style.transition = "none";
    setPosition(index, animate ? previousSlide : undefined);
    if (!animate) {
      track.getBoundingClientRect();
      track.style.transition = "";
    }
  } else {
    track.style.transform = "";
    wrapPending = false;
    track.querySelectorAll(".collection-card").forEach((card) => {
      card.style.visibility = "";
    });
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
  if (event.target !== track) return;

  if (wrapPending) {
    wrapPending = false;
    track.style.transition = "none";
    setPosition(activeSlide);
    track.getBoundingClientRect();
    track.style.transition = "";
    return;
  }

  setPosition(activeSlide);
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

carousel.addEventListener("keydown", (event) => {
  if (!event.target.closest(".collection-carousel-arrow, .collection-carousel-dot")) return;

  let nextSlide;

  if (event.key === "ArrowLeft") {
    nextSlide = activeSlide - 1;
  } else if (event.key === "ArrowRight") {
    nextSlide = activeSlide + 1;
  } else if (event.key === "Home") {
    nextSlide = 0;
  } else if (event.key === "End") {
    nextSlide = slides.length - 1;
  } else {
    return;
  }

  event.preventDefault();
  showSlide(nextSlide);

  if (event.target.closest(".collection-carousel-dot")) {
    dots[activeSlide].focus();
  }
});

window.addEventListener("resize", () => showSlide(activeSlide, false));
showSlide(activeSlide, false);
