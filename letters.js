const letters = document.querySelectorAll(".letter");

letters.forEach(function (letter) {
    const id = letter.dataset.id;
    const toggle = letter.querySelector(".letter-toggle");

    if (localStorage.getItem("opened-" + id) === "true") {
        letter.classList.add("opened");
    }

    toggle.addEventListener("click", function () {
        letter.classList.toggle("open");
        letter.classList.add("opened");
        localStorage.setItem("opened-" + id, "true");
    });
});