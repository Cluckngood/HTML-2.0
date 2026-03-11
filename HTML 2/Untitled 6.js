<link rel="stylesheet" href="style.css">
// Slideshow
let index = 0;
function cycleSlides() {
    let slides = document.querySelectorAll(".slide");
    if (slides.length > 0) {
        slides.forEach(s => s.style.display = "block");
        index++;
        if (index > slides.length) index = 1;
        slides[index-1].style.display = "block";
        setTimeout(cycleSlides, 3000);
    }
}
cycleSlides();

// Image Zoom
const modal = document.getElementById("modal");
const modalImg = document.getElementById("fullImg");
document.querySelectorAll(".zoomable").forEach(img => {
    img.onclick = () => {
        modal.style.display = "block";
        modalImg.src = img.src;
    }
});
function closeModal() { modal.style.display = "none"; }