
/* =========================================
   ILAV SPORTS
   MAIN PROJECT CAROUSEL
========================================= */

const cards = document.querySelectorAll(".project-card");

const dotsContainer = document.querySelector(".dots");

const prevButton = document.querySelector(".carousel-btn.prev");
const nextButton = document.querySelector(".carousel-btn.next");

let currentProject = 0;


/* =========================================
   GENERATE PROJECT DOTS AUTOMATICALLY
========================================= */

dotsContainer.innerHTML = "";

cards.forEach((card, index) => {

  const dot = document.createElement("button");

  dot.classList.add("dot");

  dot.setAttribute("aria-label", `Project ${index + 1}`);

  dot.addEventListener("click", () => {
    showProject(index);
  });

  dotsContainer.appendChild(dot);

});

const dots = dotsContainer.querySelectorAll(".dot");


/* =========================================
   SHOW PROJECT
========================================= */

function showProject(index) {

  if (!cards.length) return;

  currentProject =
    (index + cards.length) % cards.length;

  cards.forEach((card, i) => {

    card.classList.toggle(
      "active",
      i === currentProject
    );

  });

  dots.forEach((dot, i) => {

    dot.classList.toggle(
      "active",
      i === currentProject
    );

  });

}


/* =========================================
   MAIN CAROUSEL BUTTONS
========================================= */

prevButton.addEventListener("click", () => {

  showProject(currentProject - 1);

});

nextButton.addEventListener("click", () => {

  showProject(currentProject + 1);

});


/* =========================================
   THOMAS CUP IMAGE CAROUSEL
========================================= */

document.querySelectorAll(".project-card").forEach(card => {

  const slides = card.querySelectorAll(".project-slide");
  const slideDots = card.querySelectorAll(".slide-dot");

  const slidePrev = card.querySelector(".slide-prev");
  const slideNext = card.querySelector(".slide-next");

  if (!slides.length || !slidePrev || !slideNext) {
    return;
  }

  let currentSlide = 0;

  function showSlide(index) {

    currentSlide =
      (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

      slide.classList.toggle(
        "active",
        i === currentSlide
      );

    });

    slideDots.forEach((dot, i) => {

      dot.classList.toggle(
        "active",
        i === currentSlide
      );

    });

  }

  slidePrev.addEventListener("click", () => {
    showSlide(currentSlide - 1);
  });

  slideNext.addEventListener("click", () => {
    showSlide(currentSlide + 1);
  });

  slideDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
      showSlide(index);
    });

  });

  showSlide(0);

});


/* =========================================
   START WEBSITE
========================================= */

showProject(0);



/* =========================================
   PROJECT IMAGE LIGHTBOX
========================================= */

// Create lightbox
const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Close">&times;</button>
  <img src="" alt="Enlarged project image">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

// Detect clicks on project images
document.querySelector(".carousel").addEventListener("click", function(e) {

  const clickedImage = e.target.closest(".project-slide");

  if (!clickedImage) return;

  lightboxImage.src = clickedImage.src;
  lightboxImage.alt = clickedImage.alt;

  lightbox.classList.add("show");

});

// Close button
closeButton.addEventListener("click", function() {
  lightbox.classList.remove("show");
});

// Close outside image
lightbox.addEventListener("click", function(e) {
  if (e.target === lightbox) {
    lightbox.classList.remove("show");
  }
});

// Escape key
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    lightbox.classList.remove("show");
  }
});
