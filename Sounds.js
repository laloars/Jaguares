const text = document.getElementById("Indice");
const audio = document.getElementById("jagRoar");

text.addEventListener("mouseover", () => {
    audio.currentTime = 0;
    audio.play();
});

const overlay = document.getElementById("overlay");
const entryButton = document.getElementById("entryButton");

entryButton.addEventListener("click", () => {
    overlay.style.opacity = "0";
    setTimeout(() => {
        overlay.style.display = "none";
    }, 800);
})