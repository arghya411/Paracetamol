const input = document.getElementById("password_input");
const button = document.getElementById("submit_button");
const message = document.getElementById("message");

const secretDate = "2023-05-31";

button.addEventListener("click", function () {
    if (input.value === secretDate) {
        localStorage.setItem("unlocked", "true");
        window.location.href = "hub.html";
    } else {
        message.textContent = "Hmm, that's not it. Think a little harder 🙂";
    }
});