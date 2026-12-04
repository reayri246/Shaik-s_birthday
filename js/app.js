
const audio = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");

// Use the birthday song stored in the GitHub repository.
const savedMusic = read("shaikMastanMusic", null);

// Allow an admin-uploaded song to override the default GitHub song.
if (savedMusic) {
  audio.src = savedMusic;
}

function updateMusicButton(label, ariaLabel) {
  musicButton.innerHTML = `♫ <span>${label}</span>`;
  musicButton.setAttribute("aria-label", ariaLabel);
}

async function playMusic() {
  try {
    await audio.play();
    updateMusicButton("Pause", "Pause music");
  } catch (error) {
    console.error("Music playback failed:", error);
    updateMusicButton("Tap to play", "Play music");
  }
}

// Play or pause music whenever the visitor clicks the button.
musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    await playMusic();
  } else {
    audio.pause();
    updateMusicButton("Music", "Play music");
  }
});

audio.addEventListener("play", () => {
  updateMusicButton("Pause", "Pause music");
});

audio.addEventListener("pause", () => {
  updateMusicButton("Music", "Play music");
});
