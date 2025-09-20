const slides = document.querySelectorAll(".slide");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
let current = 0;
let interval;
let isPaused = false;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function startSlideshow() {
  interval = setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 4000); 
}

function pauseSlideshow() {
  clearInterval(interval);
  isPaused = true;
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
}

function resumeSlideshow() {
  if (isPaused) {
    startSlideshow();
    isPaused = false;
    pauseBtn.disabled = false;
    resumeBtn.disabled = true;
  }
}

pauseBtn.addEventListener("click", pauseSlideshow);
resumeBtn.addEventListener("click", resumeSlideshow);

startSlideshow();

