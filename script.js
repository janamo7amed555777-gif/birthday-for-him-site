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
