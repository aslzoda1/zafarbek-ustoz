import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

// Kursor halqasi: tugma/kartalar ustida kattalashadi
export default function CursorRing() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 35, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 35, mass: 0.5 });
  const [hot, setHot] = useState(false);
  const [down, setDown] = useState(false);
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const m = (e) => { x.set(e.clientX); y.set(e.clientY); setHot(!!e.target.closest?.("button, a, [role=switch], .letter")); };
    const d = () => setDown(true), u = () => setDown(false);
    addEventListener("pointermove", m); addEventListener("pointerdown", d); addEventListener("pointerup", u);
    return () => { removeEventListener("pointermove", m); removeEventListener("pointerdown", d); removeEventListener("pointerup", u); };
  }, [x, y]);
  const size = down ? 18 : hot ? 48 : 26;
  return (
    <motion.div aria-hidden="true" className="cursor-ring"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ width: size, height: size, backgroundColor: hot ? "rgba(0,122,255,0.1)" : "rgba(0,122,255,0)" }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }} />
  );
}
