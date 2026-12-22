
const buttons = document.getElementById("buttons");

let currentAudio = null;

buttons.addEventListener("click", function (event) {
    if (event.target.classList.contains("btn")) {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        const sound = event.target.innerText.toLowerCase();

        currentAudio = new Audio(`sounds/${sound}.mp3`);
        currentAudio.play();
    }

    if (event.target.classList.contains("stop")) {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
    }
});
