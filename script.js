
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
   GENERATE PROJECT DOTS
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
    card.classList.toggle("active", i === currentProject);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === currentProject);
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

  if (!slides.length || !slidePrev || !slideNext) return;

  let currentSlide = 0;

  function showSlide(index) {

    currentSlide =
      (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

slideDots.forEach((dot, i) => {
  dot.classList.toggle("active", i === currentSlide);
  dot.setAttribute("aria-current", i === currentSlide ? "true" : "false");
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
   IMAGE LIGHTBOX
========================================= */

// Create lightbox
const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Close">&times;</button>
  <img class="lightbox-image" src="" alt="">
`;

document.body.appendChild(lightbox);

const enlargedImage = lightbox.querySelector(".lightbox-image");
const closeLightbox = lightbox.querySelector(".lightbox-close");


// Click any project slide to enlarge
document.addEventListener("click", function(e) {

  const image = e.target.closest(".project-slide");

  if (!image) return;

  e.preventDefault();

  enlargedImage.src = image.src;
  enlargedImage.alt = image.alt;

  lightbox.classList.add("show");

  document.body.style.overflow = "hidden";

});


// Close lightbox
function hideLightbox() {

  lightbox.classList.remove("show");

  document.body.style.overflow = "";

  enlargedImage.src = "";

}

closeLightbox.addEventListener("click", hideLightbox);


// Close by clicking dark background
lightbox.addEventListener("click", function(e) {

  if (e.target === lightbox) {
    hideLightbox();
  }

});


// Close using Escape
document.addEventListener("keydown", function(e) {

  if (e.key === "Escape") {
    hideLightbox();
  }

});


/* =========================================
   START WEBSITE
========================================= */

showProject(0);


/* =========================================
   HERO LOGO - MOUSE FOLLOW EFFECT
========================================= */

const heroLogo = document.querySelector(".hero-logo");

const heroArt = document.querySelector(".hero-art");

if (heroLogo && heroArt) {

  heroArt.addEventListener("mousemove", (e) => {

    const rect = heroArt.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 12;
    const rotateX = ((centerY - y) / centerY) * 12;

    heroLogo.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotate(-5deg) scale(1.04)`;

    heroLogo.style.transition = "transform 0.1s ease-out";

  });

  heroArt.addEventListener("mouseleave", () => {

    heroLogo.style.transform = "rotate(-5deg)";

    heroLogo.style.transition = "transform 0.5s ease";

  });

}

