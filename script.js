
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
   HERO LOGO - CURSOR MOVEMENT
========================================= */

const heroArt = document.querySelector(".hero-art");
const heroLogo = document.querySelector(".hero-logo");

if (heroArt && heroLogo) {

  heroArt.addEventListener("pointermove", (e) => {

    const rect = heroArt.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const moveX = (x - 0.5) * 25;
    const moveY = (y - 0.5) * 25;

    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;

    heroLogo.style.transform = `
      translate3d(${moveX}px, ${moveY}px, 0)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      rotate(-5deg)
      scale(1.04)
    `;
  });

  heroArt.addEventListener("pointerleave", () => {
    heroLogo.style.transform = "rotate(-5deg)";
  });

}


/* =========================================
   31. BGT 2027 PREDICTION POLL
========================================= */

const pollButtons = document.querySelectorAll(".poll-btn");

const pollAusCount = document.querySelector(".poll-aus-count");
const pollIndCount = document.querySelector(".poll-ind-count");

const pollAusFill = document.querySelector(".poll-aus-fill");
const pollIndFill = document.querySelector(".poll-ind-fill");

const pollMessage = document.querySelector(".poll-message");

let pollVotes = {
  australia: 0,
  india: 0
};

pollButtons.forEach(button => {

  button.addEventListener("click", () => {

    const vote = button.dataset.vote;

    if (!vote || !pollVotes.hasOwnProperty(vote)) return;

    pollVotes[vote]++;

    const total = pollVotes.australia + pollVotes.india;

    const ausPercentage = Math.round(
      (pollVotes.australia / total) * 100
    );

    const indPercentage = 100 - ausPercentage;

    if (pollAusCount) {
      pollAusCount.textContent = `${ausPercentage}%`;
    }

    if (pollIndCount) {
      pollIndCount.textContent = `${indPercentage}%`;
    }

    if (pollAusFill) {
      pollAusFill.style.width = `${ausPercentage}%`;
    }

    if (pollIndFill) {
      pollIndFill.style.width = `${indPercentage}%`;
    }

    pollButtons.forEach(btn => {
      btn.disabled = true;
    });

    if (pollMessage) {
      pollMessage.textContent = "Your prediction has been counted!";
    }

  });

});


/* =========================================
   32. ATHLETICS MEDAL COUNTER ANIMATION
========================================= */

const medalNumbers = document.querySelectorAll(".medal-number");
const totalNumber = document.querySelector(".total-number");

function animateCounter(element) {

  if (!element) return;

  const target = Number(element.dataset.target);

  if (!Number.isFinite(target)) return;

  const duration = 1200;
  const startTime = performance.now();

  function updateCounter(currentTime) {

    const progress = Math.min(
      (currentTime - startTime) / duration,
      1
    );

    const easedProgress = 1 - Math.pow(1 - progress, 3);

    element.textContent = Math.round(
      target * easedProgress
    );

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }

  }

  requestAnimationFrame(updateCounter);

}


// Animate when the medal card enters the screen

const medalCard = document.querySelector(".athletics-card");

if (medalCard) {

  const medalObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        medalNumbers.forEach(animateCounter);
        animateCounter(totalNumber);

        medalObserver.unobserve(medalCard);

      }

    });

  }, { threshold: 0.4 });

  medalObserver.observe(medalCard);

}


/* =========================================
   33. SQUASH GRAPH - RACKET MOVEMENT
========================================= */

const squashContainer = document.querySelector(
  ".squash-graph-container"
);

const squashRacket = document.querySelector("#squashRacket");

if (squashContainer && squashRacket) {

  squashContainer.addEventListener("pointermove", event => {

    const rect = squashContainer.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const racketX = Math.max(
      0,
      Math.min(x - 20, rect.width - 48)
    );

    const racketY = Math.max(
      0,
      Math.min(y - 30, rect.height - 65)
    );

    squashRacket.style.left = `${racketX}px`;
    squashRacket.style.top = `${racketY}px`;

  });

  squashContainer.addEventListener("pointerleave", () => {

    squashRacket.style.left = "70%";
    squashRacket.style.top = "15%";

  });

}

