// ==========================
// SCROLL TO MEMORIES
// ==========================
function scrollToMemories() {
    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });
}

function showSurprise() {

    document.getElementById("surprisePopup").style.display = "flex";

    // Glitter Explosion
    for(let i = 0; i < 60; i++) {

        let sparkle = document.createElement("div");

        sparkle.className = "sparkle";

        sparkle.style.left =
            window.innerWidth / 2 + "px";

        sparkle.style.top =
            window.innerHeight / 2 + "px";

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }
}

function closeSurprise() {
    document.getElementById("surprisePopup").style.display = "none";
}

// ==========================
// PLAY MUSIC
// ==========================
function playMusic() {
    const audio = document.getElementById("music");

    audio.play()
        .then(() => {
            console.log("Music started");
        })
        .catch(err => {
            console.log("Audio Error:", err);
        });
}
function toggleMusic() {
    let audio = document.getElementById("music");

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// ==========================
// CURSOR SPARKLE
// ==========================
document.addEventListener("mousemove", (e) => {
    let sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
});

// ==========================
// GLITTER STARS
// ==========================
const glitter = document.getElementById("glitter");

if (glitter) {
    for (let i = 0; i < 120; i++) {
        let star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        glitter.appendChild(star);
    }
}

// ==========================
// IMAGE POPUP
// ==========================
function openImage(img) {
    document.getElementById("popup").style.display = "flex";
    document.getElementById("popupImg").src = img.src;
}

function closeImage() {
    document.getElementById("popup").style.display = "none";
}

// ==========================
// CONFETTI
// ==========================
function confettiBlast() {

    for (let i = 0; i < 80; i++) {

        let confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "vw";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}