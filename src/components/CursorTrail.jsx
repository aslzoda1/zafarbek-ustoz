import { useEffect, useRef } from "react";

// Sichqoncha ketidan ergashuvchi neon zarrachalar
export default function CursorTrail() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current, ctx = c.getContext("2d");
    let parts = [], raf, hue = 0;
    const resize = () => { const d = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * d; c.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    resize();
    const dark = () => document.documentElement.getAttribute("data-theme") === "dark";
    const cols = ["0,122,255", "90,170,255", "174,174,178"]; // iOS blue · light blue · iOS gray
    const move = (e) => {
      for (let i = 0; i < 1; i++) parts.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.4, vy: (Math.random() - 0.5) * 1.4 - 0.4, r: 1.2 + Math.random() * 1.6, life: 1, c: cols[(hue++ >> 2) % cols.length] });
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.globalCompositeOperation = dark() ? "lighter" : "source-over";
      parts = parts.filter((p) => (p.life -= 0.028) > 0);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.life + 0.5, 0, 6.283);
        ctx.fillStyle = `rgba(${p.c},${p.life})`; ctx.shadowColor = `rgba(${p.c},1)`; ctx.shadowBlur = 8; ctx.fill();
      }
      raf = parts.length ? requestAnimationFrame(tick) : null;
      if (!raf) ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    addEventListener("pointermove", move); addEventListener("resize", resize);
    return () => { removeEventListener("pointermove", move); removeEventListener("resize", resize); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 w-full h-full pointer-events-none z-[55]" />;
}
