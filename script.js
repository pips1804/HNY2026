// --- RESPONSIVE GALLERY LOGIC ---
const galleryContainer = document.getElementById("galleryContainer");
let cards = Array.from(document.querySelectorAll(".polaroid"));

function initGallery() {
  const isMobile = window.innerWidth < 768;

  if (isMobile) {
    cards.forEach((card, index) => {
      card.style.zIndex = cards.length - index;
      let randomRot = Math.random() * 10 - 5;
      card.style.transform = `rotate(${randomRot}deg)`;
      card.style.position = "absolute";
    });
  } else {
    cards.forEach((card) => {
      card.style.zIndex = "";
      card.style.transform = "";
      card.style.position = "";
    });
  }
}

initGallery();
window.addEventListener("resize", initGallery);

// --- NEXT PHOTO FUNCTION (Mobile) ---
function nextPhoto() {
  if (window.innerWidth >= 768) return;

  const topCard = cards[0];

  if (topCard.classList.contains("flipped")) {
    topCard.classList.remove("flipped");
  }

  topCard.classList.add("fly-out");

  setTimeout(() => {
    galleryContainer.appendChild(topCard);
    topCard.classList.remove("fly-out");
    cards = Array.from(document.querySelectorAll(".polaroid"));
    initGallery();
  }, 500);
}

function flipCard(card) {
  card.classList.toggle("flipped");
}

// --- ENVELOPE LOGIC ---
const envelope = document.getElementById("envelope");
let isAnimating = false;

envelope.addEventListener("click", function () {
  if (
    !this.classList.contains("open") &&
    !this.classList.contains("closing") &&
    !isAnimating
  ) {
    this.classList.add("open");
  }
});

function closeEnvelope(event) {
  event.stopPropagation();
  if (isAnimating) return;
  isAnimating = true;
  envelope.classList.add("closing");
  setTimeout(() => {
    envelope.classList.remove("open");
    envelope.classList.remove("closing");
    isAnimating = false;
  }, 800);
}

// --- GLOBAL FLOATING HEARTS ---
function createHearts() {
  // Target the fixed container instead of hero
  const container = document.getElementById("heart-container");
  const heartCount = 2; // Add fewer at a time, but continuously

  for (let i = 0; i < heartCount; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("bg-heart");
      heart.innerHTML = "❤";
      heart.style.left = Math.random() * 100 + "%";

      // Vary size significantly for depth
      const size = Math.random() * 20 + 10;
      heart.style.fontSize = size + "px";

      // Random speed
      heart.style.animationDuration = Math.random() * 10 + 10 + "s";

      container.appendChild(heart);

      // Remove after animation finishes
      setTimeout(() => {
        heart.remove();
      }, 20000);
    }, i * 500);
  }
}

// Run continuously
setInterval(createHearts, 1000);
createHearts();
