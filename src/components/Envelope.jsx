import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import Cake from "./Cake";
import { SplitLetters, WordReveal, Signature } from "./AnimatedText";
import { fireConfetti } from "../lib/confetti";

const EASE = [0.65, 0, 0.35, 1];
const SOFT = [0.22, 1, 0.36, 1];

function GlassParticles({ n = 12 }) {
  const dots = useMemo(
    () => Array.from({ length: n }, (_, i) => ({
      left: `${(i * 61) % 100}%`, top: `${(i * 37 + 11) % 100}%`, size: 2 + ((i * 7) % 4),
      dur: 5 + ((i * 13) % 5), delay: (i % 6) * 0.6, dx: ((i % 5) - 2) * 6,
    })), [n]);
  return (
    <div className="pointer-events-none absolute inset-[-14%]" aria-hidden="true">
      {dots.map((d, i) => (
        <motion.span key={i} className="absolute rounded-full"
          style={{ left: d.left, top: d.top, width: d.size, height: d.size, background: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }}
          animate={{ y: [0, -22, 0], x: [0, d.dx, 0], opacity: [0, 0.9, 0] }}
          transition={{ duration: d.dur, delay: d.delay, repeat: Infinity, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/*
  Bosqichlar:
  closed  -> konvert yopiq, muhr joyida
  opening -> muhr yo'qoladi, qopqoq ochiladi, maktub yuqoriga chiqadi
  open    -> to'liq maktub
  closing -> maktub kichrayib konvertga tushadi, qopqoq yopiladi, muhr qaytadi
*/
export default function Envelope({ onOpened, festive }) {
  const [phase, setPhase] = useState("closed");
  const [step, setStep] = useState(0); // closing ichki qadamlari
  const [lit, setLit] = useState(true);
  const timers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    onOpened?.();
    later(() => setPhase("open"), 1350);
  };

  const close = () => {
    if (phase !== "open") return;
    setStep(0);
    setPhase("closing");
    later(() => setStep(1), 650);   // maktub ichkariga tushadi
    later(() => setStep(2), 1350);  // qopqoq yopiladi
    later(() => setStep(3), 1950);  // muhr bosiladi
    later(() => { setPhase("closed"); setStep(0); setLit(true); }, 2500);
  };

  const blow = (e) => {
    if (!lit) { setLit(true); return; }
    setLit(false);
    const r = e.currentTarget.getBoundingClientRect();
    fireConfetti({ x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height * 0.2) / innerHeight, count: festive ? 140 : 80, spread: 70, power: 11 });
  };

  // konvert holatlari
  const flapOpen = phase === "opening" || (phase === "closing" && step < 2);
  const letterUp = phase === "opening" || (phase === "closing" && step < 1);
  const sealOn = phase === "closed" || (phase === "closing" && step >= 3);
  const glow = phase === "opening" || phase === "closing";

  return (
    <div className="relative mx-auto w-full flex flex-col items-center" style={{ perspective: 1400 }}>
      <AnimatePresence mode="wait">
        {phase !== "open" ? (
          <motion.div key="env" className="relative w-[78%] max-w-[420px] pt-[10%]"
            initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24, filter: "blur(6px)", transition: { duration: 0.45 } }}
            transition={{ duration: 0.5, ease: SOFT }}>
            <GlassParticles />
            <motion.button
              type="button" onClick={open} aria-label="Konvertni ochish" disabled={phase !== "closed"}
              className="relative block w-full aspect-[3/2] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-[20px] disabled:cursor-default"
              animate={phase === "closed" ? { y: [0, -8, 0] } : { y: 0 }}
              transition={phase === "closed" ? { duration: 5.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
              whileHover={phase === "closed" ? { scale: 1.025, rotateX: 4 } : {}}
              whileTap={phase === "closed" ? { scale: 0.985 } : {}}
              style={{ perspective: 1200 }}>
              {/* orqa devor */}
              <div className="absolute inset-0 rounded-[20px] env-paper glass"
                style={{ boxShadow: glow ? "0 0 70px 4px color-mix(in srgb, var(--accent) 45%, transparent), var(--shadow)" : "var(--shadow)", transition: "box-shadow .8s ease" }} />
              {/* ichidagi maktub */}
              <motion.div className="absolute left-[7%] right-[7%] top-[7%] h-[82%] rounded-[12px]"
                style={{ background: "var(--paper)", boxShadow: "0 6px 20px rgba(0,0,0,.1)", zIndex: 1 }}
                initial={phase === "closing" ? { y: "-58%", scale: 1 } : false}
                animate={letterUp ? { y: "-58%" } : { y: 0 }}
                transition={{ delay: phase === "opening" ? 0.6 : 0, duration: 0.7, ease: SOFT }}>
                <div className="p-[9%] flex flex-col gap-[8%] h-full">
                  <div className="h-[7%] w-[38%] rounded-full" style={{ background: "var(--accent)", opacity: 0.8 }} />
                  {[88, 74, 82, 56].map((w) => <div key={w} className="h-[4%] rounded-full" style={{ width: `${w}%`, background: "var(--ink-soft)" }} />)}
                </div>
              </motion.div>
              {/* old cho'ntak */}
              <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 w-full h-full rounded-[20px]" style={{ zIndex: 2 }} aria-hidden="true">
                <defs>
                  <linearGradient id="pocket" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style={{ stopColor: "var(--glass-strong)" }} /><stop offset="1" style={{ stopColor: "var(--glass)" }} />
                  </linearGradient>
                </defs>
                <path d="M0 14 Q0 0 14 0 L150 118 L14 200 Q0 200 0 186 Z" style={{ fill: "var(--glass)" }} />
                <path d="M300 14 Q300 0 286 0 L150 118 L286 200 Q300 200 300 186 Z" style={{ fill: "var(--glass)" }} />
                <path d="M0 186 L150 96 L300 186 Q300 200 286 200 L14 200 Q0 200 0 186 Z" fill="url(#pocket)" style={{ stroke: "var(--glass-border)" }} strokeWidth="1" />
                <path d="M4 194 L150 104 L296 194" fill="none" style={{ stroke: "var(--accent)" }} strokeOpacity=".55" strokeWidth=".8" />
              </svg>
              {/* qopqoq */}
              <motion.div className="absolute left-0 right-0 top-0 h-[60%]"
                style={{ transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
                initial={phase === "closing" ? { rotateX: 180, zIndex: 0 } : false}
                animate={flapOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 3 }}
                transition={{ rotateX: { duration: 0.7, ease: EASE }, zIndex: { delay: flapOpen ? 0.35 : 0.3 } }}>
                <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="w-full h-full" aria-hidden="true">
                  <path d="M14 0 H286 Q300 0 296 8 L160 114 Q150 121 140 114 L4 8 Q0 0 14 0 Z" style={{ fill: "var(--glass-strong)", stroke: "var(--accent)" }} strokeOpacity=".6" strokeWidth=".8" />
                </svg>
              </motion.div>
              {/* muhr */}
              <motion.div className="absolute left-1/2 top-[60%] w-[17%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full grid place-items-center"
                style={{ zIndex: 4, background: "radial-gradient(circle at 34% 28%, #9fd0ff, #2f95ff 42%, #0a6fe0 72%, #0050b8 100%)", boxShadow: "0 8px 22px rgba(0,122,255,.38), inset 0 -3px 6px rgba(0,40,110,.35), inset 0 2px 3px rgba(255,255,255,.6)" }}
                initial={phase === "closing" ? { scale: 0, opacity: 0 } : false}
                animate={sealOn ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0, rotate: 90 }}
                transition={sealOn && phase === "closing" ? { type: "spring", stiffness: 380, damping: 14 } : { duration: 0.35 }}>
                <span className="font-script leading-none text-[clamp(1.6rem,5vw,2.6rem)]" style={{ color: "#ffffff", textShadow: "0 1px 2px rgba(0,40,110,.45)" }}>Z</span>
              </motion.div>
            </motion.button>
            <motion.p className="mt-[7%] text-center font-display font-medium text-[13px] tracking-[0.32em] uppercase" style={{ color: "var(--text-2)" }}
              animate={{ opacity: phase === "closed" ? [0.45, 1, 0.45] : 0 }} transition={{ duration: 2.6, repeat: Infinity }}>
              Tabrikni ochish
            </motion.p>
          </motion.div>
        ) : (
          <motion.article key="letter"
            initial={{ opacity: 0, y: -40, scale: 0.94, rotateX: 14, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 140, scale: 0.42, rotateX: -20, filter: "blur(6px)", transition: { duration: 0.6, ease: EASE } }}
            transition={{ duration: 0.9, ease: SOFT }}
            className="glass-strong relative w-full max-w-[680px] rounded-[28px] px-[7%] pt-[7%] pb-[6%]">
            <motion.button type="button" onClick={close} aria-label="Tabrikni yopish"
              whileHover={{ rotate: 90, scale: 1.08 }} whileTap={{ scale: 0.92 }}
              className="absolute right-[4%] top-[4%] z-10 grid place-items-center w-10 h-10 rounded-full glass outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
              <X size={18} strokeWidth={2} />
            </motion.button>
            <p className="relative text-center font-display font-semibold text-[12px] tracking-[0.42em] uppercase" style={{ color: "var(--accent)" }}>✦&nbsp; Congratulations &nbsp;✦</p>
            <div className="relative mt-[5%] mb-2"><Cake lit={lit} onBlow={blow} /></div>
            <p className="relative text-center text-[14px] font-medium h-5" style={{ color: "var(--text-2)" }}>
              {lit ? "Tilak qiling va shamlarni puflang" : "Tilagingiz qabul qilindi ✦"}
            </p>
            <h2 className="relative mt-[6%] text-center font-display font-extrabold tracking-[-0.045em] leading-[1.1] text-[clamp(1.5rem,3.8vw,2.5rem)]">
              <SplitLetters text="Tavallud kuningiz" delay={0.3} stagger={0.025} />{" "}
              <SplitLetters text="muborak," accent delay={0.75} stagger={0.03} />{" "}
              <SplitLetters text="ustoz." delay={1} stagger={0.03} />
            </h2>
           <div className="hairline mx-auto my-[5%] w-[40%]" />
<div className="relative space-y-4 text-[clamp(1rem,1.5vw,1.1rem)] leading-[1.8]" style={{ color: "var(--text)" }}>
  
  {/* First text with soft glowing background */}
  <div className="relative rounded-2xl px-5 py-4 overflow-hidden">
    <div 
      className="absolute inset-0 opacity-60"
      style={{
        background: "linear-gradient(135deg, rgba(255,215,150,0.18), rgba(255,180,200,0.14), rgba(180,220,255,0.16))",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.15)",
        borderRadius: "1rem",
      }}
    />
    <div className="relative font-bold tracking-wide">
      <WordReveal 
        delay={1.2} 
        text="Umringiz uzoq, fayzli va barokatli bo'lsin, mustahkam sog'lik, cheksiz baxt va quvonch hamma vaqt hamrohiz bo'lsin." 
      />
    </div>
  </div>

  {/* Second text with elegant gradient background */}
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 2.1, duration: 0.7 }}
    className="relative rounded-2xl px-5 py-4 overflow-hidden"
  >
    <div 
      className="absolute inset-0 opacity-50"
      style={{
        background: "linear-gradient(135deg, rgba(200,180,255,0.2), rgba(255,200,220,0.18), rgba(180,255,220,0.15))",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "1rem",
      }}
    />
    <p className="relative font-bold tracking-wide" style={{ color: "var(--text-2)" }}>
      Inshallah bu yangi yoshizda ko'nglingizdagi barcha orzu-niyatringizga, maqsadlarizga ortig'i bilan erishib yuring.
    </p>
  </motion.div>

</div>
            <div className="relative mt-[7%] flex flex-wrap items-end justify-between gap-4">
              <motion.button type="button" onClick={close} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
                className="ring-chip relative glass rounded-full h-11 px-5 inline-flex items-center gap-2 font-display font-semibold text-[13px] tracking-[0.16em] uppercase outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true"><rect x=".75" y=".75" width="14.5" height="10.5" rx="2" stroke="currentColor" strokeWidth="1.5" /><path d="M1 1.5 8 7l7-5.5" stroke="currentColor" strokeWidth="1.5" /></svg>
                Konvertga solish
              </motion.button>
              <div className="flex items-end gap-3 ml-auto">
                <span className="font-display font-medium text-[14px] pb-3" style={{ color: "var(--text-2)" }}>Hurmat bilan,</span>
                <Signature text="aslzoda" delay={0.6} className="accent-text text-[clamp(2.4rem,5.5vw,3.4rem)] leading-none pr-3 pb-1" />
              </div>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
