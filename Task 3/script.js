const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const carouselContainer = document.querySelector(".carousel-container");

let index = 0;
let interval;


function showSlide(n) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[n].classList.add("active");
    dots[n].classList.add("active");
}


function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}


function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

function startAutoSlide() {
    interval = setInterval(nextSlide, 3000);
}


carouselContainer.addEventListener("mouseover", () => {
    clearInterval(interval);
});

carouselContainer.addEventListener("mouseout", () => {
    startAutoSlide();
});


nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);


dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
        index = i;
        showSlide(index);
    });
});


startAutoSlide();
