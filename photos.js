const polaroids = document.querySelectorAll(".polaroid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

polaroids.forEach(function (polaroid) {
    polaroid.addEventListener("click", function () {
        const img = polaroid.querySelector("img");
        const caption = polaroid.querySelector("figcaption");

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption.textContent;
        lightbox.classList.add("show");
    });
});

lightbox.addEventListener("click", function () {
    lightbox.classList.remove("show");
});