/* =========================================
   ILAV SPORTS
   MAIN PROJECT CAROUSEL
========================================= */

const cards = document.querySelectorAll(".project-card");
const dots = document.querySelectorAll(".dots .dot");

const prevButton = document.querySelector(".carousel-btn.prev");
const nextButton = document.querySelector(".carousel-btn.next");

let currentProject = 0;
let autoPlayTimer;


/* =========================================
   SHOW PROJECT
========================================= */

function showProject(index) {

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
  restartAutoPlay();
});

nextButton.addEventListener("click", () => {
  showProject(currentProject + 1);
  restartAutoPlay();
});


dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showProject(index);
    restartAutoPlay();
  });
});


/* =========================================
   MAIN CAROUSEL AUTO PLAY
========================================= */

function startAutoPlay() {

  autoPlayTimer = setInterval(() => {
    showProject(currentProject + 1);
  }, 6000);

}

function restartAutoPlay() {
  clearInterval(autoPlayTimer);
  startAutoPlay();
}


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
startAutoPlay();
