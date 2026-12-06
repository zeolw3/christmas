/*
 * PERSONALIZE THIS FILE:
 * 1. Change herName.
 * 2. Change each gift's title, hint and message.
 * 3. Add your own files under assets/ and put their relative paths in media.
 *    Supported media: image, video, slideshow (array of image paths), or null.
 * 4. Add your song as assets/our-song.mp3 (or use your own path).
 */
const CONFIG = {
  herName: "my favorite person",
  song: "assets/our-song.mp3",
  gifts: [
    { title: "A little memory", hint: "A moment I keep close", emoji: "🎞️", message: "This is where you can write a favorite memory or a little love note.", media: null, mediaType: "message" },
    { title: "A tiny surprise", hint: "Made with you in mind", emoji: "🎀", message: "Add a message for this present here.", media: null, mediaType: "message" },
    { title: "One more thing", hint: "Save this one for last", emoji: "💌", message: "Your final little surprise goes here. Merry Christmas, my love!", media: null, mediaType: "message" }
  ]
};

document.title = `Merry Christmas, ${CONFIG.herName}`;
document.getElementById("herName").textContent = CONFIG.herName;
const grid = document.getElementById("giftGrid");
CONFIG.gifts.forEach((gift, index) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "gift-card";
  card.setAttribute("aria-label", `Open present ${index + 1}: ${gift.title}`);
  card.innerHTML = `<span class="gift-emoji">${gift.emoji}</span><span class="gift-number">PRESENT NO. 0${index + 1}</span><h3>${gift.title}</h3><p>${gift.hint}</p>`;
  card.addEventListener("click", () => openGift(gift));
  grid.append(card);
});

const modal = document.getElementById("giftModal");
function openGift(gift) {
  document.getElementById("modalTitle").textContent = gift.title;
  const content = document.getElementById("modalContent");
  content.replaceChildren();
  if (gift.mediaType === "video" && gift.media) {
    const video = document.createElement("video"); video.src = gift.media; video.controls = true; video.playsInline = true; content.append(video);
  } else if (gift.mediaType === "image" && gift.media) {
    const image = document.createElement("img"); image.src = gift.media; image.alt = gift.title; content.append(image);
  } else if (gift.mediaType === "slideshow" && gift.media?.length) {
    const wrap = document.createElement("div"); wrap.className = "slideshow";
    gift.media.forEach((src, i) => { const image = document.createElement("img"); image.src = src; image.alt = `${gift.title}, memory ${i + 1}`; wrap.append(image); });
    content.append(wrap);
  } else {
    const message = document.createElement("p"); message.className = "message"; message.textContent = gift.message; content.append(message);
  }
  modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); document.querySelector(".close").focus();
}
function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); }
modal.addEventListener("click", event => { if (event.target.hasAttribute("data-close")) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) closeModal(); });

const song = document.getElementById("song");
song.src = CONFIG.song;
const musicButton = document.getElementById("musicButton");
musicButton.addEventListener("click", async () => {
  if (song.paused) {
    try { await song.play(); document.getElementById("musicLabel").textContent = "Pause our song"; musicButton.setAttribute("aria-label", "Pause music"); }
    catch { document.getElementById("musicLabel").textContent = "Add your song in assets"; }
  } else { song.pause(); document.getElementById("musicLabel").textContent = "Play our song"; musicButton.setAttribute("aria-label", "Play music"); }
});
