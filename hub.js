if (localStorage.getItem("unlocked") !== "true") {
    window.location.href = "index.html";
}


const rooms = ["memories", "photos", "letters", "quiz"];
let visitedCount = 0;

for (const name of rooms) {
    if (localStorage.getItem("visited-" + name) === "true") {
        visitedCount++;
        document.getElementById("room-" + name).classList.add("visited");
    }
}

const progress = document.getElementById("progress");
progress.textContent = visitedCount + " of " + rooms.length + " rooms visited";

const gift = document.getElementById("room-gift");

if (visitedCount === rooms.length) {
    gift.classList.remove("locked");
    gift.textContent = "🎁 Final Gift";
} else {
    gift.addEventListener("click", function (event) {
        event.preventDefault();
        progress.textContent = "The gift is still locked. Visit every room first 🙂";
    });
}