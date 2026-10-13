import { motion, AnimatePresence } from "framer-motion";
import { Magnetic } from "./AnimatedText";
import { Moon, Sun, Play, Pause, ShieldCheck, ShieldAlert } from "lucide-react";

export function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <Magnetic strength={0.3}>
    <button type="button" role="switch" aria-checked={dark} aria-label="Tungi rejim" onClick={onToggle}
      className="glass relative h-[34px] w-[62px] shrink-0 rounded-full p-[3px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      style={{ background: dark ? "var(--accent)" : undefined, borderColor: dark ? "transparent" : undefined }}>
      <motion.span layout transition={{ type: "spring", stiffness: 600, damping: 32 }}
        className="grid place-items-center h-[26px] w-[26px] rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,.25)]"
        style={{ marginLeft: dark ? "auto" : 0 }}>
        {dark ? <Moon size={14} color="#0a84ff" fill="#0a84ff" /> : <Sun size={14} color="#8e8e93" strokeWidth={2.4} />}
      </motion.span>
    </button>
    </Magnetic>
  );
}

export function StatusBadge({ festive, todayLabel, onPreview }) {
  return (
    <motion.button type="button" onDoubleClick={onPreview} title="2 marta bosing: bayram rejimini sinab ko'rish"
      layout className={`glass rounded-full px-4 h-[34px] inline-flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap max-w-full overflow-hidden ${festive ? "neon-blue" : ""}`}>
      {festive ? (
        <>
          <span className="dot-pulse w-2 h-2 rounded-full bg-white" />
          <span className="truncate"><span className="hidden sm:inline">🎉 CELEBRATION ACTIVE <span className="opacity-60">|</span> </span>HAPPY BIRTHDAY ZAFARBEK USTOZ!</span>
        </>
      ) : (
        <>
          <span style={{ color: "var(--accent)" }}>✦</span>
          <span className="truncate"><span style={{ color: "var(--text-2)" }}>STATUS:</span> Bugun {todayLabel} <span style={{ color: "var(--text-2)" }}>|</span> Wait for 18 <span className="hidden sm:inline">October</span><span className="sm:hidden">Oct</span> 📅</span>
        </>
      )}
    </motion.button>
  );
}

export function AudioPlayer({ playing, onToggle }) {
  return (
    <div className="ring-chip glass fixed left-[3%] bottom-[2.5vh] z-40 flex items-center gap-3 rounded-full pl-1.5 pr-4 py-1.5">
      <Magnetic strength={0.4}><motion.button type="button" whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.12, rotate: 8 }} onClick={onToggle}
        aria-label={playing ? "Musiqani to'xtatish" : "Musiqani yoqish"}
        className="shimmer grid place-items-center w-10 h-10 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ background: "var(--accent)", color: "#fff", boxShadow: playing ? "0 0 0 4px var(--accent-soft), 0 6px 20px color-mix(in srgb, var(--accent) 55%, transparent)" : "0 4px 14px color-mix(in srgb, var(--accent) 35%, transparent)" }}>
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
      </motion.button></Magnetic>
      <div className="leading-tight">
        <p className="text-[14px] font-display font-bold">Happy Birthday</p>
        <p className="text-[13px]" style={{ color: "var(--text-2)" }}>Instrumental</p>
      </div>
      <div className={`eq flex items-end gap-[3px] h-4 ml-1 ${playing ? "" : "paused"}`} style={{ color: "var(--accent)" }}>
        <span /><span /><span /><span />
      </div>
    </div>
  );
}

export function ProtectionPill() {
  return (
    <div className="ring-chip glass fixed right-[3%] bottom-[2.5vh] z-40 hidden transition-transform hover:scale-105 sm:inline-flex items-center gap-2 rounded-full px-4 h-[40px] text-[14px] font-semibold">
      <ShieldCheck size={17} color="var(--ios-green)" />
      Protection Active
      <span className="dot-pulse w-2 h-2 rounded-full" style={{ background: "var(--ios-green)" }} />
    </div>
  );
}

export function SecurityModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center p-[5%]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          style={{ background: "rgba(0,0,0,.28)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }} onClick={onClose}>
          <motion.div role="alertdialog" aria-modal="true" aria-labelledby="sec-title"
            initial={{ scale: 1.15, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong w-full max-w-[340px] rounded-[26px] overflow-hidden text-center">
            <div className="px-6 pt-7 pb-5">
              <div className="mx-auto grid place-items-center w-14 h-14 rounded-2xl" style={{ background: "rgba(255,59,48,.14)" }}>
                <ShieldAlert size={30} color="var(--ios-red)" />
              </div>
              <h3 id="sec-title" className="mt-4 font-display font-bold text-[19px]">🚨 Security Alert</h3>
              <p className="mt-2 text-[16px] leading-snug">Nice try! Hacking attempt blocked 😉</p>
              <p className="mt-2 text-[14px]" style={{ color: "var(--text-2)" }}>— Zafarbek Ustoz System Guard</p>
            </div>
            <button type="button" autoFocus onClick={onClose} className="w-full h-12 border-t text-[17px] font-semibold outline-none transition-colors hover:bg-[var(--accent-soft)]"
              style={{ borderColor: "var(--glass-edge)", color: "var(--accent)" }}>
              Tushunarli
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
