const rooms = ["memories", "photos", "letters", "quiz"];
const allVisited = rooms.every(function (name) {
    return localStorage.getItem("visited-" + name) === "true";
});

if (localStorage.getItem("unlocked") !== "true" || !allVisited) {
    window.location.href = "hub.html";
}

/* ---------- settings you will change ---------- */

const message =
    "Placeholder line one.\n" +
    "Placeholder line two, a little longer than the first.\n\n" +
    "Placeholder last line, from me to you.";

const hasVoice = false;   // change to true once audio/voice.mp3 exists
const speed = 60;         // milliseconds per letter

/* ---------- the code ---------- */

const star = document.getElementById("star");
const starArea = document.getElementById("star-area");
const reveal = document.getElementById("reveal");
const typed = document.getElementById("typed-message");
const voiceButton = document.getElementById("voice-button");
const voice = document.getElementById("voice");

star.addEventListener("click", function () {
    star.classList.add("burst");

    setTimeout(function () {
        starArea.hidden = true;
        reveal.hidden = false;
        typeMessage();
    }, 900);
});

function typeMessage() {
    const letters = Array.from(new Intl.Segmenter().segment(message), function (s) {
        return s.segment;
    });
    let i = 0;

    typed.classList.add("typing");

    const timer = setInterval(function () {
        typed.textContent += letters[i];
        i++;

        if (i >= letters.length) {
            clearInterval(timer);
            typed.classList.remove("typing");
            if (hasVoice) {
                voiceButton.hidden = false;
            }
        }
    }, speed);
}

voiceButton.addEventListener("click", function () {
    if (voice.paused) {
        voice.play();
        voiceButton.textContent = "Pause 🎧";
    } else {
        voice.pause();
        voiceButton.textContent = "Play my voice note 🎧";
    }
});