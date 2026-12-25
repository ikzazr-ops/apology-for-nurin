const openButton = document.getElementById("openLetter");
const intro = document.getElementById("intro");
const letterSection = document.getElementById("letterSection");
const typedMessage = document.getElementById("typedMessage");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicText = document.getElementById("musicText");
const musicIcon = document.getElementById("musicIcon");

const apology = `I want to start by saying that I'm truly sorry.

I'm sorry for the moments when my words or actions hurt you, and for the times I made you feel unappreciated. You deserve patience, honesty, care and love — not just through words, but through the way I treat you every day.

I know that saying sorry doesn't automatically make everything better. I don't expect this little website to fix everything either. I just wanted to make something from my heart and remind you that your feelings matter to me.

I'm still learning, and I want to do better. I'll try to listen more, understand you better and show you through my actions that I mean what I say.

Thank you for the memories, the laughter and all the little moments that mean more to me than I can explain. You are important to me, Nurin.

I'm sorry, my love. ❤️`;

let typingTimer;
function typeMessage() {
  clearInterval(typingTimer);
  typedMessage.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    typedMessage.textContent += apology.charAt(i);
    i++;
    if (i >= apology.length) clearInterval(typingTimer);
  }, 24);
}

openButton.addEventListener("click", async () => {
  openButton.classList.add("opening");
  try {
    await music.play();
    musicText.textContent = "Pause music";
    musicIcon.textContent = "Ⅱ";
  } catch (e) {
    // Some browsers require a separate tap before audio can play.
  }
  setTimeout(() => {
    intro.classList.add("hidden");
    letterSection.classList.remove("hidden");
    letterSection.scrollIntoView({ behavior: "smooth" });
    typeMessage();
  }, 850);
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); musicText.textContent = "Pause music"; musicIcon.textContent = "Ⅱ"; }
    catch (e) { musicText.textContent = "Add music.mp3"; }
  } else {
    music.pause(); musicText.textContent = "Play music"; musicIcon.textContent = "♫";
  }
});

document.getElementById("replay").addEventListener("click", () => {
  typeMessage();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const heartContainer = document.querySelector(".hearts");
for (let i = 0; i < 14; i++) {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDelay = (Math.random() * 8) + "s";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";
  heart.style.fontSize = (12 + Math.random() * 15) + "px";
  heartContainer.appendChild(heart);
}
