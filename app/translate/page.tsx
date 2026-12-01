// "use client";

// import { useState } from "react";
// import LanguageSelect from "@/components/LanguageSelect";
// import { LangCode } from "@/lib/languages";
// import { trackEvent } from "@/lib/tracker";

// export default function TranslatePage() {
//   const [from, setFrom] = useState<LangCode>("en");
//   const [to, setTo] = useState<LangCode>("te");
//   const [text, setText] = useState("");
//   const [translated, setTranslated] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [copied, setCopied] = useState(false);

//   const handleSwap = () => {
//     setFrom(to);
//     setTo(from);
//     setTranslated("");
//     setError("");
//   };

//   const handleTranslate = async () => {
//     if (!text.trim()) {
//       setError("Please enter some text to translate.");
//       return;
//     }

//     if (from === to) {
//       setError("Please select two different languages.");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setTranslated("");
//     setCopied(false);

//     try {
//       const response = await fetch("/api/translate", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           text: text.trim(),
//           from,
//           to,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Translation failed.");
//       }

//       if (typeof data.translated !== "string" || !data.translated.trim()) {
//         throw new Error("The translation service returned an empty response.");
//       }

//       setTranslated(data.translated);

//       trackEvent({
//         type: "translate",
//         language: to,
//         ts: Date.now(),
//       });
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCopy = async () => {
//     if (!translated) return;

//     try {
//       await navigator.clipboard.writeText(translated);
//       setCopied(true);

//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       setError("Unable to copy. Please copy the text manually.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 px-5 py-16">
//       <div className="mx-auto max-w-5xl">
//         {/* Header */}
//         <div className="mb-12 text-center">
//           <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold tracking-wider text-indigo-700">
//             AI LANGUAGE TRANSLATOR
//           </span>

//           <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
//             Break Language Barriers.
//           </h1>

//           <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500">
//             Translate words, sentences, and ideas across eight supported
//             languages using AI-powered translation.
//           </p>
//         </div>

//         {/* Translation Card */}
//         <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-9">
//           {/* Language Selection */}
//           <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
//             <LanguageSelect
//               label="Translate From"
//               value={from}
//               onChange={setFrom}
//               disabled={loading}
//             />

//             <button
//               onClick={handleSwap}
//               disabled={loading}
//               aria-label="Swap languages"
//               className="flex h-12 w-12 items-center justify-center justify-self-center rounded-xl border border-slate-200 bg-slate-50 text-xl text-indigo-600 transition hover:border-indigo-300 hover:bg-indigo-50 disabled:opacity-50 sm:mb-0"
//             >
//               ⇄
//             </button>

//             <LanguageSelect
//               label="Translate To"
//               value={to}
//               onChange={setTo}
//               disabled={loading}
//             />
//           </div>

//           {/* Text Areas */}
//           <div className="mt-9 grid gap-6 md:grid-cols-2">
//             <div>
//               <div className="mb-3 flex items-center justify-between">
//                 <label
//                   htmlFor="source-text"
//                   className="text-sm font-bold text-slate-700"
//                 >
//                   Original Text
//                 </label>

//                 <span className="text-xs text-slate-400">
//                   {text.length}/5000
//                 </span>
//               </div>

//               <textarea
//                 id="source-text"
//                 value={text}
//                 onChange={(e) => {
//                   setText(e.target.value.slice(0, 5000));
//                   setError("");
//                 }}
//                 placeholder="Enter the text you want to translate..."
//                 maxLength={5000}
//                 rows={9}
//                 disabled={loading}
//                 className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
//               />
//             </div>

//             <div>
//               <div className="mb-3 flex items-center justify-between">
//                 <label
//                   htmlFor="translated-text"
//                   className="text-sm font-bold text-slate-700"
//                 >
//                   Translated Text
//                 </label>

//                 {translated && (
//                   <button
//                     onClick={handleCopy}
//                     className="text-xs font-bold text-indigo-600 transition hover:text-indigo-800"
//                   >
//                     {copied ? "✓ Copied" : "Copy Text"}
//                   </button>
//                 )}
//               </div>

//               <div
//                 id="translated-text"
//                 aria-live="polite"
//                 className="min-h-[234px] whitespace-pre-wrap rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 text-sm leading-7 text-slate-800"
//               >
//                 {loading ? (
//                   <div className="flex h-[190px] flex-col items-center justify-center gap-4">
//                     <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
//                     <p className="text-sm font-medium text-indigo-600">
//                       Translating your text...
//                     </p>
//                   </div>
//                 ) : translated ? (
//                   translated
//                 ) : (
//                   <p className="text-slate-400">
//                     Your translated text will appear here.
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Error */}
//           {error && (
//             <div
//               role="alert"
//               className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
//             >
//               {error}
//             </div>
//           )}

//           {/* Translate Button */}
//           <button
//             onClick={handleTranslate}
//             disabled={loading || !text.trim()}
//             className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {loading ? (
//               <>
//                 <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                 Translating...
//               </>
//             ) : (
//               <>Translate Text →</>
//             )}
//           </button>

//           <p className="mt-4 text-center text-xs text-slate-400">
//             Powered by AI · Supports 8 languages
//           </p>
//         </div>

//         {/* Info */}
//         <div className="mt-8 grid gap-4 sm:grid-cols-3">
//           {[
//             {
//               title: "8 Languages",
//               description: "Connect across multiple languages.",
//             },
//             {
//               title: "AI Powered",
//               description: "Intelligent translation assistance.",
//             },
//             {
//               title: "Instant Results",
//               description: "Get translations in seconds.",
//             },
//           ].map((item) => (
//             <div
//               key={item.title}
//               className="rounded-2xl border border-slate-200 bg-white p-5 text-center"
//             >
//               <h3 className="font-bold text-slate-800">{item.title}</h3>
//               <p className="mt-2 text-xs text-slate-500">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LangCode } from "@/lib/languages";
import { trackEvent } from "@/lib/tracker";

/* ───────────── Languages ───────────── */
const c = (v: string) => v as LangCode;

const LANGS = [
  { code: c("en"), native: "English", name: "English", short: "EN" },
  { code: c("hi"), native: "हिन्दी", name: "Hindi", short: "HI" },
  { code: c("bn"), native: "বাংলা", name: "Bengali", short: "BN" },
  { code: c("mr"), native: "मराठी", name: "Marathi", short: "MR" },
  { code: c("te"), native: "తెలుగు", name: "Telugu", short: "TE" },
  { code: c("ta"), native: "தமிழ்", name: "Tamil", short: "TA" },
  { code: c("gu"), native: "ગુજરાતી", name: "Gujarati", short: "GU" },
  { code: c("kn"), native: "ಕನ್ನಡ", name: "Kannada", short: "KN" },
];

const indexOfLang = (code: LangCode) =>
  Math.max(0, LANGS.findIndex((l) => l.code === code));

/* ───────────── Hooks ───────────── */
const graphemes = (s: string): string[] => {
  const I = Intl as any;
  return I.Segmenter
    ? Array.from(new I.Segmenter(undefined, { granularity: "grapheme" }).segment(s), (x: any) => x.segment as string)
    : Array.from(s);
};

/** Returns `target` revealed left-to-right out of scrambled glyphs from the same script. */
function useDecode(target: string, frames = 26) {
  const [out, setOut] = useState(target);

  useEffect(() => {
    if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(target);
      return;
    }
    const g = graphemes(target);
    const pool = g.filter((ch) => ch.trim());
    let f = 0;
    const t = setInterval(() => {
      f++;
      if (f >= frames) {
        clearInterval(t);
        setOut(target);
        return;
      }
      const reveal = Math.floor((f / frames) * g.length);
      setOut(g.map((ch, k) => (k < reveal || !ch.trim() ? ch : pool[Math.floor(Math.random() * pool.length)])).join(""));
    }, 30);
    return () => clearInterval(t);
  }, [target, frames]);

  return out;
}

const MAX_CHARS = 5000;

function useTranslate() {
  const [from, setFromRaw] = useState<LangCode>("en");
  const [to, setToRaw] = useState<LangCode>("te");
  const [text, setTextRaw] = useState("");
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setFrom = (c: LangCode) => { setFromRaw(c); setError(""); };
  const setTo = (c: LangCode) => { setToRaw(c); setError(""); };
  const setText = (v: string) => { setTextRaw(v.slice(0, MAX_CHARS)); setError(""); };

  const swap = () => {
    setFromRaw(to);
    setToRaw(from);
    setTranslated("");
    setError("");
  };

  const translate = async () => {
    if (!text.trim()) return setError("Please enter some text to translate.");
    if (from === to) return setError("Please select two different languages.");

    setLoading(true);
    setError("");
    setTranslated("");
    setCopied(false);

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.trim(), from, to }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Translation failed.");
      if (typeof data.translated !== "string" || !data.translated.trim()) {
        throw new Error("The translation service returned an empty response.");
      }
      setTranslated(data.translated);
      trackEvent({ type: "translate", language: to, ts: Date.now() });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copy = async () => {
    if (!translated) return;
    try {
      await navigator.clipboard.writeText(translated);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Unable to copy. Please copy the text manually.");
    }
  };

  return { from, to, text, translated, loading, error, copied, setFrom, setTo, setText, swap, translate, copy };
}

/* ───────────── Language route (drag a language onto a port) ───────────── */
type Role = "from" | "to";

type RouteProps = {
  from: LangCode;
  to: LangCode;
  onFrom: (code: LangCode) => void;
  onTo: (code: LangCode) => void;
  onSwap: () => void;
  busy: boolean;
};

function LangRoute({ from, to, onFrom, onTo, onSwap, busy }: RouteProps) {
  const [armed, setArmed] = useState<Role>("to");
  const [drag, setDrag] = useState<{ code: LangCode; x: number; y: number } | null>(null);
  const [over, setOver] = useState<Role | null>(null);
  const [turns, setTurns] = useState(0);
  const fromRef = useRef<HTMLButtonElement>(null);
  const toRef = useRef<HTMLButtonElement>(null);
  const gesture = useRef({ id: -1, x: 0, y: 0, moved: false });

  const F = LANGS[indexOfLang(from)];
  const T = LANGS[indexOfLang(to)];

  // Dropping a language that already sits on the other port swaps the two
  const assign = (role: Role, code: LangCode) => {
    if (role === "from") (code === to ? onSwap : () => onFrom(code))();
    else (code === from ? onSwap : () => onTo(code))();
  };

  const hit = (x: number, y: number): Role | null => {
    const pad = 18;
    for (const role of ["from", "to"] as const) {
      const r = (role === "from" ? fromRef : toRef).current?.getBoundingClientRect();
      if (r && x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) return role;
    }
    return null;
  };

  const endDrag = () => {
    gesture.current.id = -1;
    setDrag(null);
    setOver(null);
  };

  const port = (role: Role, cur: (typeof LANGS)[number], ref: React.Ref<HTMLButtonElement>) => (
    <div className="tr-port">
      <span className="tr-label">{role === "from" ? "From" : "To"}</span>
      <button
        ref={ref}
        type="button"
        className="tr-ring"
        data-armed={armed === role || undefined}
        data-over={over === role || undefined}
        aria-pressed={armed === role}
        aria-label={`${role === "from" ? "From" : "To"} ${cur.name}. Select, then choose a language.`}
        onClick={() => setArmed(role)}
      >
        <b key={cur.code} lang={cur.code}>{cur.native}</b>
      </button>
      <span className="tr-pname">{cur.name}</span>
    </div>
  );

  return (
    <>
      <div className="tr-route">
        {port("from", F, fromRef)}
        <div className="tr-link" data-busy={busy || undefined}>
          <span className="tr-wire" />
          <i className="tr-bit" /><i className="tr-bit" /><i className="tr-bit" />
          <button
            type="button"
            className="tr-swap"
            aria-label="Swap languages"
            disabled={busy}
            onClick={() => {
              onSwap();
              setTurns((n) => n + 1);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${turns * 180}deg)` }}>
              <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />
            </svg>
          </button>
        </div>
        {port("to", T, toRef)}
      </div>

      <div className="tr-tray" role="group" aria-label="Languages">
        {LANGS.map((l) => (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            className="tr-chip"
            disabled={busy}
            data-role={from === l.code ? "From" : to === l.code ? "To" : undefined}
            data-lift={drag?.code === l.code || undefined}
            onPointerDown={(e) => {
              gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const g = gesture.current;
              if (g.id !== e.pointerId) return;
              if (!g.moved && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 6) g.moved = true;
              if (g.moved) {
                setDrag({ code: l.code, x: e.clientX, y: e.clientY });
                setOver(hit(e.clientX, e.clientY));
              }
            }}
            onPointerUp={(e) => {
              const g = gesture.current;
              if (g.id !== e.pointerId) return;
              const role = g.moved ? hit(e.clientX, e.clientY) : armed;
              endDrag();
              if (role) assign(role, l.code);
            }}
            onPointerCancel={endDrag}
            onClick={(e) => {
              if (e.detail === 0) assign(armed, l.code); // keyboard
            }}
          >
            {l.native}
          </button>
        ))}
      </div>
      <p className="tr-tip">Drag a language onto a port, or tap one to set the glowing port.</p>

      {drag && (
        <div className="tr-ghost" lang={drag.code} style={{ left: drag.x, top: drag.y }}>
          {LANGS[indexOfLang(drag.code)].native}
        </div>
      )}
    </>
  );
}

/* ───────────── Styles ───────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');
.tr-page { --bg:#000; --panel:#08080a; --fg:#f1f1ef; --dim:#8b8b92; --line:rgba(255,255,255,.09); --a1:#8ab4ff; --a2:#c58af9; --out:cubic-bezier(.16,1,.3,1);
  position:relative; min-height:100svh; overflow-x:clip; background:var(--bg); color:var(--fg); color-scheme:dark; font-weight:300; -webkit-font-smoothing:antialiased;
  font-family:"Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada",system-ui,sans-serif; }
.tr-page:before { content:""; position:absolute; inset:0 0 auto 0; height:520px; pointer-events:none; background:radial-gradient(ellipse 50% 60% at 50% 0%, rgba(138,180,255,.09), transparent 70%); }
.tr-page *, .tr-page *:before, .tr-page *:after { box-sizing:border-box; }
.tr-page button { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
.tr-page ::selection { background:rgba(138,180,255,.35); }
.tr-page :focus-visible { outline:2px solid var(--a1); outline-offset:3px; }

.tr-top { position:absolute; inset:0 0 auto 0; z-index:2; padding:26px 28px; font-size:13px; }
.tr-back { color:var(--dim); text-decoration:none; transition:color .3s; }
.tr-back:hover { color:var(--fg); }
.tr-wrap { position:relative; width:min(1080px, calc(100% - 40px)); margin:0 auto; padding:clamp(88px, 13vh, 128px) 0 72px; }

.tr-hero { margin-bottom:clamp(32px, 6vh, 56px); text-align:center; animation:tr-rise .9s var(--out) both; }
.tr-title { margin:0; font-size:clamp(2.2rem, 5.4vw, 4.2rem); font-weight:300; line-height:1.08; letter-spacing:-.04em; background:linear-gradient(180deg,#fff 25%,#8a8a94); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
.tr-sub { max-width:44ch; margin:16px auto 0; font-size:15px; line-height:1.6; color:var(--dim); }

.tr-card { position:relative; padding:clamp(20px, 3vw, 36px); overflow:hidden; border:1px solid var(--line); border-radius:28px; background:var(--panel); animation:tr-rise .9s .12s var(--out) both; }
.tr-card:after { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .45s; background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.05), transparent 65%); }
.tr-card:hover:after { opacity:1; }
@keyframes tr-rise { from { opacity:0; transform:translateY(16px); } }

/* language route */
.tr-route { display:grid; grid-template-columns:auto 1fr auto; gap:clamp(12px, 3vw, 32px); align-items:center; }
.tr-port { display:flex; flex-direction:column; align-items:center; gap:10px; }
.tr-label, .tr-pname { font-size:12.5px; color:var(--dim); }
.tr-ring { display:grid; place-items:center; width:clamp(92px, 12vw, 124px); aspect-ratio:1; padding:6px; border:1px solid var(--line); border-radius:50%; background:#050506; text-align:center; font-size:clamp(1.1rem, 1.9vw, 1.5rem); line-height:1.25; transition:border-color .3s, box-shadow .4s, transform .5s var(--out); }
.tr-ring b { font-weight:300; animation:tr-swapin .5s var(--out); }
.tr-ring:hover { border-color:rgba(255,255,255,.28); }
.tr-ring[data-armed] { border-color:rgba(138,180,255,.6); box-shadow:0 0 0 6px rgba(138,180,255,.07); }
.tr-ring[data-over] { transform:scale(1.1); border-color:var(--a2); box-shadow:0 0 0 12px rgba(197,138,249,.1); }
@keyframes tr-swapin { from { opacity:0; transform:translateY(8px); } }
.tr-link { position:relative; display:grid; place-items:center; height:46px; min-width:0; }
.tr-wire { position:absolute; left:0; right:0; top:50%; height:1px; background:repeating-linear-gradient(90deg, rgba(255,255,255,.22) 0 4px, transparent 4px 9px); }
.tr-bit { position:absolute; top:50%; width:38px; height:2px; margin-top:-1px; border-radius:2px; background:linear-gradient(90deg, transparent, var(--a1), var(--a2)); opacity:0; animation:tr-flow 2.7s linear infinite; }
.tr-bit:nth-of-type(2) { animation-delay:-.9s; } .tr-bit:nth-of-type(3) { animation-delay:-1.8s; }
.tr-link[data-busy] .tr-bit { animation-duration:.8s; }
@keyframes tr-flow { from { left:-12%; opacity:0; } 15% { opacity:1; } 85% { opacity:1; } to { left:100%; opacity:0; } }
.tr-swap { position:relative; z-index:1; display:grid; place-items:center; width:44px; height:44px; border:1px solid var(--line); border-radius:50%; background:var(--panel); transition:background .3s, color .3s, border-color .3s; }
.tr-swap svg { width:17px; height:17px; transition:transform .7s var(--out); }
.tr-swap:hover:not(:disabled) { background:var(--fg); color:#000; border-color:var(--fg); }
.tr-swap:disabled { opacity:.4; cursor:default; }
.tr-tray { display:flex; flex-wrap:wrap; justify-content:center; gap:10px 8px; margin-top:28px; padding-top:24px; border-top:1px solid var(--line); }
.tr-chip { position:relative; padding:9px 16px; border:1px solid var(--line); border-radius:99px; font-size:14px; font-weight:400; color:var(--dim); cursor:grab; user-select:none; touch-action:none; transition:color .3s, border-color .3s, opacity .3s; }
.tr-chip:hover:not(:disabled) { color:var(--fg); border-color:rgba(255,255,255,.28); }
.tr-chip[data-role] { color:var(--fg); border-color:rgba(255,255,255,.3); }
.tr-chip[data-role]:after { content:attr(data-role); position:absolute; top:-8px; right:-4px; padding:1px 7px; border-radius:99px; background:linear-gradient(135deg, var(--a1), var(--a2)); color:#000; font-size:9.5px; font-weight:500; letter-spacing:.04em; }
.tr-chip[data-lift] { opacity:.3; }
.tr-chip:disabled { cursor:default; opacity:.5; }
.tr-tip { margin:16px 0 0; text-align:center; font-size:12px; color:#5f5f66; }
.tr-ghost { position:fixed; z-index:60; padding:9px 18px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; pointer-events:none; transform:translate(-50%, -50%) scale(1.06); box-shadow:0 14px 40px rgba(0,0,0,.65); }

/* panes */
.tr-panes { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:28px; }
.tr-paneHead { display:flex; align-items:center; justify-content:space-between; height:28px; margin-bottom:10px; font-size:13px; color:var(--dim); }
.tr-count { display:flex; align-items:center; gap:8px; font-size:12px; font-variant-numeric:tabular-nums; }
.tr-count svg { width:22px; height:22px; color:var(--a1); }
.tr-copy { font-size:12.5px; transition:color .3s; }
.tr-copy:hover { color:var(--fg); }
.tr-field, .tr-out { width:100%; min-height:250px; padding:20px; border:1px solid var(--line); border-radius:18px; background:rgba(255,255,255,.02); font-size:15.5px; font-weight:300; line-height:1.7; color:var(--fg); transition:border-color .3s, background .3s; }
.tr-field { display:block; resize:none; outline:none; font-family:inherit; }
.tr-field::placeholder, .tr-ph { color:#55555c; }
.tr-field:focus { border-color:rgba(138,180,255,.5); background:rgba(255,255,255,.035); }
.tr-field:disabled { opacity:.6; }
.tr-out { white-space:pre-wrap; overflow-wrap:anywhere; }
.tr-bars span { display:block; height:10px; margin-bottom:14px; border-radius:6px; background:linear-gradient(90deg, var(--line), rgba(255,255,255,.2), var(--line)); background-size:200% 100%; animation:tr-sheen 1.3s linear infinite; }
.tr-bars span:nth-child(1) { width:92%; } .tr-bars span:nth-child(2) { width:76%; } .tr-bars span:nth-child(3) { width:58%; }
@keyframes tr-sheen { to { background-position:-200% 0; } }

.tr-err { margin-top:20px; padding:12px 16px; border:1px solid rgba(255,138,138,.25); border-radius:14px; background:rgba(255,138,138,.06); font-size:14px; color:#ffa8a8; }
.tr-bar { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:28px; padding-top:22px; border-top:1px solid var(--line); }
.tr-hint { font-size:12.5px; color:var(--dim); }
.tr-go { position:relative; isolation:isolate; overflow:hidden; display:inline-flex; align-items:center; gap:14px; height:48px; padding:0 22px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; }
.tr-go:before { content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(100deg,var(--a1),var(--a2)); transform:translateY(101%); border-radius:50% 50% 0 0 / 100% 100% 0 0; transition:transform .55s var(--out), border-radius .55s var(--out); }
.tr-go:hover:not(:disabled):before { transform:none; border-radius:0; }
.tr-go svg { width:16px; height:16px; transition:transform .5s var(--out); }
.tr-go:hover:not(:disabled) svg { transform:translateX(4px); }
.tr-go:disabled { opacity:.35; cursor:not-allowed; }
.tr-spin { width:15px; height:15px; border:2px solid rgba(0,0,0,.2); border-top-color:#000; border-radius:50%; animation:tr-turn .7s linear infinite; }
@keyframes tr-turn { to { transform:rotate(360deg); } }
.tr-facts { margin-top:26px; text-align:center; font-size:12.5px; color:var(--dim); }

@media (max-width:860px) {
  .tr-panes { grid-template-columns:1fr; }
  .tr-field, .tr-out { min-height:200px; }
}
@media (max-width:520px) { .tr-hint { display:none; } .tr-go { width:100%; justify-content:center; } }
@media (prefers-reduced-motion:reduce) {
  .tr-page *, .tr-page *:before, .tr-page *:after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
}
`;

/* ───────────── Page ───────────── */
const RING = 2 * Math.PI * 9;

export default function TranslatePage() {
  const t = useTranslate();
  const shown = useDecode(t.translated);
  const canRun = !t.loading && !!t.text.trim();

  // Soft pointer light across the card
  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <main className="tr-page">
      <style>{CSS}</style>
      <header className="tr-top">
        <Link href="/" className="tr-back">← Back to home</Link>
      </header>

      <div className="tr-wrap">
        <div className="tr-hero">
          <h1 className="tr-title">Say it in any language.</h1>
          <p className="tr-sub">Translate words, sentences and ideas across eight languages.</p>
        </div>

        <section className="tr-card" onMouseMove={spot}>
          <LangRoute from={t.from} to={t.to} onFrom={t.setFrom} onTo={t.setTo} onSwap={t.swap} busy={t.loading} />

          <div className="tr-panes">
            <div>
              <div className="tr-paneHead">
                <label htmlFor="source-text">Original text</label>
                <span className="tr-count">
                  {t.text.length}/{MAX_CHARS}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="2" />
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - t.text.length / MAX_CHARS)} transform="rotate(-90 12 12)" />
                  </svg>
                </span>
              </div>
              <textarea
                id="source-text"
                className="tr-field"
                lang={t.from}
                rows={9}
                maxLength={MAX_CHARS}
                value={t.text}
                disabled={t.loading}
                placeholder="Enter the text you want to translate..."
                onChange={(e) => t.setText(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && canRun) t.translate();
                }}
              />
            </div>

            <div>
              <div className="tr-paneHead">
                <span id="translated-label">Translation</span>
                {t.translated && (
                  <button type="button" className="tr-copy" onClick={t.copy}>
                    {t.copied ? "Copied ✓" : "Copy text"}
                  </button>
                )}
              </div>
              <div className="tr-out" lang={t.to} aria-live="polite" aria-labelledby="translated-label">
                {t.loading ? (
                  <div className="tr-bars" aria-label="Translating">
                    <span /><span /><span />
                  </div>
                ) : shown ? (
                  shown
                ) : (
                  <span className="tr-ph">Your translation will appear here.</span>
                )}
              </div>
            </div>
          </div>

          {t.error && (
            <div role="alert" className="tr-err">
              {t.error}
            </div>
          )}

          <div className="tr-bar">
            <span className="tr-hint">Press Ctrl / ⌘ + Enter to translate</span>
            <button type="button" className="tr-go" disabled={!canRun} onClick={t.translate}>
              {t.loading ? (
                <>
                  <span className="tr-spin" /> Translating
                </>
              ) : (
                <>
                  Translate
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </section>

        <p className="tr-facts">8 languages · AI-powered · Instant results</p>
      </div>
    </main>
  );
}