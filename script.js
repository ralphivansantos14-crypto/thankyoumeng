// CONTINUOUS FLOATING HEARTS
const heartContainer = document.querySelector(".floating-hearts");

function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = Math.random() > 0.5 ? "🤍" : "🩵";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (6 + Math.random() * 6) + "s";
    heart.style.fontSize = (3 + Math.random() * 3) + "vw";
    heart.style.opacity = 0.8;
    heartContainer.appendChild(heart);

    // Remove after animation
    setTimeout(() => { heart.remove(); }, (6 + Math.random() * 6) * 1000);
}

// Spawn hearts continuously
setInterval(() => { createHeart(); }, 300);

// ENVELOPE FLAP + MUSIC + TRANSITION
function openLetter() {
    const music = document.getElementById("bgMusic");
    const flap = document.getElementById("flap");

    // Play music
    music.play();

    // Animate flap open
    flap.classList.add("open");

    // Show sparkles
    const sparkles = document.querySelector(".sparkles");
    sparkles.style.display = "block";

    // Go to letter page after animation
    setTimeout(() => { window.location.href = "letter.html"; }, 900);
}

// LETTER PAGE FUNCTIONS
function revealMessage() {
    document.getElementById("message").style.display = "block";
}

function goGallery() {
    window.location.href = "gallery.html";
}

// GALLERY PAGE FUNCTIONS
let currentPhoto = 1;
function nextPhoto() {
    currentPhoto++;
    if (currentPhoto <= 4) {
        document.getElementById("photo").src = "pic" + currentPhoto + ".jpg";
    } else {
        document.querySelector(".main-btn").style.display = "none";
        document.getElementById("finalMessage").style.display = "block";
    }
}