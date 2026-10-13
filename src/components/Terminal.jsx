import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

const K = (t) => [t, "tok-kw"], T = (t) => [t, "tok-type"], V = (t) => [t, "tok-var"], S = (t) => [t, "tok-str"], P = (t) => [t, "tok-pun"], C = (t) => [t, "tok-com"], F = (t) => [t, "tok-fn"];

const CODE = [
  [K("interface "), T("Teacher"), P(" {")],
  [V("  name"), P(": "), T("string"), P(";")],
  [V("  role"), P(": "), T("string"), P(";")],
  [V("  skills"), P(": "), T("string"), P("[];")],
  [V("  impact"), P(": "), T("string"), P(";")],
  [P("}")],
  [],
  [K("const "), V("zafarbekUstoz"), P(": "), T("Teacher"), P(" = {")],
  [V("  name"), P(": "), S('"Zafarbek Ustoz"'), P(",")],
  [V("  role"), P(": "), S('"Frontend Architect & Mentor"'), P(",")],
  [V("  skills"), P(": ["), S('"React"'), P(", "), S('"JavaScript Master"'), P(", "), S('"Clean Architecture"'), P("],")],
  [V("  impact"), P(": "), S('"Infinite"')],
  [P("};")],
  [],
  [C("// Result: Happy Birthday to the best Frontend Mentor! 🥂")],
];
const CMD = "zafarbekUstoz.getWishes()";

const len = (s) => Array.from(s).length;
const TOTAL = CODE.reduce((a, l) => a + l.reduce((b, [t]) => b + len(t), 0) + 1, 0);

export default function Terminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [n, setN] = useState(0);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => { if (inView) setStarted(true); }, [inView]);
  useEffect(() => {
    if (!started) return;
    setN(0);
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setN(i);
      if (i > TOTAL + len(CMD) + 30) clearInterval(id);
    }, 26);
    return () => clearInterval(id);
  }, [started, run]);

  const codeDone = n >= TOTAL;
  const cmdN = Math.max(0, n - TOTAL);
  const cmdDone = cmdN >= len(CMD);

  const lines = useMemo(() => {
    let budget = n;
    return CODE.map((line) => {
      const out = [];
      for (const [t, cls] of line) {
        if (budget <= 0) break;
        const chars = Array.from(t);
        out.push([chars.slice(0, budget).join(""), cls]);
        budget -= chars.length;
      }
      const visible = budget >= 0 || out.length > 0;
      budget -= 1;
      return { out, visible: visible && n > 0 };
    });
  }, [n]);

  let caretLine = lines.findLastIndex((l) => l.visible);

  return (
    <div ref={ref} className="rounded-[22px] overflow-hidden border shadow-2xl" style={{ background: "#1e1e1e", borderColor: "rgba(255,255,255,.1)", boxShadow: "0 30px 80px -24px rgba(0,0,0,.6), 0 0 0 1px rgba(10,132,255,.22), 0 0 60px rgba(10,132,255,.14)" }}>
      {/* title bar */}
      <div className="flex items-center gap-3 px-4 h-11" style={{ background: "#2d2d30" }}>
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <p className="flex-1 text-center font-code text-[14px] text-[#d6d6d6] truncate">zafarbek-ustoz — Visual Studio Code</p>
        <button type="button" onClick={() => { setStarted(true); setRun((r) => r + 1); }} aria-label="Qayta yozish" className="text-[#d6d6d6] hover:text-white transition-colors p-1">
          <RotateCcw size={16} />
        </button>
      </div>
      {/* tab */}
      <div className="flex font-code text-[14px]" style={{ background: "#252526" }}>
        <span className="px-4 py-2 text-white border-t-2" style={{ background: "#1e1e1e", borderColor: "#0a84ff" }}><span className="text-[#9ec8ff] font-semibold">TS</span> zafarbekUstoz.ts</span>
        <span className="px-4 py-2 text-[#d0d0d0] hidden sm:inline">birthday.config.ts</span>
      </div>
      {/* code */}
      <div className="font-code text-[clamp(13px,1.35vw,15px)] leading-[1.75] py-4 overflow-x-auto">
        {CODE.map((_, i) => (
          <div key={i} className="flex min-h-[1.75em]">
            <span className="w-12 shrink-0 text-right pr-4 text-[#b8c0cc] select-none">{i + 1}</span>
            <span className="whitespace-pre-wrap break-words pr-4">
              {lines[i].out.map(([t, cls], j) => <span key={j} className={cls}>{t}</span>)}
              {!codeDone && i === caretLine && <span className="caret" />}
            </span>
          </div>
        ))}
      </div>
      {/* terminal panel */}
      <div className="border-t font-code text-[clamp(13px,1.35vw,15px)] px-5 py-4 min-h-[118px]" style={{ borderColor: "#333", background: "#181818" }}>
        <div className="flex gap-5 text-[13px] tracking-wider text-[#d0d0d0] mb-3">
          <span className="text-white border-b border-[#0a84ff] pb-1">TERMINAL</span><span>OUTPUT</span><span className="hidden sm:inline">DEBUG CONSOLE</span>
        </div>
        <p className="text-[#d4d4d4]">
          <span className="text-[#30d158]">➜</span> <span className="text-[#4ec9b0]">~</span> <span className="text-[#d6d6d6]">&gt;</span>{" "}
          <span className="tok-fn">{codeDone ? Array.from(CMD).slice(0, cmdN).join("") : ""}</span>
          {codeDone && !cmdDone && <span className="caret" />}
        </p>
        {cmdDone && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-1 text-[#d4d4d4]">
            <span className="text-[#d6d6d6]">=&gt;</span> {"{ "}<span className="tok-var">status</span>: <span className="tok-num">200</span>, <span className="tok-var">message</span>: <span className="tok-str">"Happy Birthday! 🎉"</span>{" }"}
            <span className="caret ml-2" />
          </motion.p>
        )}
      </div>
    </div>
  );
}
