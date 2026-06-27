// Open Invitation
const openBtn = document.getElementById("openBtn");
const cover = document.querySelector(".cover");
const invitation = document.getElementById("invitation");

openBtn.addEventListener("click", () => {
    cover.style.display = "none";
    invitation.classList.remove("hidden");
});

// Countdown Timer
const eventDate = new Date("August 9, 2026 16:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const timer = document.getElementById("timer");
    if (timer) {
        timer.innerHTML =
        `<h2>${days} Days ${hours} Hours ${minutes} Minutes ${seconds} Seconds</h2>`;
    }
}, 1000);

// Background Music
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {
    musicBtn.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicBtn.textContent = "🔊";
        } else {
            music.pause();
            musicBtn.textContent = "🔇";
        }
    });
}
