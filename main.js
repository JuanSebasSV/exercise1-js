// 10. Función con botón
function saludo() {
  alert("Hola, bienvenido al curso práctico de JavaScript!");
}

// === EFECTO HUMO MORADO REALISTA ===
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
document.body.prepend(canvas);

canvas.style.position = "fixed";
canvas.style.top = "0";
canvas.style.left = "0";
canvas.style.width = "100%";
canvas.style.height = "100%";
canvas.style.zIndex = "-1"; // detrás del contenido

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --- Generar partículas tipo humo ---
const particles = [];
const numParticles = 50; // cantidad de humo
const color = "rgba(160, 64, 255,"; // morado suave

for (let i = 0; i < numParticles; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 120 + 80, // tamaño difuso
    dx: (Math.random() - 0.5) * 1.5, // movimiento más rápido
    dy: (Math.random() - 0.5) * 1.5,
    alpha: Math.random() * 0.2 + 0.05, // transparencia
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    ctx.beginPath();
    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
    grad.addColorStop(0, `${color}${p.alpha})`);
    grad.addColorStop(1, "transparent");

    ctx.fillStyle = grad;
    ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);

    p.x += p.dx;
    p.y += p.dy;

    // Reaparecer partículas que salgan del área
    if (p.x < -p.r || p.x > canvas.width + p.r) p.x = Math.random() * canvas.width;
    if (p.y < -p.r || p.y > canvas.height + p.r) p.y = Math.random() * canvas.height;
  }

  requestAnimationFrame(draw);
}

draw();
