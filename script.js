//////////////////////////////
// Elements
//////////////////////////////

const btn = document.getElementById("startBtn");
const text1 = document.getElementById("text1");
const photo = document.getElementById("photo");
const text2 = document.getElementById("text2");
const music = document.getElementById("music");

//////////////////////////////
// Show / Hide helpers
//////////////////////////////

function show(el) {
  el.classList.add("show");
}

function hide(el) {
  el.classList.remove("show");
}

//////////////////////////////
// Button step system
//////////////////////////////

let step = 0;

btn.onclick = () => {
  // play music only once
  if (step === 0) {
    music.play();
  }

  // hide everything
  hide(text1);
  hide(photo);
  hide(text2);

  step++;

  if (step === 1) {
    show(text1);
    btn.innerText = "Next ❤️";
  }

  else if (step === 2) {
    show(photo);
  }

  else if (step === 3) {
    show(text2);
    btn.style.display = "none"; // end
  }
};

//////////////////////////////
// Floating Hearts ❤️
//////////////////////////////

const hearts = [];

function spawnHeart() {
  hearts.push({
    x: Math.random() * window.innerWidth,
    y: -20,
    speed: 1 + Math.random() * 2
  });
}

function animateHearts() {
  document.querySelectorAll(".heart").forEach(h => h.remove());

  hearts.forEach(h => {
    h.y += h.speed;

    const el = document.createElement("div");
    el.className = "heart";
    el.innerHTML = "❤️";
    el.style.left = h.x + "px";
    el.style.top = h.y + "px";
    document.body.appendChild(el);
  });

  requestAnimationFrame(animateHearts);
}

setInterval(spawnHeart, 400);
animateHearts();

//////////////////////////////
// Cinematic Fireworks 🎆
//////////////////////////////

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function createFirework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height;

  for (let i = 0; i < 50; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 7,
      vy: (Math.random() - 0.5) * 7,
      life: 70,
      color: `hsl(${330 + Math.random() * 40},100%,60%)`
    });
  }
}

function animateFireworks() {
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life--;

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });

  requestAnimationFrame(animateFireworks);
}

setInterval(createFirework, 900);
animateFireworks();

//////////////////////////////
// Resize fix
//////////////////////////////

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
