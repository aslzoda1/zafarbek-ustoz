// Canvas 3D iOS Confetti (kutubxonasiz)
// COLOR: iOS Blue (asosiy) + 4 ta tilak rangi | SILVER: oq va iOS Gray
const COLOR = ["#007AFF", "#0A84FF", "#FF9500", "#FF3B30", "#34C759"];
const SILVER = ["#FFFFFF", "#F2F2F7", "#D1D1D6", "#AEAEB2", "#8E8E93"];

let canvas, ctx, raf, particles = [];

function ensure() {
  if (canvas) return;
  canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "60" });
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
}

function loop() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of particles) {
    p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g;
    p.x += p.vx + Math.sin(p.wob) * 0.6; p.y += p.vy;
    p.wob += p.wobS; p.rot += p.rotS; p.tilt += p.tiltS; p.life -= 1;
    const flip = Math.cos(p.tilt); // 3D aylanish illyuziyasi
    ctx.save();
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, flip);
    ctx.fillStyle = p.c;
    if (p.shape === 0) ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
    else if (p.shape === 1) { ctx.beginPath(); ctx.arc(0, 0, p.s / 3, 0, Math.PI * 2); ctx.fill(); }
    else ctx.fillRect(-p.s, -1, p.s * 2, 2.2);
    if (p.shine && flip > 0.6) { ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fillRect(-p.s / 2, -p.s / 4, p.s / 3, p.s / 2); }
    ctx.restore();
  }
  if (particles.length) raf = requestAnimationFrame(loop);
  else { cancelAnimationFrame(raf); raf = null; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

export function fireConfetti({ x = 0.5, y = 0.6, count = 140, spread = 70, angle = 90, power = 14 } = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) count = Math.round(count / 4);
  ensure();
  const ox = x * innerWidth, oy = y * innerHeight;
  for (let i = 0; i < count; i++) {
    const a = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
    const v = power * (0.55 + Math.random() * 0.6);
    const shine = Math.random() < 0.6;
    particles.push({
      x: ox, y: oy, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, g: 0.28 + Math.random() * 0.1,
      s: 7 + Math.random() * 7, c: (shine ? COLOR : SILVER)[(Math.random() * 5) | 0], shine,
      shape: Math.random() < 0.6 ? 0 : Math.random() < 0.5 ? 1 : 2,
      rot: Math.random() * 6.28, rotS: (Math.random() - 0.5) * 0.3,
      tilt: Math.random() * 6.28, tiltS: 0.08 + Math.random() * 0.12,
      wob: Math.random() * 6.28, wobS: 0.05 + Math.random() * 0.08, life: 220 + Math.random() * 80,
    });
  }
  if (!raf) raf = requestAnimationFrame(loop);
}

export function festiveShow() {
  fireConfetti({ x: 0.5, y: 0.7, count: 180, spread: 90, power: 17 });
  setTimeout(() => fireConfetti({ x: 0.1, y: 0.9, count: 110, angle: 62, spread: 45, power: 18 }), 350);
  setTimeout(() => fireConfetti({ x: 0.9, y: 0.9, count: 110, angle: 118, spread: 45, power: 18 }), 650);
  setTimeout(() => fireConfetti({ x: 0.5, y: 0.35, count: 120, spread: 360, power: 9 }), 1200);
}
