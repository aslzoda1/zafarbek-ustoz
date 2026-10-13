import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* Harfma-harf 3D chiqish + har bir harfga hover (sakrash, aylanish, rang) */
export function SplitLetters({ text, className = "", letterClass = "", delay = 0, stagger = 0.045, accent = false, inView = false }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "-60px" });
  const play = inView ? seen : true;
  let idx = 0;
  return (
    <span ref={ref} className={className} aria-label={text} style={{ perspective: 800, display: "inline-block" }}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch) => {
            const i = idx++;
            return (
              <motion.span key={i}
                className={`letter ${accent ? "accent-text accent-text-letter" : ""} ${letterClass}`}
                style={accent ? { animationDelay: `${-i * 0.18}s` } : undefined}
                initial={{ opacity: 0, y: "0.5em", rotateX: -70, filter: "blur(8px)" }}
                animate={play ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } : {}}
                transition={{ delay: delay + i * stagger, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{
                  y: "-0.12em", scale: 1.08,
                  color: accent ? undefined : "var(--accent)",
                  transition: { type: "spring", stiffness: 420, damping: 14 },
                }}>
                {ch}
              </motion.span>
            );
          })}
          {wi < text.split(" ").length - 1 && <span className="letter-space" />}
        </span>
      ))}
    </span>
  );
}

/* Yozuv mashinkasi: iboralarni yozib, o'chirib aylantiradi */
export function Typewriter({ phrases, className = "", speed = 55, pause = 1700, startDelay = 900 }) {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    let p = 0, i = 0, del = false, t;
    const tick = () => {
      const full = phrases[p];
      if (!del) {
        i++; setTxt(full.slice(0, i));
        if (i === full.length) { del = true; t = setTimeout(tick, pause); return; }
        t = setTimeout(tick, speed + Math.random() * 40);
      } else {
        i--; setTxt(full.slice(0, i));
        if (i === 0) { del = false; p = (p + 1) % phrases.length; t = setTimeout(tick, 350); return; }
        t = setTimeout(tick, speed / 2.2);
      }
    };
    t = setTimeout(tick, startDelay);
    return () => clearTimeout(t);
  }, [phrases, speed, pause, startDelay]);
  return (
    <span className={className} aria-label={phrases.join(", ")}>
      <span aria-hidden="true">{txt}</span><span className="type-caret" aria-hidden="true" />
    </span>
  );
}

/* So'zma-so'z ochilish (maktub matni uchun) */
export function WordReveal({ text, className = "", delay = 0, step = 0.035, style }) {
  const words = text.split(" ");
  return (
    <p className={className} style={style}>
      {words.map((w, i) => (
        <motion.span key={i} className="inline-block"
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: delay + i * step, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
          {w}{i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}

/* Qo'lyozma imzo: chapdan o'ngga "yoziladi" */
export function Signature({ text = "", className = "", delay = 0 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [go, setGo] = useState(false);
  useEffect(() => { if (seen) { const t = setTimeout(() => setGo(true), delay * 1000); return () => clearTimeout(t); } }, [seen, delay]);
  return <span ref={ref} className={`font-script sig-write ${go ? "go" : ""} ${className}`}>{text}</span>;
}

/* Magnit effekti: element kursorga tortiladi */
export function Magnetic({ children, strength = 0.35, className = "" }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <motion.div ref={ref} className={`inline-flex ${className}`}
      onPointerMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        setPos({ x: (e.clientX - r.left - r.width / 2) * strength, y: (e.clientY - r.top - r.height / 2) * strength });
      }}
      onPointerLeave={() => setPos({ x: 0, y: 0 })}
      animate={pos} transition={{ type: "spring", stiffness: 300, damping: 15, mass: 0.4 }}>
      {children}
    </motion.div>
  );
}

/* Spotlight: kursor joylashuvini CSS o'zgaruvchiga yozadi */
export const spotMove = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};
