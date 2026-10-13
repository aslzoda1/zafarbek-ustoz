import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import { spotMove } from "./AnimatedText";
import { Code2, Gauge, Globe2, HeartHandshake, RotateCw } from "lucide-react";

// 4 ta tilak: iOS Blue · Orange · Red · Green
// Ranglar styles.css dagi --ios-* o'zgaruvchilardan olinadi, shuning uchun
// tungi rejimda avtomatik iOS dark variantlariga (#0A84FF, #FF9F0A, #FF453A, #30D158) o'tadi.
export const WISHES = [
  { id: "blue", color: "var(--ios-blue)", title: "Clean Logic", tag: "Toza mantiq", Icon: Code2,
    text: "Har bir murakkab masalani sodda va go'zal yechimga aylantira olasiz. Clean Code — sizning imzoingiz!" },
  { id: "orange", color: "var(--ios-orange)", title: "High Performance", tag: "Yuqori energiya", Icon: Gauge,
    text: "Energiyangiz har doim eng yuqori FPS'da, salomatligingiz 100% Lighthouse performansida bo'lsin!" },
  { id: "red", color: "var(--ios-red)", title: "Global Vision", tag: "Jahon miqyosi", Icon: Globe2,
    text: "Sizning loyihalaringiz va shogirdlaringiz jahon miqyosida e'tirof etilsin!" },
  { id: "green", color: "var(--ios-green)", title: "Respect & Thanks", tag: "Hurmat va rahmat", Icon: HeartHandshake,
    text: "Bizga bergan sabog'ingiz va sabringiz uchun chin dildan tashakkur!" },
];

// rangni shaffoflik bilan aralashtirish (light/dark ikkalasida ham ishlaydi)
const tint = (c, pct) => `color-mix(in srgb, ${c} ${pct}%, transparent)`;

// Atropos uslubidagi 3D tilt (kutubxonasiz)
function WishCard({ w, index }) {
  const [open, setOpen] = useState(false);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 220, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 220, damping: 18 });
  const gx = useTransform(mx, [0, 1], ["0%", "100%"]);
  const gy = useTransform(my, [0, 1], ["0%", "100%"]);
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,.45), transparent 55%)`);

  const move = (e) => {
    spotMove(e);
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { mx.set(0.5); my.set(0.5); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}>
      <motion.button type="button" onPointerMove={move} onPointerLeave={leave} onClick={() => setOpen((o) => !o)}
        aria-pressed={open} aria-label={`${w.title} tilagini ${open ? "yopish" : "ochish"}`}
        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
        className="spot group relative block w-full h-[clamp(280px,34vw,330px)] text-left outline-none rounded-[28px] focus-visible:ring-4"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", "--tw-ring-color": w.color, "--card": w.color }}>
        <motion.div className="relative w-full h-full preserve" animate={{ rotateY: open ? 180 : 0 }} transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}>
          {/* FRONT */}
          <div className="wish-face backface absolute inset-0 rounded-[28px] overflow-hidden glass p-[9%] flex flex-col">
            {/* rangli tuman: doim ozgina, hoverda kuchliroq */}
            <div className="absolute -right-[25%] -top-[25%] w-[80%] aspect-square rounded-full opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
              style={{ background: `radial-gradient(closest-side, ${tint(w.color, 30)}, transparent)` }} />
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out" style={{ background: "linear-gradient(110deg, transparent 35%, rgba(255,255,255,.35) 50%, transparent 65%)" }} />
            <motion.div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-50 transition-opacity duration-500" style={{ background: glare }} />
            <div className="relative flex items-center justify-between" style={{ transform: "translateZ(40px)" }}>
              <span className="grid place-items-center w-12 h-12 rounded-[16px] transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6"
                style={{ background: tint(w.color, 14), boxShadow: `inset 0 0 0 1px ${tint(w.color, 26)}` }}>
                <w.Icon size={22} strokeWidth={2} style={{ color: w.color }} />
              </span>
              <span className="w-2.5 h-2.5 rounded-full transition-transform duration-500 group-hover:scale-[1.8]" style={{ background: w.color, boxShadow: `0 0 0 4px ${tint(w.color, 18)}, 0 0 14px ${tint(w.color, 60)}` }} />
            </div>
            <div className="relative mt-auto" style={{ transform: "translateZ(50px)" }}>
              <p className="font-display font-semibold text-[12px] uppercase tracking-[0.32em]" style={{ color: w.color }}>{w.tag}</p>
              <h3 className="mt-3 font-display font-extrabold text-[clamp(1.3rem,1.9vw,1.6rem)] leading-[1.1] tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-1">{w.title}</h3>
              <div className="mt-5 h-[3px] w-full rounded-full overflow-hidden" style={{ background: "var(--glass-edge)" }}>
                <div className="h-full w-[18%] rounded-full group-hover:w-full transition-all duration-700 ease-out" style={{ background: w.color }} />
              </div>
              <p className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold" style={{ color: "var(--text-2)" }}>
                <RotateCw size={14} className="transition-transform duration-700 group-hover:rotate-180" /> Ochish uchun bosing
              </p>
            </div>
          </div>
          {/* BACK */}
          <div className="backface absolute inset-0 rounded-[28px] overflow-hidden glass-strong p-[9%] flex flex-col"
            style={{ transform: "rotateY(180deg)", boxShadow: `inset 0 0 0 1.5px ${tint(w.color, 45)}, var(--shadow)` }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(160deg, ${tint(w.color, 16)}, transparent 60%)` }} />
            <span className="relative grid place-items-center w-10 h-10 rounded-full" style={{ background: w.color }}>
              <w.Icon size={18} strokeWidth={2.2} color="#fff" />
            </span>
            <motion.p className="relative mt-6 font-display font-medium text-[clamp(1rem,1.4vw,1.12rem)] leading-[1.6] tracking-[-0.01em]"
              initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : 10 }} transition={{ delay: open ? 0.35 : 0, duration: 0.5 }}>
              “{w.text}”
            </motion.p>
            <p className="relative mt-auto font-code text-[13px]" style={{ color: w.color }}>— {w.title.toLowerCase().replace(/ & | /g, "_")}()</p>
          </div>
        </motion.div>
      </motion.button>
    </motion.div>
  );
}

export default function WishCards() {
  return (
    <div className="grid grid-cols-1 min-[560px]:grid-cols-2 lg:grid-cols-4 gap-5">
      {WISHES.map((w, i) => <WishCard key={w.id} w={w} index={i} />)}
    </div>
  );
}
