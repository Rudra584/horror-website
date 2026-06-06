// ====== AUDIO ======
const heartbeat = document.getElementById("audio-heartbeat");
const whisperAudio = document.getElementById("audio-whisper");
const screamAudio = document.getElementById("audio-scream");

// Play heartbeat & whisper on first click
document.body.addEventListener("click", () => {
  heartbeat.volume = 0.5;
  heartbeat.play().catch(() => {});
  whisperAudio.volume = 0.3;
  whisperAudio.play().catch(() => {});
}, { once: true });

// Occasionally play random whisper
setInterval(() => {
  whisperAudio.currentTime = 0;
  whisperAudio.play().catch(() => {});
}, 15000);

// Occasionally play random scream
setInterval(() => {
  if (Math.random() < 0.2) {
    screamAudio.currentTime = 0;
    screamAudio.play().catch(() => {});
  }
}, 30000);

// ====== RED TITLE FLICKER ======
const flickerTitle = document.querySelector(".neon-flicker");
function flicker() {
  flickerTitle.style.opacity = Math.random() < 0.5 ? 0.4 : 1;
  setTimeout(flicker, 200 + Math.random() * 300);
}
flicker();

// ====== MODAL + REVIEW SYSTEM ======
const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalStory = document.getElementById("modal-story");
const reviewForm = document.getElementById("review-form");
const reviewText = document.getElementById("review-text");
const reviewsContainer = document.getElementById("reviews");
const stars = document.querySelectorAll(".star");
let selectedStar = 0;
let currentKey = "";

// Open modal
cards.forEach(card => {
  card.addEventListener("click", () => {
    currentKey = card.dataset.key;
    modalTitle.textContent = card.dataset.title;
    modalMeta.textContent = `${card.dataset.year} — ${card.dataset.genre}`;
    modalStory.textContent = card.dataset.story;
    modal.style.display = "flex";
    loadReviews();
  });
});

// Close modal
document.querySelector(".modal-close").addEventListener("click", () => {
  modal.style.display = "none";
});

// Star rating
stars.forEach(star => {
  star.addEventListener("click", () => {
    selectedStar = parseInt(star.dataset.val);
    stars.forEach(s => s.classList.remove("selected"));
    for (let i = 0; i < selectedStar; i++) stars[i].classList.add("selected");
    saveReview();
  });
});

// Save review in localStorage
function saveReview() {
  if (!currentKey) return;
  let existing = JSON.parse(localStorage.getItem(currentKey) || "[]");
  existing.push({ star: selectedStar || 0, text: reviewText.value || "" });
  localStorage.setItem(currentKey, JSON.stringify(existing));
  loadReviews();
  reviewText.value = "";
  selectedStar = 0;
  stars.forEach(s => s.classList.remove("selected"));
}

// Load reviews
function loadReviews() {
  let existing = JSON.parse(localStorage.getItem(currentKey) || "[]");
  reviewsContainer.innerHTML = "";
  existing.forEach(r => {
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `<span>${"★".repeat(r.star)}${"☆".repeat(5 - r.star)}</span> <p>${r.text}</p>`;
    reviewsContainer.appendChild(div);
  });
}

// Handle form submit
reviewForm.addEventListener("submit", e => {
  e.preventDefault();
  saveReview();
});

// ====== SEARCH BAR FUNCTIONALITY ======
const searchBar = document.getElementById("search-bar");
const allCards = document.querySelectorAll(".card");

searchBar.addEventListener("input", () => {
  const query = searchBar.value.toLowerCase().trim();
  allCards.forEach(card => {
    const title = card.dataset.title.toLowerCase();
    const genre = card.dataset.genre.toLowerCase();
    const year = card.dataset.year.toLowerCase();
    card.style.display = (title.includes(query) || genre.includes(query) || year.includes(query)) ? "block" : "none";
  });
});

// ====== JUMPSCARE ======
const jumpscare = document.getElementById("jumpscare");
const jumpscareAudio = document.getElementById("jumpscare-audio");

function triggerJumpScare() {
  jumpscare.style.display = "block";   // full screen ghost
  jumpscareAudio.currentTime = 0;
  jumpscareAudio.play().catch(() => {});
  document.body.classList.add("flicker", "shake");

  setTimeout(() => {
    jumpscare.style.display = "none";
    document.body.classList.remove("flicker", "shake");
  }, 2500);
}

// Trigger jumpscare only when clicking outside cards, form, search bar, and modal close
document.body.addEventListener("click", (e) => {
  const form = document.getElementById("contact-them");
  const search = document.getElementById("search-bar");
  const modalClose = document.querySelector(".modal-close");

  if (
    e.target.closest(".card") || 
    (form && form.contains(e.target)) || 
    (search && search.contains(e.target)) || 
    (modalClose && modalClose.contains(e.target))
  ) return;

  triggerJumpScare();
});

// ====== CONTACT FORM NOTIFICATIONS ======
const contactForm = document.getElementById("contact-them");
const notification = document.getElementById("spooky-notification");

contactForm.addEventListener("input", () => {
  const fields = contactForm.querySelectorAll("input, textarea");
  fields.forEach((field) => {
    field.style.borderColor = "darkred";
    field.style.boxShadow = "0 0 15px red";
  });
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const messages = [
    "THEM have seen your fear… 👁️💀",
    "Your whispers have awakened THEM… ⚰️",
    "Beware… THEY are watching you now… 😈",
    "The darkness knows your name… 🕯️",
    "THEM hunger for more… 🖤"
  ];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  notification.textContent = randomMessage;
  notification.style.opacity = "1";
  notification.style.top = `${Math.random() * 50 + 10}px`;

  setTimeout(() => {
    notification.style.opacity = "0";
  }, 3000);

  contactForm.reset();
});
