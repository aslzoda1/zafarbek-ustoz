import { useId } from "react";

/*
  Fon uchun bayram ikonkalari: sovg'a qutisi, kichik tort, sham.
  Ranglar ota elementdagi CSS o'zgaruvchilardan olinadi:
    --tint      : asosiy rang (RGB uchligi, masalan "255, 59, 48")
    --tint-deep : soya rangi (RGB uchligi)
    --ribbon    : lenta rangi (oddiy rang)
  Shuning uchun light/dark almashganda avtomatik qayta ranglanadi.
*/
const clean = (id) => id.replace(/[^a-zA-Z0-9]/g, "");

export function Gift({ className = "" }) {
  const id = clean(useId());
  return (
    <svg viewBox="0 0 100 100" className={`party-svg ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`gb${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "rgba(var(--tint), 0.95)" }} />
          <stop offset="1" style={{ stopColor: "rgba(var(--tint-deep), 0.95)" }} />
        </linearGradient>
        <linearGradient id={`gl${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "rgba(var(--tint), 1)" }} />
          <stop offset="1" style={{ stopColor: "rgba(var(--tint-deep), 1)" }} />
        </linearGradient>
        <linearGradient id={`gh${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* bant (bow) */}
      <path d="M50 30 C 36 8, 18 16, 30 28 C 36 33, 46 31, 50 30 Z" style={{ fill: "var(--ribbon)" }} />
      <path d="M50 30 C 64 8, 82 16, 70 28 C 64 33, 54 31, 50 30 Z" style={{ fill: "var(--ribbon)" }} />
      <path d="M50 30 C 40 18, 28 20, 33 26" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth="1.2" />
      {/* quti */}
      <rect x="13" y="44" width="74" height="50" rx="7" fill={`url(#gb${id})`} />
      {/* qopqoq */}
      <rect x="8" y="31" width="84" height="17" rx="5" fill={`url(#gl${id})`} />
      {/* lentalar */}
      <rect x="44" y="31" width="12" height="63" style={{ fill: "var(--ribbon)" }} />
      <rect x="13" y="58" width="74" height="9" style={{ fill: "var(--ribbon)", opacity: 0.9 }} />
      <circle cx="50" cy="31" r="5.5" style={{ fill: "var(--ribbon)" }} />
      {/* shisha yaltirog'i */}
      <rect x="8" y="31" width="84" height="63" rx="7" fill={`url(#gh${id})`} />
      <rect x="8.5" y="31.5" width="83" height="16" rx="5" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="1" />
      <rect x="13.5" y="44.5" width="73" height="49" rx="7" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1" />
    </svg>
  );
}

export function MiniCake({ className = "" }) {
  const id = clean(useId());
  const candles = [38, 50, 62];
  return (
    <svg viewBox="0 0 100 100" className={`party-svg ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`ct${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "rgba(var(--tint), 1)" }} />
          <stop offset="1" style={{ stopColor: "rgba(var(--tint-deep), 1)" }} />
        </linearGradient>
        <linearGradient id={`cw${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e5e5ea" />
        </linearGradient>
        <radialGradient id={`cf${id}`} cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#fff7d6" /><stop offset=".5" stopColor="#ffcc00" /><stop offset="1" stopColor="#ff9500" />
        </radialGradient>
        <radialGradient id={`cg${id}`}><stop offset="0" stopColor="rgba(255,204,0,.6)" /><stop offset="1" stopColor="rgba(255,149,0,0)" /></radialGradient>
      </defs>
      <ellipse cx="50" cy="93" rx="44" ry="5" fill="rgba(255,255,255,.7)" stroke="rgba(142,142,147,.35)" strokeWidth=".8" />
      {/* pastki qavat */}
      <rect x="14" y="60" width="72" height="31" rx="6" fill={`url(#ct${id})`} />
      <path d="M14 66 q0-6 6-6 h60 q6 0 6 6 v2 q-4.5 6-9 0 t-9 0 t-9 0 t-9 0 t-9 0 t-9 0 t-9 0 t-6 0 z" fill="#fff" />
      {[24, 38, 52, 66, 78].map((x) => <circle key={x} cx={x} cy="80" r="1.8" fill="#fff" opacity=".85" />)}
      {/* yuqori qavat */}
      <rect x="26" y="40" width="48" height="22" rx="5" fill={`url(#cw${id})`} />
      <path d="M26 45 q0-5 5-5 h38 q5 0 5 5 v2 q-4 5-8 0 t-8 0 t-8 0 t-8 0 t-8 0 t-6 0 z" fill={`url(#ct${id})`} />
      {/* shamlar */}
      {candles.map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="24" width="4" height="17" rx="1.4" fill="#fff" stroke="rgba(142,142,147,.5)" strokeWidth=".5" />
          <path d={`M${x - 2} 28 l4 -2 M${x - 2} 33 l4 -2 M${x - 2} 38 l4 -2`} style={{ stroke: "rgb(var(--tint))" }} strokeWidth="1" />
          <circle className="bg-flame-glow" cx={x} cy="17" r="8" fill={`url(#cg${id})`} />
          <path className={["flame", "flame f2", "flame f3"][i]} d={`M${x} 10 C ${x + 3.6} 14, ${x + 3} 21, ${x} 22 C ${x - 3} 21, ${x - 3.6} 14, ${x} 10 Z`} fill={`url(#cf${id})`} />
        </g>
      ))}
    </svg>
  );
}

export function Candle({ className = "" }) {
  const id = clean(useId());
  return (
    <svg viewBox="0 0 30 100" className={`party-svg ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`kb${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#f2f2f7" /><stop offset="1" stopColor="#d1d1d6" />
        </linearGradient>
        <radialGradient id={`kf${id}`} cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#fff7d6" /><stop offset=".5" stopColor="#ffcc00" /><stop offset="1" stopColor="#ff9500" />
        </radialGradient>
        <radialGradient id={`kg${id}`}><stop offset="0" stopColor="rgba(255,204,0,.65)" /><stop offset="1" stopColor="rgba(255,149,0,0)" /></radialGradient>
      </defs>
      <circle className="bg-flame-glow" cx="15" cy="20" r="14" fill={`url(#kg${id})`} />
      <rect x="9" y="34" width="12" height="62" rx="3" fill={`url(#kb${id})`} />
      {[42, 54, 66, 78].map((y) => <path key={y} d={`M9 ${y + 6} L21 ${y}`} style={{ stroke: "rgb(var(--tint))" }} strokeWidth="3" strokeLinecap="round" />)}
      <line x1="15" y1="34" x2="15" y2="28" stroke="#3a3a3c" strokeWidth="1.2" />
      <path className="flame" d="M15 10 C 21 17, 20 27, 15 29 C 10 27, 9 17, 15 10 Z" fill={`url(#kf${id})`} />
      <ellipse cx="15" cy="24" rx="1.6" ry="2.8" fill="#fff" opacity=".85" />
    </svg>
  );
}
