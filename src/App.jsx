/*
  SUBJECT: Zafarbek Ustozga — a student's interactive birthday card for frontend mentor Zafarbek (18 Oct).
  Audience: Zafarbek ustoz (+ classmates). Single job: make him smile, open the envelope, read the wishes.
  PLAN
  - Type: Unbounded 800/900 (statement headlines, per-letter 3D reveal + hover), Manrope (body), Fira Code (code), Great Vibes (handwritten signature).
  - Color (v4 iOS): iOS Blue #007AFF/#0A84FF lead, white + iOS Gray #8E8E93 neutrals, frosted glass (blur+saturate).
             Wish cards: iOS Blue / Orange / Red / Green, each tints its own card. Light #F2F2F7 ↔ Dark #000 (iOS system tokens).
  - Layout: glass top bar → giant hero headline → floating 3D glass envelope (blue glass seal) unfolding into letter with SVG cake
            → 4 tilting iOS-color wish cards → VS Code terminal typing → footer. Fixed audio player (BL) + protection pill (BR).
  - Background (v7): "Glass Celebration": shisha sharlar (light: red/blue/white/gray, dark: iOS rangli), sovg'a qutilari, mini tortlar, shamlar, konfetti, ✦
                     + kursor yorug'ligi + grain + vignette. Mavzu almashganda doira bo'lib yoyiladigan o'tish.
  - Signature: crystal envelope with a blue glass "Z" seal that unfolds; cake candles you can actually blow out (confetti).
  - Date engine: Oct 18 = festive (neon badge + confetti + music on first click); else standby badge. ?festive=1 or double-click badge previews.
*/
import "./styles.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "./lib/useTheme";
import { getDateState } from "./lib/dateEngine";
import { festiveShow } from "./lib/confetti";
import { playMusic, pauseMusic } from "./lib/music";
import Background from "./components/Background";
import Envelope from "./components/Envelope";
import WishCards from "./components/WishCards";
import Terminal from "./components/Terminal";
import CursorTrail from "./components/CursorTrail";
import CursorRing from "./components/CursorRing";
import { SplitLetters, Typewriter, Signature } from "./components/AnimatedText";
import { ThemeToggle, StatusBadge, AudioPlayer, ProtectionPill, SecurityModal } from "./components/Chrome";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [dateState] = useState(() => getDateState());
  const [preview, setPreview] = useState(false);
  const festive = dateState.isBirthday || preview;
  const [playing, setPlaying] = useState(false);
  const [alert, setAlert] = useState(false);
  const userPaused = useRef(false);

  const start = useCallback(async () => {
    if (userPaused.current) return;
    try { await playMusic(); setPlaying(true); } catch {}
  }, []);
  const toggleMusic = async () => {
    if (playing) { pauseMusic(); setPlaying(false); userPaused.current = true; }
    else { userPaused.current = false; await start(); }
  };

  // Festive: confetti on load + music on first click (autoplay restriction)
  useEffect(() => {
    if (!festive) return;
    const t = setTimeout(festiveShow, 450);
    const first = () => start();
    addEventListener("pointerdown", first, { once: true });
    return () => { clearTimeout(t); removeEventListener("pointerdown", first); };
  }, [festive, start]);

  // Security shield
  useEffect(() => {
    const key = (e) => {
      const k = e.key?.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if ((mod && k === "u") || (mod && k === "s") || (mod && e.shiftKey && ["i", "j", "c"].includes(k)) || (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k)) || e.key === "F12") {
        e.preventDefault(); setAlert(true);
      }
    };
    const ctx = (e) => { e.preventDefault(); setAlert(true); };
    const block = (e) => e.preventDefault();
    addEventListener("keydown", key); addEventListener("contextmenu", ctx);
    addEventListener("copy", block); addEventListener("dragstart", block);
    return () => { removeEventListener("keydown", key); removeEventListener("contextmenu", ctx); removeEventListener("copy", block); removeEventListener("dragstart", block); };
  }, []);

  // Parallax
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 700], [0, -70]);
  const envY = useTransform(scrollY, [0, 700], [0, 40]);

  return (
    <div className="relative min-h-screen">
      <Background />
      <CursorTrail />
      <CursorRing />

      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 pt-[1.6vh]">
        <div className="mx-auto w-[94%] max-w-[1200px] flex flex-wrap items-center justify-between gap-y-2 gap-x-3">
          <motion.div whileHover={{ scale: 1.06 }} className="ring-chip relative glass rounded-full h-[34px] px-4 inline-flex items-center gap-2 text-[13px] font-display font-bold tracking-[0.06em] uppercase">
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} style={{ color: "var(--accent)", display: "inline-block" }}>✦</motion.span> Zafarbek Ustoz <span className="hidden min-[420px]:inline" style={{ color: "var(--text-2)" }}>|</span> <span className="hidden min-[420px]:inline" style={{ color: "var(--text-2)" }}>Edition</span>
          </motion.div>
          <div className="order-3 w-full flex justify-center md:order-none md:w-auto md:ml-auto">
            <StatusBadge festive={festive} todayLabel={dateState.todayLabel} onPreview={() => setPreview((p) => !p)} />
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className="relative z-10 mx-auto w-[90%] max-w-[1200px] pb-[16vh]">
        {/* HERO */}
        <section className="min-h-[100svh] pt-[clamp(110px,15vh,150px)] flex flex-col items-center">
          <motion.div style={{ y: titleY }} className="text-center">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="font-display font-semibold text-[clamp(11px,1.1vw,13px)] tracking-[0.42em] uppercase" style={{ color: festive ? "var(--accent)" : "var(--text-2)" }}>
              <span style={{ color: "var(--accent)" }}>✦</span>&nbsp; {festive ? "Bugun sizning kuningiz" : `18-oktabrgacha ${dateState.daysLeft} kun`} &nbsp;<span style={{ color: "var(--accent)" }}>✦</span>
            </motion.p>
            <h1 className="mt-[2.5vh]" aria-label="Assalomu alaykum, Zafarbek ustoz.">
              <span className="block greet-script text-[clamp(2.4rem,6.2vw,5rem)]" style={{ color: "var(--text)" }} aria-hidden="true">
                <Signature text="Assalomu alaykum," delay={0.3} className="px-[0.15em] pb-[0.1em]" />
              </span>
              <span className="block mt-[0.25em] font-display font-extrabold tracking-[-0.05em] leading-[0.95] text-[clamp(2.2rem,7.6vw,6.4rem)]" aria-hidden="true">
                <SplitLetters text="Zafarbek" accent delay={1.5} stagger={0.05} />{" "}
                <SplitLetters text="ustoz." delay={1.95} stagger={0.05} />
              </span>
            </h1>
            <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 2.4, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="hairline mx-auto mt-[3vh] w-[min(60%,420px)]" />
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6 }}
              className="mt-[2.4vh] min-h-[2.8em] sm:min-h-[1.6em] px-2 font-display font-medium text-[clamp(0.95rem,1.7vw,1.25rem)] tracking-[-0.01em]" style={{ color: "var(--text-2)" }}>
              <Typewriter className="font-display" phrases={["Front-End Magic & Visionary Code", "React · JavaScript · Clean Architecture", "Eng yaxshi mentorga, minnatdorchilik bilan"]} startDelay={3000} />
            </motion.p>
          </motion.div>

          <motion.div style={{ y: envY }} className="w-full mt-[3vh]">
            <motion.div initial={{ opacity: 0, y: 50, rotateX: 25 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
              <Envelope festive={festive} onOpened={start} />
            </motion.div>
          </motion.div>
        </section>

        {/* MARQUEE */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden py-[3vh] mt-[4vh]" aria-hidden="true">
          <div className="marquee font-display font-extrabold text-[clamp(2rem,5.4vw,4.2rem)] tracking-[-0.04em] leading-none">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {["React", "JavaScript", "Clean Code", "TypeScript", "Mentor", "Happy Birthday"].map((w, i) => (
                  <span key={w} className="flex items-center">
                    <span className={w === "Happy Birthday" ? "accent-text px-[0.5em]" : "stroke-text px-[0.5em]"}>{w}</span>
                    <span className="text-[0.4em]" style={{ color: "var(--accent)" }}>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* WISHES */}
        <section className="mt-[10vh]">
          <SectionHead kicker="Wishes" title="To'rtta tilak" hint="Kartani bosing" color="var(--accent)" />
          <WishCards />
        </section>

        {/* TERMINAL */}
        <section className="mt-[14vh]">
          <SectionHead kicker="Terminal" title="Kod ham tabriklaydi" hint="Typing…" color="var(--accent)" />
          <div className="mx-auto max-w-[900px]"><Terminal /></div>
        </section>

        <footer className="mt-[14vh] text-center">
          <p className="font-display font-bold text-[15px] uppercase tracking-[0.18em]" style={{ color: "var(--text-2)" }}>Created by</p>
          <p className="mt-1 leading-none"><Signature text="Aslzoda" className="accent-text text-[clamp(3.2rem,8vw,5.4rem)] px-4 pb-2" delay={0.2} /></p>
          <p className="mt-1 text-[14px]" style={{ color: "var(--text-2)" }}>Zafarbek Ustozga · 2026</p>
        </footer>
      </main>

      <AudioPlayer playing={playing} onToggle={toggleMusic} />
      <ProtectionPill />
      <SecurityModal open={alert} onClose={() => setAlert(false)} />
    </div>
  );
}

function SectionHead({ kicker, title, hint, color }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="font-display font-semibold text-[13px] tracking-[0.42em] uppercase" style={{ color }}>✦&nbsp; {kicker}</p>
        <h2 className="mt-3 font-display font-extrabold tracking-[-0.04em] leading-[1.02] text-[clamp(1.9rem,5vw,3.6rem)]"><SplitLetters text={title} inView stagger={0.03} /></h2>
      </div>
      <p className="text-[14px] font-semibold inline-flex items-center gap-2" style={{ color: "var(--text-2)" }}><span className="dot-pulse w-2 h-2 rounded-full" style={{ background: color }} />{hint}</p>
    </motion.div>
  );
}
