const PASSWORD_HASH = "ff7c180c26efaf667bf57ebedb4e350dd3967768b0cc59703a849df03feeaed7";
const passwordScreen = document.querySelector("#passwordScreen");
const passwordForm = document.querySelector("#passwordForm");
const passwordInput = document.querySelector("#passwordInput");
const passwordError = document.querySelector("#passwordError");
const siteContent = document.querySelector("#siteContent");
const celebrationRain = document.querySelector("#celebrationRain");

async function hashPassword(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function startCelebrationRain() {
  const decorations = ["🌸", "💗", "🌷", "💖", "🌸", "💕"];

  for (let index = 0; index < 36; index += 1) {
    const particle = document.createElement("span");
    const delay = Math.random() * 1.2;
    const duration = 4 + Math.random() * 2;

    particle.className = "celebration-particle";
    particle.textContent = decorations[Math.floor(Math.random() * decorations.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.setProperty("--particle-size", `${18 + Math.random() * 18}px`);
    particle.style.setProperty("--fall-delay", `${delay}s`);
    particle.style.setProperty("--fall-duration", `${duration}s`);
    particle.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    particle.style.setProperty("--spin", `${Math.random() * 360 - 180}deg`);
    celebrationRain.appendChild(particle);
    window.setTimeout(() => particle.remove(), (delay + duration) * 1000);
  }
}

async function unlockSite() {
  passwordScreen.classList.add("hidden");
  siteContent.hidden = false;
  sessionStorage.setItem("birthdayUnlocked", "true");
  passwordInput.blur();
  startCelebrationRain();
}

if (sessionStorage.getItem("birthdayUnlocked") === "true") {
  unlockSite();
} else {
  passwordInput.focus();
}

passwordForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  passwordError.textContent = "";

  try {
    const hash = await hashPassword(passwordInput.value);
    if (hash === PASSWORD_HASH) {
      await unlockSite();
    } else {
      passwordError.textContent = "Wrong password. Try again.";
      passwordInput.select();
    }
  } catch {
    passwordError.textContent = "Could not verify the password.";
  }
});

const memories = [
  "God I miss you so much it's actually unfair I just wanna be in your arms and forget about everything else.",
  "I hope I'm lucky enough to spend the rest of my life loving you because honestly I can't imagine a future that doesn't have you in it.",
  "All I want is to see you happy and living the life you've always dreamed of You deserve every beautiful thing in this world.",
  "I can't wait to marry you and finally call you my husband I wanna spend forever being your girl.",
  "I love you more than you'll ever know and I swear my heart has never wanted anyone the way it wants you.",
  "happy birthday to koty boty kbnoty toty frtoty helwa so8antotyy love u awi my baby 7beb mamyyy 💋💞🌸"
];

const gallery = document.querySelector("#gallery");

memories.forEach((caption, index) => {
  const number = index + 1;
  const card = document.createElement("article");
  card.className = "memory-card";
  card.style.animationDelay = `${index * 0.07}s`;

  card.innerHTML = `
    <div class="photo-frame">
      <img
        src="photos/photo${number}.jpeg"
        alt="Birthday memory ${number}"
      >
    </div>
    <p class="caption">${caption}</p>
  `;

  gallery.appendChild(card);
});
