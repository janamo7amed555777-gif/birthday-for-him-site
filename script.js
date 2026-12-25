const memories = [
  "God I miss you so much it's actually unfair I just wanna be in your arms and forget about everything else.",
  "I hope I'm lucky enough to spend the rest of my life loving you because honestly I can't imagine a future that doesn't have you in it.",
  "All I want is to see you happy and living the life you've always dreamed of You deserve every beautiful thing in this world.",
  "I can't wait to marry you and finally call you my husband I wanna spend forever being your girl.",
  "I love you more than you'll ever know and I swear my heart has never wanted anyone the way it wants you.",
  "happy birthday to koty boty kbnoty toty frtoty helwa so8antotyy love u awi my baby 7beb mamyyy 💋💞🌸"
];

const gallery = document.querySelector("#gallery");
const savedPhotos = JSON.parse(localStorage.getItem("birthdayPhotos") || "{}");

memories.forEach((caption, index) => {
  const number = index + 1;
  const card = document.createElement("article");
  card.className = "memory-card";
  card.style.animationDelay = `${index * 0.07}s`;

  card.innerHTML = `
    <div class="photo-frame">
      <img
        src="${savedPhotos[number] || `photos/photo${number}.svg`}"
        alt="Birthday memory ${number}"
      >
      <label class="upload-button" aria-label="Change photo ${number}">
        Change photo
        <input type="file" accept="image/*" data-photo="${number}">
      </label>
    </div>
    <p class="caption">${caption}</p>
  `;

  gallery.appendChild(card);
});

document.querySelectorAll('input[type="file"]').forEach((input) => {
  input.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const number = event.target.dataset.photo;
      const img = event.target.closest(".photo-frame").querySelector("img");
      img.src = reader.result;

      const latestPhotos = JSON.parse(localStorage.getItem("birthdayPhotos") || "{}");
      latestPhotos[number] = reader.result;

      try {
        localStorage.setItem("birthdayPhotos", JSON.stringify(latestPhotos));
      } catch {
        alert("This photo is too large to save in the browser. Please use a smaller image.");
      }
    };
    reader.readAsDataURL(file);
  });
});

document.querySelector("#resetPhotos").addEventListener("click", () => {
  localStorage.removeItem("birthdayPhotos");
  window.location.reload();
});
