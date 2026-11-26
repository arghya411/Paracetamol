if (localStorage.getItem("unlocked") !== "true") {
    window.location.href = "index.html";
}

const roomName = document.body.dataset.room;
localStorage.setItem("visited-" + roomName, "true");
