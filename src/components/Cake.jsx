import { motion, AnimatePresence } from "framer-motion";

// SVG tort: o'z rasmingizni qo'ymoqchi bo'lsangiz <img src={cake} /> bilan almashtiring
export default function Cake({ lit, onBlow }) {
  const candles = [96, 120, 144];
  return (
    <button
      type="button"
      onClick={onBlow}
      aria-label={lit ? "Shamlarni puflash" : "Shamlar o'chgan"}
      className="relative mx-auto block w-[62%] max-w-[300px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-3xl"
    >
      <div
        className="absolute inset-[-14%] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(closest-side, rgba(10,132,255,0.30), rgba(142,142,147,0.14) 55%, transparent 100%)",
          filter: "blur(6px)",
          opacity: lit ? 1 : 0.35,
          transition: "opacity .6s ease",
        }}
      />
      <svg viewBox="0 0 240 230" className="relative w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f2f3f7" /><stop offset="1" stopColor="#d1d1d6" />
          </linearGradient>
          <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e5e5ea" />
          </linearGradient>
          <linearGradient id="tier3" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#5ab0ff" /><stop offset="1" stopColor="#007aff" />
          </linearGradient>
          <linearGradient id="plate" x1="0" x2="1">
            <stop offset="0" stopColor="#d9dce6" /><stop offset=".5" stopColor="#ffffff" /><stop offset="1" stopColor="#c9ccd8" />
          </linearGradient>
          <radialGradient id="fl" cx=".5" cy=".7" r=".6">
            <stop offset="0" stopColor="#fff7c2" /><stop offset=".45" stopColor="#FFD700" /><stop offset="1" stopColor="#FF6A00" />
          </radialGradient>
          <radialGradient id="halo"><stop offset="0" stopColor="rgba(255,215,0,.75)" /><stop offset="1" stopColor="rgba(255,149,0,0)" /></radialGradient>
        </defs>

        <ellipse cx="120" cy="208" rx="106" ry="13" fill="url(#plate)" />
        <ellipse cx="120" cy="206" rx="94" ry="8" fill="rgba(0,0,0,.08)" />

        {/* bottom tier */}
        <rect x="30" y="140" width="180" height="64" rx="14" fill="url(#tier1)" />
        <path d="M30 154 q0-14 14-14 h152 q14 0 14 14 v4 q-9 10-18 0 t-18 0 t-18 0 t-18 0 t-18 0 t-18 0 t-18 0 t-18 0 t-18 0 t-18 0 z" fill="#ffffff" />
        {[52, 88, 124, 160, 192].map((x) => <circle key={x} cx={x} cy="182" r="3" fill="#007aff" opacity=".85" />)}

        {/* middle tier */}
        <rect x="54" y="96" width="132" height="50" rx="12" fill="url(#tier2)" />
        <path d="M54 108 q0-12 12-12 h108 q12 0 12 12 v6 q-7 9-14 0 t-14 0 t-14 0 t-14 0 t-14 0 t-14 0 t-14 0 t-14 0 t-11 0 z" fill="#0a84ff" />
        <rect x="54" y="128" width="132" height="3" fill="#8ec5ff" opacity=".9" />

        {/* top tier */}
        <rect x="78" y="60" width="84" height="40" rx="10" fill="url(#tier3)" />
        <path d="M78 70 q0-10 10-10 h64 q10 0 10 10 v3 q-6 8-12 0 t-12 0 t-12 0 t-12 0 t-12 0 t-12 0 t-4 0 z" fill="#FFFFFF" opacity=".85" />

        {/* candles */}
        {candles.map((x, i) => (
          <g key={x}>
            <rect x={x - 4} y="28" width="8" height="34" rx="2.5" fill="#ffffff" stroke="rgba(142,142,147,.45)" strokeWidth=".8" />
            <path d={`M${x - 4} 34 l8 -4 M${x - 4} 44 l8 -4 M${x - 4} 54 l8 -4`} stroke="#0a84ff" strokeWidth="1.6" opacity=".8" />
            <line x1={x} y1="28" x2={x} y2="23" stroke="#3a3a3a" strokeWidth="1.5" />
          </g>
        ))}
        <AnimatePresence>
          {lit &&
            candles.map((x, i) => (
              <motion.g key={`f${x}`} initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.1, y: -6 }} transition={{ duration: 0.35 }} style={{ originX: `${x}px`, originY: "23px" }}>
                <circle className="flame-glow" cx={x} cy="13" r="15" fill="url(#halo)" />
                <path className={["flame", "flame f2", "flame f3"][i]} d={`M${x} 2 C ${x + 7} 10, ${x + 6} 22, ${x} 23 C ${x - 6} 22, ${x - 7} 10, ${x} 2 Z`} fill="url(#fl)" />
                <ellipse cx={x} cy="18" rx="2" ry="3.4" fill="#fff" opacity=".85" />
              </motion.g>
            ))}
        </AnimatePresence>
        {!lit &&
          candles.map((x, i) => (
            <motion.path key={`s${x}`} d={`M${x} 22 c -5 -6 5 -10 0 -16 c -5 -6 5 -10 0 -16`} fill="none" stroke="var(--ios-gray)" strokeWidth="2" strokeLinecap="round"
              initial={{ opacity: 0.8, pathLength: 0, y: 0 }} animate={{ opacity: 0, pathLength: 1, y: -14 }} transition={{ duration: 1.8, delay: i * 0.08 }} />
          ))}
      </svg>
    </button>
  );
}
