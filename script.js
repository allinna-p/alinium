document.addEventListener("DOMContentLoaded", () => {
  const showMenu = document.querySelector(".show-menu");
  const hiddenMenu = document.querySelector(".hidden-menu");
  const closeButton = document.querySelector(".hidden-menu .close");

  showMenu.addEventListener("click", () => {
    hiddenMenu.style.left = "0";
    showMenu.style.display = "none";
  });

  closeButton.addEventListener("click", () => {
    hiddenMenu.style.left = "-250px";
    showMenu.style.display = "block";
  });
});

// === SLIDER ===
let currentIndex = 0;
const slidesToShow = 4;

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

// функція оновлення позиції
function updateSlidePosition() {
  const slideWidth = slides[0].clientWidth + 10; // враховуємо gap
  const offset = -(currentIndex * slideWidth);
  track.style.transform = `translateX(${offset}px)`;
}

// наступний слайд
function nextSlide() {
  currentIndex++;
  if (currentIndex > totalSlides - slidesToShow) {
    currentIndex = 0; // повертаємось на початок
  }
  updateSlidePosition();
}

// попередній слайд
function prevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = totalSlides - slidesToShow;
  }
  updateSlidePosition();
}

// при зміні розміру вікна адаптуємось
window.addEventListener("resize", updateSlidePosition);
