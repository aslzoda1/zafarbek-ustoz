import { useEffect, useRef } from "react";
import { Gift, MiniCake, Candle } from "./PartyIcons";

/*
  Background · "Glass Celebration" sahna (v7)
  Tug'ilgan kun uchun, lekin minimal va zamonaviy:
    1. base      : mavzuga mos asosiy gradient (light: oq-ko'kish, dark: qora-ko'k)
    2. aurora    : 4 ta juda sekin suzuvchi rangli nur (bayram yorug'ligi)
    3. beam      : sekin aylanadigan yumshoq projektor nuri
    4. grid      : ingichka iOS to'ri, chetlarga qarab yo'qoladi
    5. balloons  : shisha sharlar pastdan yuqoriga ko'tariladi, ba'zilari sovg'a qutisini olib uchadi
                   light: Red · Blue · White · Gray | dark: iOS Blue · Red · Green · Orange · Indigo
       floaters  : suzib turuvchi sovg'a qutilari, kichik tortlar va shamlar (shamlar miltillaydi)
    6. confetti  : kam sonli, sekin tushadigan konfetti lentalari
    7. sparkles  : miltillovchi ✦ yulduzchalar
    8. spot      : kursor ortidan ergashuvchi yumshoq yorug'lik (kompyuterda)
    9. grain     : nozik plyonka teksturasi
   10. vignette  : chetlarni yumshoq qoraytirish
  Barcha ranglar CSS o'zgaruvchilaridan olinadi, light/dark ga silliq o'tadi.
  Harakat faqat transform/opacity (GPU). prefers-reduced-motion hurmat qilinadi.
*/

// x: chapdan %, s: o'lcham (vmax), d: ko'tarilish vaqti (s), delay: manfiy = sahifa ochilganda allaqachon ekranda
// z: near (yaqin, aniq) | mid | far (uzoq, xira)
// slot: 1..5 rang uyasi (styles.css → .slot-1 … .slot-5). Light va dark uchun alohida ranglar.
// gift: true = shar ipida sovg'a qutisi osilib turadi
const BALLOONS = [
  { x: 1,  s: 8.5, d: 38, delay: -6,  z: "near", slot: 2 },
  { x: 88, s: 9.5, d: 44, delay: -20, z: "near", slot: 1, gift: true, giftSlot: 3 },
  { x: 72, s: 6.5, d: 42, delay: -4,  z: "mid",  slot: 2, hideSm: true },
  { x: 17, s: 5.5, d: 46, delay: -30, z: "mid",  slot: 1, gift: true, giftSlot: 2, hideSm: true },
  { x: 30, s: 4,   d: 52, delay: -22, z: "far",  slot: 4 },
  { x: 24, s: 3.6, d: 50, delay: -44, z: "far",  slot: 5, hideSm: true },
  { x: 64, s: 4.2, d: 54, delay: -38, z: "far",  slot: 2 },
  { x: 58, s: 3.6, d: 48, delay: -12, z: "far",  slot: 3, hideSm: true },
  { x: 46, s: 3.4, d: 58, delay: -2,  z: "far",  slot: 3, hideSm: true },
  { x: 38, s: 3,   d: 62, delay: -50, z: "far",  slot: 1, hideSm: true },
];

// suzib turuvchi bayram buyumlari (joyida yengil tebranadi)
// x, y: ekrandagi joy (%), s: kenglik (vmax), r: tebranish burchagi (deg)
// sharlar ko'tariladigan yo'laklardan chetda joylashtirilgan, bir-birini to'smaydi
const FLOATERS = [
  { kind: "gift",   x: 6,  y: 28, s: 4.2, z: "mid",  slot: 2, d: 7,   r: 6, hideSm: true },
  { kind: "candle", x: 12, y: 58, s: 1.3, z: "mid",  slot: 1, d: 5.5, r: 5, hideSm: true },
  { kind: "gift",   x: 9,  y: 72, s: 3.4, z: "near", slot: 4, d: 7.5, r: 5 },
  { kind: "cake",   x: 27, y: 13, s: 3.4, z: "far",  slot: 2, d: 9,   r: 4, hideSm: true },
  { kind: "gift",   x: 70, y: 12, s: 2.6, z: "far",  slot: 1, d: 6,   r: 7, hideSm: true },
  { kind: "gift",   x: 83, y: 17, s: 3,   z: "far",  slot: 3, d: 6.5, r: 8, hideSm: true },
  { kind: "candle", x: 85, y: 46, s: 1.1, z: "far",  slot: 2, d: 6,   r: 6, hideSm: true },
  { kind: "cake",   x: 80, y: 72, s: 6,   z: "near", slot: 1, d: 8,   r: 3 },
];
const ICONS = { gift: Gift, cake: MiniCake, candle: Candle };

// deterministik "tasodifiy" qiymatlar (har safar bir xil, sakramaydi)
const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

// konfetti ranglari mavzuga qarab o'zgaradi (styles.css → --cf-1 … --cf-4)
const CONF_COLORS = ["var(--cf-1)", "var(--cf-2)", "var(--cf-3)", "var(--cf-4)"];
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  x: Math.round(rnd(i, 1) * 100),
  d: 16 + Math.round(rnd(i, 2) * 16),
  delay: -Math.round(rnd(i, 3) * 30),
  w: 5 + Math.round(rnd(i, 4) * 5),
  shape: ["rect", "ribbon", "dot"][i % 3],
  c: CONF_COLORS[i % CONF_COLORS.length],
  sway: 18 + Math.round(rnd(i, 5) * 40),
  hideSm: i % 2 === 1,
}));

const SPARKLES = Array.from({ length: 12 }, (_, i) => ({
  x: Math.round(4 + rnd(i, 6) * 92),
  y: Math.round(6 + rnd(i, 7) * 86),
  s: 8 + Math.round(rnd(i, 8) * 10),
  d: 3 + rnd(i, 9) * 4,
  delay: -rnd(i, 10) * 6,
  hideSm: i % 2 === 1,
}));

function Floater({ f }) {
  const Icon = ICONS[f.kind];
  return (
    <span className={["floater", "floater-" + f.kind, "depth-" + f.z, "slot-" + f.slot, f.hideSm && "hide-sm"].filter(Boolean).join(" ")}
      style={{ "--x": `${f.x}%`, "--y": `${f.y}%`, "--s": `${f.s}vmax`, "--d": `${f.d}s`, "--r": `${f.r}deg`, "--delay": `${-f.d * (f.x % 7) / 7}s` }}>
      <Icon />
    </span>
  );
}

function Balloon({ b }) {
  return (
    <span
      className={["balloon", "depth-" + b.z, "slot-" + b.slot, b.gift && "has-gift", b.hideSm && "hide-sm"].filter(Boolean).join(" ")}
      style={{ "--x": `${b.x}%`, "--s": `${b.s}vmax`, "--d": `${b.d}s`, "--delay": `${b.delay}s`, "--sw": `${6 + (b.d % 5)}s` }}>
      <span className="b-sway">
        <span className="b-body" />
        <span className="b-knot" />
        <svg className="b-string" viewBox="0 0 20 120" preserveAspectRatio="none">
          <path d="M10 0 C 3 22, 17 40, 10 60 S 4 98, 10 120" />
        </svg>
        {b.gift && (
          <span className={"b-gift slot-" + b.giftSlot}><Gift /></span>
        )}
      </span>
    </span>
  );
}

export default function Background() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;

    // kursor parallax (lerp bilan juda silliq)
    let tx = 0, ty = 0, x = 0, y = 0, sx = innerWidth / 2, sy = innerHeight / 3, cx = sx, cy = sy, raf;
    const onMove = (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      sx = e.clientX; sy = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      cx += (sx - cx) * 0.12; cy += (sy - cy) * 0.12;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      el.style.setProperty("--sx", `${cx.toFixed(1)}px`);
      el.style.setProperty("--sy", `${cy.toFixed(1)}px`);
      const still = Math.abs(tx - x) < 0.0005 && Math.abs(ty - y) < 0.0005 && Math.abs(sx - cx) < 0.5 && Math.abs(sy - cy) < 0.5;
      raf = still ? null : requestAnimationFrame(tick);
    };

    // scroll chuqurligi
    let sraf;
    const onScroll = () => {
      if (sraf) return;
      sraf = requestAnimationFrame(() => {
        const p = Math.min(scrollY / Math.max(document.body.scrollHeight - innerHeight, 1), 1);
        el.style.setProperty("--scroll", p.toFixed(4));
        sraf = null;
      });
    };

    if (!reduce && fine) addEventListener("pointermove", onMove, { passive: true });
    if (!reduce) addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf); cancelAnimationFrame(sraf);
    };
  }, []);

  return (
    <div ref={ref} className="bg-scene" aria-hidden="true">
      <div className="bg-base" />
      <div className="bg-aurora">
        <span className="orb o1" /><span className="orb o2" /><span className="orb o3" /><span className="orb o4" />
      </div>
      <div className="bg-beam" />
      <div className="bg-grid" />

      {/* uzoq qatlam: kursorga kam siljiydi */}
      <div className="bg-layer layer-far">
        {BALLOONS.filter((b) => b.z === "far").map((b, i) => <Balloon key={i} b={b} />)}
        {FLOATERS.filter((f) => f.z === "far").map((f, i) => <Floater key={i} f={f} />)}
        {SPARKLES.map((s, i) => (
          <span key={i} className={`spark ${s.hideSm ? "hide-sm" : ""}`}
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, "--d": `${s.d}s`, "--delay": `${s.delay}s` }} />
        ))}
      </div>

      {/* konfetti */}
      <div className="bg-layer layer-mid">
        {CONFETTI.map((c, i) => (
          <span key={i} className={["conf", "conf-" + c.shape, c.hideSm && "hide-sm"].filter(Boolean).join(" ")}
            style={{ "--x": `${c.x}%`, "--d": `${c.d}s`, "--delay": `${c.delay}s`, "--w": `${c.w}px`, "--c": c.c, "--sway": `${c.sway}px` }}>
            <i />
          </span>
        ))}
        {BALLOONS.filter((b) => b.z === "mid").map((b, i) => <Balloon key={i} b={b} />)}
        {FLOATERS.filter((f) => f.z === "mid").map((f, i) => <Floater key={i} f={f} />)}
      </div>

      {/* yaqin qatlam: kursorga ko'proq siljiydi */}
      <div className="bg-layer layer-near">
        {BALLOONS.filter((b) => b.z === "near").map((b, i) => <Balloon key={i} b={b} />)}
        {FLOATERS.filter((f) => f.z === "near").map((f, i) => <Floater key={i} f={f} />)}
      </div>

      <div className="bg-spot" />
      <div className="bg-grain" />
      <div className="bg-vignette" />
    </div>
  );
}
