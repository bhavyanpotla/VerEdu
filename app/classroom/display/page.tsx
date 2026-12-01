// "use client";

// import {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import { LANGUAGES, type LangCode } from "@/lib/languages";
// import { subscribe } from "@/lib/classroomChannel";
// import { speak } from "@/lib/sarvamSpeak";
// import { trackEvent } from "@/lib/tracker";

// interface ClassroomSentence {
//   id: number;
//   english: string;
//   translated: string;
// }

// interface QueueItem {
//   text: string;
//   language: LangCode;
// }

// export default function DisplayPage() {
//   const [language, setLanguage] = useState<LangCode>("hi");

//   const [current, setCurrent] =
//     useState<ClassroomSentence | null>(null);

//   const [history, setHistory] = useState<ClassroomSentence[]>([]);

//   const [fontSize, setFontSize] = useState(64);

//   const [started, setStarted] = useState(false);

//   const [speakEnabled, setSpeakEnabled] = useState(true);

//   const [noVoice, setNoVoice] = useState(false);

//   const [loading, setLoading] = useState(false);

//   const [error, setError] = useState("");

//   const [connected, setConnected] = useState(false);

//   const queueRef = useRef<QueueItem[]>([]);

//   const processingRef = useRef(false);

//   const currentLanguageRef = useRef<LangCode>("hi");

//   const speakEnabledRef = useRef(true);

//   const startedRef = useRef(false);

//   const clearVersionRef = useRef(0);

//   const sentenceIdRef = useRef(0);

//   useEffect(() => {
//     currentLanguageRef.current = language;
//   }, [language]);

//   useEffect(() => {
//     speakEnabledRef.current = speakEnabled;
//   }, [speakEnabled]);

//   useEffect(() => {
//     startedRef.current = started;
//   }, [started]);

//   const processQueue = useCallback(async () => {
//     if (processingRef.current) return;

//     processingRef.current = true;

//     setLoading(true);

//     try {
//       while (queueRef.current.length > 0) {
//         const item = queueRef.current.shift();

//         if (!item) continue;

//         const requestVersion = clearVersionRef.current;

//         setError("");

//         try {
//           const response = await fetch("/api/translate", {
//             method: "POST",

//             headers: {
//               "Content-Type": "application/json",
//             },

//             body: JSON.stringify({
//               text: item.text,
//               from: "en",
//               to: item.language,
//             }),
//           });

//           const data = await response.json();

//           if (!response.ok) {
//             throw new Error(
//               data.error || "Translation failed."
//             );
//           }

//           if (typeof data.translated !== "string") {
//             throw new Error("Invalid translation response.");
//           }

//           // Ignore results belonging to a cleared classroom session.
//           if (requestVersion !== clearVersionRef.current) {
//             continue;
//           }

//           const result: ClassroomSentence = {
//             id: ++sentenceIdRef.current,
//             english: item.text,
//             translated: data.translated,
//           };

//           setCurrent((previous) => {
//             if (previous) {
//               setHistory((oldHistory) =>
//                 [previous, ...oldHistory].slice(0, 3)
//               );
//             }

//             return result;
//           });

//           try {
//             trackEvent({
//               type: "classroom",
//               language: item.language,
//               topic: item.text,
//               ts: Date.now(),
//             });
//           } catch {
//             // Tracking should not interrupt classroom translation.
//           }

//           if (speakEnabledRef.current && startedRef.current) {
//             const success = speak(
//               data.translated,
//               item.language
//             );

//             setNoVoice(!success);
//           }

//         } catch (err) {
//           if (requestVersion !== clearVersionRef.current) {
//             continue;
//           }

//           const message =
//             err instanceof Error
//               ? err.message
//               : "Something went wrong during translation.";

//           setError(message);
//         }
//       }
//     } finally {
//       processingRef.current = false;
//       setLoading(false);

//       // Process any item added while the current request was finishing.
//       if (queueRef.current.length > 0) {
//         void processQueue();
//       }
//     }
//   }, []);

//   useEffect(() => {
//     const unsubscribe = subscribe((message) => {
//       if (message.type === "clear") {
//         clearVersionRef.current++;

//         queueRef.current = [];

//         setCurrent(null);
//         setHistory([]);
//         setError("");
//         setNoVoice(false);
//         setLoading(false);

//         if ("speechSynthesis" in window) {
//           window.speechSynthesis.cancel();
//         }

//         return;
//       }

//       if (message.type === "sentence") {
//         if (!message.text.trim()) return;

//         queueRef.current.push({
//           text: message.text.trim(),
//           language: currentLanguageRef.current,
//         });

//         setConnected(true);

//         void processQueue();
//       }
//     });

//     return () => {
//       unsubscribe();

//       queueRef.current = [];

//       if ("speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }
//     };
//   }, [processQueue]);

//   const handleStart = () => {
//     if ("speechSynthesis" in window) {
//       window.speechSynthesis.resume();
//     }

//     setStarted(true);
//     startedRef.current = true;
//   };

//   const handleLanguageChange = (
//     event: React.ChangeEvent<HTMLSelectElement>
//   ) => {
//     const newLanguage = event.target.value as LangCode;

//     setLanguage(newLanguage);

//     currentLanguageRef.current = newLanguage;

//     setNoVoice(false);
//   };

//   const handleSpeechToggle = () => {
//     setSpeakEnabled((previous) => {
//       const next = !previous;

//       speakEnabledRef.current = next;

//       if (!next && "speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }

//       return next;
//     });
//   };

//   const handleFontChange = (
//     event: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setFontSize(Number(event.target.value));
//   };

//   const selectedLanguage = LANGUAGES.find(
//     (item) => item.code === language
//   );

//   return (
//     <main className="min-h-screen bg-[#080d18] text-white flex flex-col">

//       {/* Header */}

//       <header className="border-b border-white/10 px-6 py-5">

//         <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-5">

//           <div>
//             <p className="text-xs tracking-[0.25em] uppercase text-blue-400 mb-2">
//               Vernacular Education Platform
//             </p>

//             <h1 className="text-xl md:text-2xl font-semibold">
//               Live Classroom Display
//             </h1>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">

//             <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-300">
//               <span className={`w-2 h-2 rounded-full ${
//                 connected
//                   ? "bg-green-400"
//                   : "bg-slate-500"
//               }`} />

//               {connected ? "Receiving Sentences" : "Waiting for Teacher"}
//             </div>

//             <button
//               onClick={handleStart}
//               disabled={started}
//               className="rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-green-700 px-5 py-2.5 text-sm font-semibold transition"
//             >
//               {started ? "Audio Ready ✓" : "▶ Start"}
//             </button>

//           </div>

//         </div>

//       </header>

//       {/* Controls */}

//       <section className="border-b border-white/10 bg-[#0c1423] px-6 py-5">

//         <div className="max-w-7xl mx-auto flex flex-wrap items-end gap-6">

//           <div className="flex flex-col gap-2">

//             <label
//               htmlFor="classroom-language"
//               className="text-xs uppercase tracking-wider text-slate-400"
//             >
//               Translation Language
//             </label>

//             <select
//               id="classroom-language"
//               value={language}
//               onChange={handleLanguageChange}
//               className="min-w-48 rounded-lg border border-white/10 bg-[#111c2d] px-4 py-3 text-white outline-none focus:border-blue-500"
//             >
//               {LANGUAGES.filter(
//                 (item) => item.code !== "en"
//               ).map((item) => (
//                 <option
//                   key={item.code}
//                   value={item.code}
//                   className="bg-slate-900"
//                 >
//                   {item.name} ({item.native})
//                 </option>
//               ))}
//             </select>

//           </div>

//           <div className="flex flex-col gap-2">

//             <label className="text-xs uppercase tracking-wider text-slate-400">
//               Speech
//             </label>

//             <button
//               onClick={handleSpeechToggle}
//               className={`rounded-lg px-5 py-3 text-sm font-medium border transition ${
//                 speakEnabled
//                   ? "bg-green-500/10 border-green-500/30 text-green-400"
//                   : "bg-white/5 border-white/10 text-slate-400"
//               }`}
//             >
//               {speakEnabled ? "🔊 Speak: ON" : "🔇 Speak: OFF"}
//             </button>

//           </div>

//           <div className="flex flex-col gap-2 min-w-48">

//             <label
//               htmlFor="font-size"
//               className="text-xs uppercase tracking-wider text-slate-400"
//             >
//               Translation Font Size: {fontSize}px
//             </label>

//             <input
//               id="font-size"
//               type="range"
//               min="32"
//               max="100"
//               step="2"
//               value={fontSize}
//               onChange={handleFontChange}
//               className="w-48 accent-blue-500"
//             />

//           </div>

//           <div className="ml-auto text-xs text-slate-500">
//             {loading ? "Translating..." : "Ready"}
//           </div>

//         </div>

//       </section>

//       {/* Main Translation Area */}

//       <section className="flex-1 px-6 py-10 md:py-14 flex flex-col justify-center">

//         <div className="max-w-6xl mx-auto w-full">

//           {/* Language indicator */}

//           <div className="text-center mb-10">

//             <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-300">
//               {selectedLanguage?.native}
//             </span>

//           </div>

//           {/* Previous translations */}

//           {history.length > 0 && (
//             <div className="space-y-4 mb-12">

//               {history.slice(0, 3).map((item) => (
//                 <div
//                   key={item.id}
//                   className="text-center opacity-40"
//                 >
//                   <p
//                     className="font-medium leading-relaxed"
//                     style={{
//                       fontSize: `${Math.max(fontSize * 0.32, 18)}px`,
//                     }}
//                   >
//                     {item.translated}
//                   </p>
//                 </div>
//               ))}

//             </div>
//           )}

//           {/* Current translation */}

//           <div className="min-h-64 flex flex-col items-center justify-center text-center">

//             {current ? (
//               <div className="w-full">

//                 <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-blue-400 mb-8">
//                   <span className="w-2 h-2 rounded-full bg-blue-400" />
//                   Live Translation
//                 </div>

//                 <h2
//                   className="font-semibold leading-relaxed break-words"
//                   style={{
//                     fontSize: `clamp(32px, ${fontSize / 10}vw, ${fontSize}px)`,
//                   }}
//                 >
//                   {current.translated}
//                 </h2>

//                 <div className="mt-12 max-w-3xl mx-auto border-t border-white/10 pt-7">

//                   <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-3">
//                     Original English
//                   </p>

//                   <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
//                     {current.english}
//                   </p>

//                 </div>

//               </div>
//             ) : (
//               <div className="text-center">

//                 <div className="text-5xl mb-7 text-slate-700">
//                   ◉
//                 </div>

//                 <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-4">
//                   Waiting for the Teacher
//                 </h2>

//                 <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
//                   Once the teacher starts speaking, translations
//                   will appear here automatically in{" "}
//                   {selectedLanguage?.name || "your selected language"}.
//                 </p>

//               </div>
//             )}

//           </div>

//           {/* Errors */}

//           {error && (
//             <div className="mt-10 max-w-2xl mx-auto rounded-xl border border-red-500/30 bg-red-500/10 p-5 text-center">

//               <p className="text-red-400 font-medium">
//                 Translation Error
//               </p>

//               <p className="text-sm text-red-300 mt-2">
//                 {error}
//               </p>

//             </div>
//           )}

//           {/* Voice warning */}

//           {noVoice && speakEnabled && (
//             <div className="mt-8 max-w-2xl mx-auto rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-center">

//               <p className="text-yellow-300 text-sm font-medium">
//                 No voice on this device
//               </p>

//               <p className="text-yellow-200/70 text-xs mt-2">
//                 Text translation is working, but this device does
//                 not have a speech voice available for the selected
//                 language. You can continue reading the translations.
//               </p>

//             </div>
//           )}

//         </div>

//       </section>

//       {/* Footer */}

//       <footer className="border-t border-white/10 px-6 py-5">

//         <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-3 text-xs text-slate-500">

//           <p>
//             Vernacular Education & Real-Time Translation Platform
//           </p>

//           <p>
//             {selectedLanguage?.name || "Language"} · Live Classroom
//           </p>

//         </div>

//       </footer>

//     </main>
//   );
// }

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LANGUAGES, type LangCode } from "@/lib/languages";
import { subscribe } from "@/lib/classroomChannel";
import { speak } from "@/lib/sarvamSpeak";
import { trackEvent } from "@/lib/tracker";

interface ClassroomSentence { id: number; english: string; translated: string; }
interface QueueItem { text: string; language: LangCode; }

const LANG_COLORS: Record<string, [string, string]> = {
  hi: ["#8ab4ff", "#4f8ef7"],
  bn: ["#c58af9", "#9b59f5"],
  mr: ["#67e8f9", "#0ea5e9"],
  te: ["#4ade80", "#16a34a"],
  ta: ["#fbbf24", "#f59e0b"],
  gu: ["#f9a8d4", "#ec4899"],
  kn: ["#86efac", "#22c55e"],
  pa: ["#fdba74", "#f97316"],
};

const DISPLAY_LANGS = [
  { code: "hi", name: "Hindi",    native: "हिन्दी"  },
  { code: "bn", name: "Bengali",  native: "বাংলা"   },
  { code: "mr", name: "Marathi",  native: "मराठी"  },
  { code: "te", name: "Telugu",   native: "తెలుగు"  },
  { code: "ta", name: "Tamil",    native: "தமிழ்"   },
  { code: "gu", name: "Gujarati", native: "ગુજરાતી" },
  { code: "kn", name: "Kannada",  native: "ಕನ್ನಡ"   },
];

/* ── icons ── */
const BackIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" width="13" height="13">
    <path d="M9 3 4 7l5 4"/>
  </svg>
);
const SpeakOnIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" width="15" height="15">
    <path d="M11 5 6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>
  </svg>
);
const SpeakOffIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" width="15" height="15">
    <path d="M11 5 6 9H3v6h3l5 4V5zM23 9l-6 6M17 9l6 6"/>
  </svg>
);

/* ── grapheme scramble ── */
function ScrambleText({ text, trigger }: { text: string; trigger: number }) {
  const [display, setDisplay] = useState(text);
  const prevTrigger = useRef(trigger);
  useEffect(() => {
    if (prevTrigger.current === trigger) return;
    prevTrigger.current = trigger;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text); return;
    }
    const chars = Array.from(text);
    const pool  = chars.filter(c => c.trim());
    const total = 26; let f = 0;
    const t = setInterval(() => {
      f++;
      if (f >= total) { clearInterval(t); setDisplay(text); return; }
      const rev = Math.floor((f / total) * chars.length);
      setDisplay(chars.map((c, i) =>
        i < rev || !c.trim() ? c : pool[Math.floor(Math.random() * pool.length)] ?? c
      ).join(""));
    }, 26);
    return () => clearInterval(t);
  }, [trigger, text]);
  return <>{display}</>;
}

/* ══════════════════════════════════════════════
   BASKETBALL HOOP LANGUAGE SELECTOR  (v2)
   - One ball per language. Drag + flick a ball into the hoop,
     or TAP it and it shoots by itself.
   - Keyboard: ← → pick a ball, Enter / Space shoots.
══════════════════════════════════════════════ */
const TAU = Math.PI * 2;

type Ball = {
  code: LangCode; hx: number; x: number; y: number; vx: number; vy: number;
  ang: number; w: number; mode: "home" | "drag" | "fly" | "back";
  t: number; bx: number; by: number; scored: boolean;
};

/* pre-rendered sprites: rotating base (leather + pebbles + seams) and a fixed shading/label layer */
function makeSprites(code: string, r: number, dpr: number) {
  const [c1, c2] = LANG_COLORS[code] ?? ["#f97316", "#c2410c"];
  const size = Math.ceil(r * 2 * dpr);
  const mk = () => {
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const x = c.getContext("2d")!;
    x.scale(size / (r * 2), size / (r * 2));
    x.translate(r, r);
    return [c, x] as const;
  };

  const [base, b] = mk();
  b.beginPath(); b.arc(0, 0, r, 0, TAU); b.clip();
  const g = b.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  b.fillStyle = g; b.fillRect(-r, -r, r * 2, r * 2);
  b.fillStyle = "rgba(0,0,0,.11)";
  for (let i = 0; i < 150; i++) {
    const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * r;
    b.beginPath(); b.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.022, 0, TAU); b.fill();
  }
  b.strokeStyle = "rgba(20,10,5,.78)"; b.lineWidth = Math.max(1.4, r * 0.07); b.lineCap = "round";
  b.beginPath(); b.moveTo(0, -r); b.lineTo(0, r); b.moveTo(-r, 0); b.lineTo(r, 0); b.stroke();
  b.beginPath(); b.arc(-r * 1.55, 0, r * 1.08, -1.3, 1.3); b.stroke();
  b.beginPath(); b.arc(r * 1.55, 0, r * 1.08, Math.PI - 1.3, Math.PI + 1.3); b.stroke();

  const [shade, s] = mk();
  const sg = s.createRadialGradient(-r * 0.4, -r * 0.45, r * 0.05, 0, 0, r * 1.05);
  sg.addColorStop(0, "rgba(255,255,255,.6)");
  sg.addColorStop(0.25, "rgba(255,255,255,0)");
  sg.addColorStop(0.65, "rgba(0,0,0,0)");
  sg.addColorStop(1, "rgba(0,0,0,.55)");
  s.beginPath(); s.arc(0, 0, r, 0, TAU); s.fillStyle = sg; s.fill();
  const native = DISPLAY_LANGS.find(l => l.code === code)?.native ?? "";
  s.font = `600 ${Math.max(r * 0.42, 9)}px Figtree, "Noto Sans", sans-serif`;
  s.textAlign = "center"; s.textBaseline = "middle";
  const tw = s.measureText(native).width + 8, th = Math.max(r * 0.62, 14);
  s.fillStyle = "rgba(255,255,255,.62)";
  s.beginPath();
  if ((s as any).roundRect) (s as any).roundRect(-tw / 2, -th / 2, tw, th, th / 2); else s.rect(-tw / 2, -th / 2, tw, th);
  s.fill();
  s.fillStyle = "rgba(0,0,0,.88)"; s.fillText(native, 0, 1);
  return { base, shade };
}

function BasketballSelector({ value, onChange }: { value: LangCode; onChange: (c: LangCode) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeLang, setActiveLang] = useState<LangCode>(value);
  const onChangeRef = useRef(onChange); onChangeRef.current = onChange;
  const valueRef = useRef(value);
  useEffect(() => { valueRef.current = value; setActiveLang(value); }, [value]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, dpr = 1, r = 24, hoopR = 48, netD = 52, hx = 0, hy = 0, homeY = 0;
    let sprites: Record<string, ReturnType<typeof makeSprites>> = {};
    let play: Ball | null = null;
    let drag: { b: Ball; ox: number; oy: number; sx: number; sy: number; st: number; s: { x: number; y: number; t: number }[] } | null = null;
    let commit = 0, scoreAnim = 0, boardShake = 0, netAmp = 0, frame = 0, raf = 0, dead = false;
    let kb = Math.max(0, DISPLAY_LANGS.findIndex(l => l.code === valueRef.current));

    const G = 0.42, E_FLOOR = 0.55, E_RIM = 0.6;
    const balls: Ball[] = DISPLAY_LANGS.map(l => ({
      code: l.code as LangCode, hx: 0, x: 0, y: 0, vx: 0, vy: 0, ang: 0, w: 0,
      mode: "home", t: 0, bx: 0, by: 0, scored: false,
    }));

    const buildSprites = () => { sprites = {}; balls.forEach(b => (sprites[b.code] = makeSprites(b.code, r, dpr))); };
    const layout = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      r = Math.max(15, Math.min(26, (W / balls.length) * 0.36));
      hoopR = r * 2.05; netD = hoopR * 1.1;
      hx = W / 2; hy = H * 0.3; homeY = H * 0.78;
      const slotW = W / balls.length;
      play = null; drag = null;
      balls.forEach((b, i) => { b.hx = slotW * i + slotW / 2; b.x = b.hx; b.y = homeY; b.vx = b.vy = b.w = 0; b.mode = "home"; b.scored = false; });
      buildSprites();
    };

    /* ── physics ── */
    const sub = (b: Ball, dt: number) => {
      const py = b.y;
      b.vy += G * dt;
      if (b.scored && b.y > hy && b.y < hy + netD && Math.abs(b.x - hx) < hoopR) {
        b.vx *= Math.pow(0.93, dt); b.vy *= Math.pow(0.95, dt); b.vx += (hx - b.x) * 0.01 * dt;
      }
      b.x += b.vx * dt; b.y += b.vy * dt; b.ang += b.w * dt;

      if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * 0.6; }
      if (b.x > W - r) { b.x = W - r; b.vx = -Math.abs(b.vx) * 0.6; }
      if (b.y < r) { b.y = r; b.vy = Math.abs(b.vy) * 0.5; }

      if (!b.scored) {
        for (const rx of [hx - hoopR, hx + hoopR]) {
          const dx = b.x - rx, dy = b.y - hy, d = Math.hypot(dx, dy), min = r + 3;
          if (d < min && d > 0) {
            const nx = dx / d, ny = dy / d;
            b.x = rx + nx * min; b.y = hy + ny * min;
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= (1 + E_RIM) * vn * nx; b.vy -= (1 + E_RIM) * vn * ny;
              b.w = -b.vx / r * 0.6;
              if (-vn > 2) boardShake = 8;
            }
          }
        }
        if (py < hy && b.y >= hy && b.vy > 0 && Math.abs(b.x - hx) < hoopR - 3) {
          b.scored = true; scoreAnim = 60; netAmp = 1;
          setActiveLang(b.code);
          if (!commit) { const code = b.code; commit = window.setTimeout(() => onChangeRef.current(code), 900); }
        }
      }
      if (b.y >= homeY) {
        b.y = homeY;
        b.vy = b.vy > 1.5 ? -b.vy * E_FLOOR : 0;
        b.vx *= 0.97; b.w = b.vx / r;
      }
    };

    const update = () => {
      frame++;
      if (boardShake > 0) boardShake--;
      if (scoreAnim > 0) scoreAnim--;
      netAmp *= 0.95;
      const b = play; if (!b) return;
      if (b.mode === "fly") {
        b.t++;
        sub(b, 0.5); sub(b, 0.5);
        const rest = b.y >= homeY - 0.5 && Math.abs(b.vx) < 0.8 && b.vy < 1;
        if ((rest && b.t > 20) || b.t > 300) { b.mode = "back"; b.t = 0; b.bx = b.x; b.by = b.y; b.w = 0; }
      } else if (b.mode === "back") {
        b.t += 1 / 26;
        const k = Math.min(1, b.t), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        b.x = b.bx + (b.hx - b.bx) * e;
        b.y = b.by + (homeY - b.by) * e - Math.sin(Math.PI * k) * 40;
        b.ang += 0.08 * (1 - k);
        if (k >= 1) { b.mode = "home"; b.x = b.hx; b.y = homeY; b.vx = b.vy = 0; b.scored = false; play = null; }
      }
    };

    /* ── drawing ── */
    const shadow = (x: number, h: number) => {
      const k = 1 - 0.6 * Math.min(1, h / (H * 0.5));
      ctx.fillStyle = `rgba(0,0,0,${0.38 * k})`;
      ctx.beginPath(); ctx.ellipse(x, homeY + r * 0.95, r * 0.85 * k, r * 0.2 * k, 0, 0, TAU); ctx.fill();
    };
    const drawBall = (b: Ball) => {
      const sp = sprites[b.code]; if (!sp) return;
      const sc = b.mode === "drag" ? 1.08 : 1;
      ctx.save(); ctx.translate(b.x, b.y); ctx.scale(sc, sc);
      ctx.save(); ctx.rotate(b.ang); ctx.drawImage(sp.base, -r, -r, r * 2, r * 2); ctx.restore();
      ctx.drawImage(sp.shade, -r, -r, r * 2, r * 2);
      ctx.restore();
    };
    const drawBoard = () => {
      const bw = hoopR * 3, bh = hoopR * 1.9, sx = boardShake > 0 ? (Math.random() - 0.5) * boardShake * 0.4 : 0;
      ctx.save(); ctx.translate(sx, 0);
      ctx.fillStyle = "rgba(255,255,255,.07)"; ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 2;
      ctx.beginPath();
      if ((ctx as any).roundRect) (ctx as any).roundRect(hx - bw / 2, hy - bh - 10, bw, bh, 8); else ctx.rect(hx - bw / 2, hy - bh - 10, bw, bh);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 1.5;
      ctx.strokeRect(hx - bw * 0.2, hy - bh * 0.62, bw * 0.4, bh * 0.4);
      ctx.restore();
    };
    const drawRim = (back: boolean) => {
      ctx.strokeStyle = "#f97316"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(hx, hy, hoopR, hoopR * 0.28, 0, back ? Math.PI : 0, back ? TAU : Math.PI);
      ctx.stroke();
    };
    const netPt = (i: number, f: number, pull: number, bx: number) => {
      const a = (i / 8) * Math.PI, c = Math.cos(a);
      const tx = hx + c * hoopR, ty = hy + Math.sin(a) * hoopR * 0.28;
      const sw = Math.sin(frame * 0.5 + i * 0.4) * netAmp * 5;
      const botX = hx + c * hoopR * 0.5 + sw + (bx - hx) * pull * 0.5, botY = hy + netD;
      const midX = (tx + botX) / 2 + c * pull * hoopR * 0.3 + sw * 0.5, midY = hy + netD * 0.5;
      const u = 1 - f;
      return [u * u * tx + 2 * u * f * midX + f * f * botX, u * u * ty + 2 * u * f * midY + f * f * botY];
    };
    const drawNet = () => {
      let pull = 0, bx = hx;
      if (play && play.y > hy - r && play.y < hy + netD + r && Math.abs(play.x - hx) < hoopR) {
        pull = Math.max(0, 1 - Math.abs(play.y - (hy + netD * 0.4)) / (netD * 0.9)); bx = play.x;
      }
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        ctx.beginPath();
        for (let k = 0; k <= 6; k++) { const [x, y] = netPt(i, k / 6, pull, bx); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      for (const f of [0.3, 0.6, 0.95]) {
        ctx.beginPath();
        for (let i = 0; i <= 8; i++) { const [x, y] = netPt(i, f, pull, bx); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const focused = document.activeElement === canvas;

      balls.forEach((b, i) => {
        const col = LANG_COLORS[b.code]?.[0] ?? "#8ab4ff", on = b.code === valueRef.current;
        ctx.save();
        ctx.strokeStyle = on ? col : "rgba(255,255,255,.1)"; ctx.lineWidth = on ? 2 : 1; ctx.setLineDash(on ? [] : [4, 4]);
        ctx.beginPath(); ctx.arc(b.hx, homeY, r + 7, 0, TAU); ctx.stroke();
        if (focused && kb === i) { ctx.setLineDash([]); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(b.hx, homeY, r + 12, 0, TAU); ctx.stroke(); }
        ctx.restore();
        ctx.fillStyle = on ? col : "rgba(255,255,255,.3)";
        ctx.font = `${on ? 500 : 300} 11px Figtree, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText(DISPLAY_LANGS[i].name, b.hx, homeY + r + 14);
        if (b.mode === "home") shadow(b.hx, 0);
      });
      balls.forEach(b => b.mode === "home" && drawBall(b));

      drawBoard(); drawRim(true);
      let behind = false;
      if (play) {
        shadow(play.x, homeY - play.y);
        behind = play.vy > 0 && play.mode === "fly" && play.y > hy - r * 1.8 && play.y < hy + netD + r && Math.abs(play.x - hx) < hoopR + r;
        if (behind) drawBall(play);
      }
      drawRim(false); drawNet();
      ctx.strokeStyle = "#f97316"; ctx.lineWidth = 2.5;
      [-1, 1].forEach(s => { ctx.beginPath(); ctx.moveTo(hx + s * (hoopR + 2), hy); ctx.lineTo(hx + s * (hoopR + 2), hy - 6); ctx.stroke(); });
      if (play && !behind) drawBall(play);

      if (scoreAnim > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(scoreAnim / 20, 1) * Math.min(1, (60 - scoreAnim) / 8);
        ctx.fillStyle = "#fbbf24"; ctx.font = `700 ${26 + (60 - scoreAnim) * 0.2}px Figtree, sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("SCORE!", hx, hy - hoopR * 2.1 - (60 - scoreAnim) * 0.8);
        ctx.restore();
      }
    };

    /* ── input ── */
    const shoot = (b: Ball) => {
      const T = 44, dx = hx - b.x, dy = hy - b.y;
      b.mode = "fly"; b.t = 0; b.scored = false;
      b.vx = dx / T; b.vy = (dy - G * (T * T / 2 + T / 4)) / T; b.w = -0.1;
      play = b;
    };
    const pos = (e: PointerEvent) => { const rc = canvas.getBoundingClientRect(); return { x: e.clientX - rc.left, y: e.clientY - rc.top }; };

    const onDown = (e: PointerEvent) => {
      if (play) return;
      const p = pos(e); let best: Ball | null = null, bd = r + 14;
      balls.forEach(b => { const d = Math.hypot(p.x - b.x, p.y - b.y); if (d < bd) { bd = d; best = b; } });
      if (!best) return;
      const b = best as Ball;
      play = b; b.mode = "drag"; b.scored = false; b.t = 0; b.w = 0;
      drag = { b, ox: p.x - b.x, oy: p.y - b.y, sx: p.x, sy: p.y, st: performance.now(), s: [{ x: p.x, y: p.y, t: performance.now() }] };
      kb = balls.indexOf(b);
      canvas.setPointerCapture(e.pointerId); e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const p = pos(e), now = performance.now();
      drag.b.x = Math.max(r, Math.min(W - r, p.x - drag.ox));
      drag.b.y = Math.max(r, Math.min(homeY, p.y - drag.oy));
      drag.s.push({ x: p.x, y: p.y, t: now });
      while (drag.s.length > 2 && now - drag.s[0].t > 90) drag.s.shift();
      e.preventDefault();
    };
    const onUp = (e: PointerEvent) => {
      if (!drag) return;
      const d = drag; drag = null; const b = d.b, p = pos(e), now = performance.now();
      if (Math.hypot(p.x - d.sx, p.y - d.sy) < 8 && now - d.st < 300) { shoot(b); return; }
      const a = d.s[0], z = d.s[d.s.length - 1], dt = Math.max(1, z.t - a.t) / 16.667;
      let vx = (z.x - a.x) / dt * 1.15, vy = (z.y - a.y) / dt * 1.15;
      const sp = Math.hypot(vx, vy);
      if (sp > 24) { vx *= 24 / sp; vy *= 24 / sp; }
      if (sp < 1.5) { vx = 0; vy = 0; }
      b.vx = vx; b.vy = vy; b.w = vx / r; b.mode = "fly"; b.t = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") { kb = (kb + 1) % balls.length; e.preventDefault(); }
      else if (e.key === "ArrowLeft") { kb = (kb + balls.length - 1) % balls.length; e.preventDefault(); }
      else if ((e.key === "Enter" || e.key === " ") && !play) { shoot(balls[kb]); e.preventDefault(); }
    };

    /* ── loop (fixed 60Hz step, no React state per frame) ── */
    let last = performance.now(), acc = 0;
    const loop = (now: number) => {
      acc += Math.min(50, now - last); last = now;
      while (acc >= 16.667) { acc -= 16.667; update(); }
      draw();
      raf = requestAnimationFrame(loop);
    };

    layout();
    const ro = new ResizeObserver(layout); ro.observe(canvas);
    (document as any).fonts?.ready.then(() => { if (!dead && W) buildSprites(); });
    canvas.addEventListener("pointerdown", onDown, { passive: false });
    canvas.addEventListener("pointermove", onMove, { passive: false });
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(loop);

    return () => {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); clearTimeout(commit);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  const [c1] = LANG_COLORS[activeLang] ?? ["#8ab4ff"];
  const lang = DISPLAY_LANGS.find(l => l.code === activeLang);

  return (
    <div className="bsk-wrap">
      <div className="bsk-label" style={{ color: c1 }}>
        <span className="bsk-label-native">{lang?.native}</span>
        <span className="bsk-label-name">{lang?.name}</span>
      </div>
      <canvas ref={canvasRef} className="bsk-canvas" tabIndex={0}
        aria-label="Drag a basketball into the hoop to select a language. Tap a ball to shoot it. Arrow keys and Enter also work." />
    </div>
  );
}

/* ══════════════════════════════════════════════
   PARTICLE FIELD — waiting state
══════════════════════════════════════════════ */
function ParticleField({ accentRgb }: { accentRgb: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    type P = { x:number; y:number; vx:number; vy:number; r:number; op:number; phase:number; speed:number; };
    const particles: P[] = [];
    const COUNT = 55;

    const resize = () => {
      canvas.width  = canvas.offsetWidth  * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.offsetWidth, H = () => canvas.offsetHeight;

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x:     Math.random() * W(),
        y:     Math.random() * H(),
        vx:    (Math.random() - 0.5) * 0.35,
        vy:    (Math.random() - 0.5) * 0.35,
        r:     1 + Math.random() * 2.5,
        op:    0.15 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.004 + Math.random() * 0.008,
      });
    }

    let raf = 0, t = 0;
    const tick = () => {
      ctx.clearRect(0, 0, W(), H());
      t += 0.012;
      const [r, g, b] = accentRgb.split(",").map(Number);

      /* connections */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${r},${g},${b},${0.12 * (1 - d / 110)})`;
            ctx.lineWidth   = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      /* dots */
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W(); if (p.x > W()) p.x = 0;
        if (p.y < 0) p.y = H(); if (p.y > H()) p.y = 0;
        const pulse = 0.5 + 0.5 * Math.sin(t * p.speed * 60 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.7 + 0.3 * pulse), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${p.op * pulse})`;
        ctx.fill();
      });

      /* center breathing orb */
      const cx = W() / 2, cy = H() / 2;
      const orbR = 48 + Math.sin(t * 1.1) * 8;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, orbR * 2.5);
      grad.addColorStop(0,   `rgba(${r},${g},${b},0.18)`);
      grad.addColorStop(0.4, `rgba(${r},${g},${b},0.07)`);
      grad.addColorStop(1,   `rgba(${r},${g},${b},0)`);
      ctx.beginPath(); ctx.arc(cx, cy, orbR * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = grad; ctx.fill();

      /* inner ring */
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${r},${g},${b},${0.25 + 0.15 * Math.sin(t * 1.1)})`;
      ctx.lineWidth   = 1;
      ctx.stroke();

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [accentRgb]);

  return <canvas ref={canvasRef} className="pf-canvas" aria-hidden="true" />;
}

/* ══════════════════════════════════════════════
   MAIN DISPLAY PAGE
══════════════════════════════════════════════ */
export default function DisplayPage() {
  const [language,     setLanguage]     = useState<LangCode>("hi");
  const [current,      setCurrent]      = useState<ClassroomSentence | null>(null);
  const [history,      setHistory]      = useState<ClassroomSentence[]>([]);
  const [fontSize,     setFontSize]     = useState(64);
  const [started,      setStarted]      = useState(false);
  const [speakEnabled, setSpeakEnabled] = useState(true);
  const [noVoice,      setNoVoice]      = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState("");
  const [connected,    setConnected]    = useState(false);
  const [scramble,     setScramble]     = useState(0);
  const [ready,        setReady]        = useState(false);
  const [showSelector, setShowSelector] = useState(false);

  const queueRef           = useRef<QueueItem[]>([]);
  const processingRef      = useRef(false);
  const currentLanguageRef = useRef<LangCode>("hi");
  const speakEnabledRef    = useRef(true);
  const startedRef         = useRef(false);
  const clearVersionRef    = useRef(0);
  const sentenceIdRef      = useRef(0);

  const [c1] = LANG_COLORS[language] ?? ["#8ab4ff"];
  const selectedLang = DISPLAY_LANGS.find(l => l.code === language);
  const accentMap: Record<string, string> = {
    hi: "138,180,255", bn: "197,138,249", mr: "103,232,249",
    te: "74,222,128", ta: "251,191,36", gu: "249,168,212",
    kn: "134,239,172",
  };
  const accentRgb = accentMap[language] ?? "138,180,255";

  useEffect(() => { currentLanguageRef.current = language; }, [language]);
  useEffect(() => { speakEnabledRef.current = speakEnabled; }, [speakEnabled]);
  useEffect(() => { startedRef.current = started; }, [started]);
  useEffect(() => { const t = setTimeout(() => setReady(true), 60); return () => clearTimeout(t); }, []);

  const processQueue = useCallback(async () => {
    if (processingRef.current) return;
    processingRef.current = true; setLoading(true);
    try {
      while (queueRef.current.length > 0) {
        const item = queueRef.current.shift(); if (!item) continue;
        const ver = clearVersionRef.current; setError("");
        try {
          const res  = await fetch("/api/translate", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({text:item.text,from:"en",to:item.language}) });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Translation failed.");
          if (typeof data.translated !== "string") throw new Error("Invalid response.");
          if (ver !== clearVersionRef.current) continue;
          const result: ClassroomSentence = { id: ++sentenceIdRef.current, english: item.text, translated: data.translated };
          setCurrent(prev => { if (prev) setHistory(h => [prev, ...h].slice(0, 3)); return result; });
          setScramble(s => s + 1);
          try { trackEvent({ type:"classroom", language:item.language, topic:item.text, ts:Date.now() }); } catch {}
          if (speakEnabledRef.current && startedRef.current) setNoVoice(!speak(data.translated, item.language));
        } catch (err) {
          if (ver !== clearVersionRef.current) continue;
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      }
    } finally {
      processingRef.current = false; setLoading(false);
      if (queueRef.current.length > 0) void processQueue();
    }
  }, []);

  useEffect(() => {
    const unsub = subscribe(msg => {
      if (msg.type === "clear") {
        clearVersionRef.current++; queueRef.current = [];
        setCurrent(null); setHistory([]); setError(""); setNoVoice(false); setLoading(false);
        if ("speechSynthesis" in window) window.speechSynthesis.cancel(); return;
      }
      if (msg.type === "sentence" && msg.text.trim()) {
        queueRef.current.push({ text: msg.text.trim(), language: currentLanguageRef.current });
        setConnected(true); void processQueue();
      }
    });
    return () => { unsub(); queueRef.current = []; if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [processQueue]);

  const handleSpeechToggle = () => setSpeakEnabled(p => {
    const n = !p; speakEnabledRef.current = n;
    if (!n && "speechSynthesis" in window) window.speechSynthesis.cancel();
    return n;
  });

  return (
    <main className={`dp ${ready ? "dp-ready" : ""}`}
      style={{ "--accent": accentRgb, "--c1": c1 } as React.CSSProperties}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');
        :root { color-scheme: dark; }

        .dp {
          --bg:#000; --panel:#08080a; --fg:#f1f1ef; --dim:#8b8b92;
          --line:rgba(255,255,255,.08); --a1:#8ab4ff; --a2:#c58af9;
          --ease:cubic-bezier(.76,0,.24,1); --out:cubic-bezier(.16,1,.3,1);
          --accent:138,180,255; --c1:#8ab4ff;
          --nav-h:76px; /* height of your site Navbar - change if needed */
          padding-top:var(--nav-h);
          min-height:100svh; background:var(--bg); color:var(--fg);
          font-family:"Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali",
            "Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada",system-ui,sans-serif;
          font-weight:300; -webkit-font-smoothing:antialiased;
          overflow-x:clip; display:flex; flex-direction:column;
        }
        .dp*,.dp*::before,.dp*::after{box-sizing:border-box;}
        :where(.dp a){color:inherit;text-decoration:none;}
        :where(.dp button){font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;}
        .dp::selection{background:rgba(var(--accent),.35);}
        .dp :focus-visible{outline:2px solid var(--c1);outline-offset:4px;border-radius:4px;}

        /* load-in */
        .dp-in{opacity:0;transform:translateY(12px);transition:opacity .7s var(--out),transform .7s var(--out);}
        .dp-ready .dp-in{opacity:1;transform:none;transition-delay:var(--d,0s);}

        /* ambient glow */
        .dp-glow{
          position:fixed;inset:0;pointer-events:none;z-index:0;
          background:
            radial-gradient(ellipse 55% 45% at 50% -5%,rgba(var(--accent),.14) 0%,transparent 65%),
            radial-gradient(ellipse 35% 25% at 85% 85%,rgba(var(--accent),.07) 0%,transparent 55%);
          transition:background 2s ease;
        }

        /* ── TOP BAR ── */
        .dp-bar{
          position:sticky;top:var(--nav-h);z-index:30;
          display:flex;align-items:center;flex-wrap:wrap;gap:10px;
          padding:14px 20px;
          background:rgba(0,0,0,.75);
          backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
          border-bottom:1px solid var(--line);
        }
        .dp-bar-inner{
          width:min(1180px,calc(100% - 0px));margin:0 auto;
          display:flex;align-items:center;flex-wrap:wrap;gap:10px;
        }
        .dp-back{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--dim);transition:color .3s;}
        .dp-back:hover{color:var(--fg);}
        .dp-sep{width:1px;height:20px;background:var(--line);flex:none;}
        .dp-pill{
          display:inline-flex;align-items:center;gap:7px;
          padding:6px 14px;border-radius:99px;
          border:1px solid var(--line);background:rgba(255,255,255,.04);
          font-size:12px;color:var(--dim);white-space:nowrap;
          transition:border-color .4s,color .4s,background .4s;
        }
        .dp-pill.live{border-color:rgba(74,222,128,.35);background:rgba(74,222,128,.07);color:#4ade80;}
        .dp-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor;}
        .dp-pill.live .dp-pill-dot{animation:dp-blink 1.8s ease infinite;}
        @keyframes dp-blink{50%{opacity:.2;}}

        /* lang badge */
        .dp-lang-badge{
          display:inline-flex;align-items:center;gap:8px;
          padding:6px 16px;border-radius:99px;
          border:1px solid rgba(var(--accent),.35);
          background:rgba(var(--accent),.08);
          font-size:13px;color:var(--c1);cursor:pointer;
          transition:border-color .6s,background .6s,color .6s;
        }
        .dp-lang-badge:hover{background:rgba(var(--accent),.14);}
        .dp-lang-badge-dot{width:5px;height:5px;border-radius:50%;background:currentColor;}

        .dp-ico-btn{
          display:grid;place-items:center;
          width:34px;height:34px;border-radius:50%;
          border:1px solid var(--line);color:var(--dim);
          transition:color .3s,border-color .3s,background .3s;
        }
        .dp-ico-btn:hover{color:var(--fg);border-color:rgba(255,255,255,.22);}
        .dp-ico-btn.on{color:var(--c1);border-color:rgba(var(--accent),.35);background:rgba(var(--accent),.08);}

        /* font size */
        .dp-fs{display:inline-flex;align-items:center;gap:0;border:1px solid var(--line);border-radius:99px;overflow:hidden;}
        .dp-fs-btn{display:grid;place-items:center;width:30px;height:30px;color:var(--dim);transition:color .3s,background .3s;font-size:16px;}
        .dp-fs-btn:hover{color:var(--fg);background:rgba(255,255,255,.06);}
        .dp-fs-val{font-size:11px;color:var(--dim);padding:0 8px;border-left:1px solid var(--line);border-right:1px solid var(--line);line-height:30px;}

        /* start */
        .dp-start-btn{
          position:relative;isolation:isolate;overflow:hidden;
          display:inline-flex;align-items:center;gap:8px;
          height:34px;padding:0 4px 0 14px;border-radius:99px;
          background:var(--fg);font-size:12.5px;font-weight:500;white-space:nowrap;
          transition:transform .5s var(--out);
        }
        .dp-start-btn>span:first-child{color:#000!important;-webkit-text-fill-color:#000!important;}
        .dp-start-btn::before{content:"";position:absolute;inset:0;z-index:-1;
          background:linear-gradient(100deg,rgba(var(--accent),1),var(--a2));
          transform:translateY(101%);border-radius:50% 50% 0 0/100% 100% 0 0;
          transition:transform .5s var(--out),border-radius .5s var(--out);}
        .dp-start-btn:hover::before{transform:none;border-radius:0;}
        .dp-start-arr{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#000;color:var(--fg);overflow:hidden;position:relative;}
        .dp-start-arr svg{width:10px;height:10px;transition:transform .5s var(--out);}
        .dp-start-arr svg+svg{position:absolute;transform:translate(-220%,220%);}
        .dp-start-btn:hover .dp-start-arr svg:first-child{transform:translate(220%,-220%);}
        .dp-start-btn:hover .dp-start-arr svg+svg{transform:none;}

        /* loading */
        .dp-loading{display:inline-flex;align-items:center;gap:3px;font-size:11px;color:var(--dim);}
        .dp-loading i{width:4px;height:4px;border-radius:50%;background:var(--c1);
          animation:dp-dot .9s ease-in-out infinite alternate;animation-delay:calc(var(--i)*.18s);}
        @keyframes dp-dot{from{opacity:.2;transform:scaleY(.5);}to{opacity:1;transform:scaleY(1.4);}}

        /* ── BASKETBALL SELECTOR OVERLAY ── */
        .dp-selector-overlay{
          position:fixed;inset:0;z-index:50;
          background:rgba(0,0,0,.88);
          backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
          display:flex;flex-direction:column;align-items:center;justify-content:center;
          gap:0;
          animation:dp-fadein .3s var(--out);
        }
        @keyframes dp-fadein{from{opacity:0;}}
        .dp-selector-close{
          position:absolute;top:24px;right:24px;
          display:grid;place-items:center;
          width:40px;height:40px;border-radius:50%;
          border:1px solid var(--line);color:var(--dim);
          font-size:18px;line-height:1;
          transition:color .3s,border-color .3s;
        }
        .dp-selector-close:hover{color:var(--fg);border-color:rgba(255,255,255,.25);}
        .dp-selector-title{
          font-size:clamp(1rem,2vw,1.4rem);font-weight:300;
          letter-spacing:-.02em;color:var(--dim);
          margin-bottom:12px;text-align:center;padding:0 16px;
        }

        /* basketball canvas */
        .bsk-wrap{
          display:flex;flex-direction:column;align-items:center;gap:0;
          width:min(900px,96vw);
        }
        .bsk-label{
          display:flex;align-items:baseline;gap:10px;
          margin-bottom:8px;
          transition:color .6s;
        }
        .bsk-label-native{font-size:clamp(1.6rem,3vw,2.4rem);font-weight:300;letter-spacing:-.03em;}
        .bsk-label-name  {font-size:clamp(.9rem,1.5vw,1.1rem);color:var(--dim);}
        .bsk-canvas{
          width:100%;height:clamp(300px,45vh,440px);
          cursor:grab;touch-action:none;border-radius:20px;
          background:rgba(255,255,255,.025);
          border:1px solid var(--line);
        }
        .bsk-canvas:active{cursor:grabbing;}

        /* ── MAIN STAGE ── */
        .dp-stage{
          position:relative;z-index:1;flex:1;
          display:flex;flex-direction:column;align-items:center;justify-content:center;
          text-align:center;
          /* top padding = Navbar + bar */
          padding:clamp(36px,7vh,64px) 24px clamp(48px,8vh,80px);
          min-height:calc(100svh - var(--nav-h));
        }

        /* history */
        .dp-history{width:100%;max-width:860px;margin-bottom:24px;}
        .dp-hist{font-weight:300;line-height:1.4;color:var(--dim);}
        .dp-hist:nth-child(1){opacity:.35;}
        .dp-hist:nth-child(2){opacity:.2;}
        .dp-hist:nth-child(3){opacity:.1;}

        /* translation card */
        .dp-card{
          position:relative;width:100%;max-width:960px;
          padding:clamp(28px,4vw,52px) clamp(20px,4vw,60px);
          border:1px solid rgba(var(--accent),.2);
          border-radius:28px;
          background:rgba(8,8,10,.55);
          backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);
          overflow:hidden;transition:border-color 1.2s;
        }
        .dp-card::before{
          content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
          background:radial-gradient(ellipse 65% 55% at 50% 0%,rgba(var(--accent),.13),transparent 65%);
          transition:background 1.8s;
        }
        /* scan line */
        .dp-card::after{
          content:"";position:absolute;inset:0 0 auto 0;height:1px;
          background:linear-gradient(90deg,transparent,rgba(var(--accent),.7),transparent);
          animation:dp-scan 3.2s linear infinite;transition:background 1.8s;
        }
        @keyframes dp-scan{from{transform:translateX(-110%);}to{transform:translateX(110%);}}

        .dp-live-tag{
          display:inline-flex;align-items:center;gap:7px;
          font-size:11px;letter-spacing:.1em;text-transform:uppercase;
          color:var(--c1);margin-bottom:18px;transition:color 1.2s;
        }
        .dp-live-dot{width:6px;height:6px;border-radius:50%;background:currentColor;animation:dp-blink 1.6s ease infinite;}
        .dp-translation{
          font-weight:300;line-height:1.22;letter-spacing:-.02em;
          word-break:break-word;animation:dp-appear .55s var(--out);
        }
        @keyframes dp-appear{from{opacity:0;transform:translateY(10px) scale(.98);}}
        .dp-eng-wrap{margin-top:clamp(16px,2.5vw,28px);padding-top:clamp(14px,2vw,22px);border-top:1px solid var(--line);}
        .dp-eng-label{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--dim);margin-bottom:8px;}
        .dp-eng-text{font-size:clamp(.9rem,1.4vw,1.15rem);line-height:1.55;color:var(--dim);animation:dp-appear .4s var(--out);}

        /* ── WAITING STATE (particle field) ── */
        .dp-waiting{
          position:relative;width:100%;max-width:700px;
          display:flex;flex-direction:column;align-items:center;gap:24px;
          padding:clamp(24px,4vw,48px);
          border:1px solid var(--line);border-radius:28px;
          background:rgba(8,8,10,.5);overflow:hidden;
        }
        .pf-canvas{
          position:absolute;inset:0;width:100%;height:100%;
          border-radius:inherit;pointer-events:none;
        }
        .dp-wait-content{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:16px;}
        .dp-wait-title{font-size:clamp(1.5rem,3vw,2.2rem);font-weight:300;letter-spacing:-.03em;line-height:1.1;}
        .dp-wait-sub{max-width:34ch;font-size:14px;line-height:1.65;color:var(--dim);}
        .dp-wait-hint{
          display:inline-flex;align-items:center;gap:8px;
          padding:8px 18px;border-radius:99px;
          border:1px solid rgba(var(--accent),.25);
          background:rgba(var(--accent),.07);
          font-size:12px;color:var(--c1);cursor:pointer;
          transition:background .3s,border-color .3s;
        }
        .dp-wait-hint:hover{background:rgba(var(--accent),.14);}

        /* notices */
        .dp-notice{
          margin-top:16px;max-width:600px;width:100%;
          padding:14px 18px;border-radius:14px;
          display:flex;align-items:flex-start;gap:10px;
          font-size:13px;line-height:1.6;animation:dp-appear .4s var(--out);
        }
        .dp-notice-err{border:1px solid rgba(255,107,107,.25);background:rgba(255,107,107,.07);color:#ff9e9e;}
        .dp-notice-warn{border:1px solid rgba(250,204,21,.22);background:rgba(250,204,21,.06);color:#fde68a;}
        .dp-notice-icon{flex:none;width:17px;height:17px;border-radius:50%;display:grid;place-items:center;font-size:9px;font-weight:700;border:1px solid currentColor;margin-top:1px;}

        /* footer */
        .dp-foot{position:relative;z-index:1;border-top:1px solid var(--line);padding:12px 0;}
        .dp-foot-inner{width:min(1180px,calc(100% - 40px));margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--dim);}

        @media(max-width:640px){.dp{--nav-h:64px;}.dp-stage{padding-top:36px;padding-inline:14px;}.dp-bar-inner{gap:6px;}}
        @media(prefers-reduced-motion:reduce){.dp *,.dp *::before,.dp *::after{animation-duration:.01ms!important;transition-duration:.01ms!important;}}
      `}</style>

      {/* ambient */}
      <div className="dp-glow" />

      {/* ── BASKETBALL SELECTOR OVERLAY ── */}
      {showSelector && (
        <div className="dp-selector-overlay">
          <button className="dp-selector-close" onClick={() => setShowSelector(false)} aria-label="Close">×</button>
          <p className="dp-selector-title">Flick a ball into the hoop — or just tap one</p>
          <BasketballSelector
            value={language}
            onChange={code => { setLanguage(code); setShowSelector(false); }}
          />
        </div>
      )}

      {/* ── TOP BAR ── */}
      <div className="dp-bar">
        <div className="dp-bar-inner">
          <Link href="/classroom" className="dp-back">
            <BackIcon /> Classroom
          </Link>
          <div className="dp-sep" />

          <div className={`dp-pill ${connected ? "live" : ""}`}>
            <span className="dp-pill-dot" />
            {connected ? "Receiving" : "Waiting for teacher"}
          </div>

          {/* language badge — click to open selector */}
          <button className="dp-lang-badge" onClick={() => setShowSelector(true)}
            aria-label="Change language">
            <span className="dp-lang-badge-dot" />
            {selectedLang?.native} · {selectedLang?.name}
          </button>

          {/* speech */}
          <button className={`dp-ico-btn ${speakEnabled ? "on" : ""}`}
            onClick={handleSpeechToggle}
            aria-label={speakEnabled ? "Disable speech" : "Enable speech"}>
            {speakEnabled ? <SpeakOnIcon /> : <SpeakOffIcon />}
          </button>

          {/* font size */}
          <div className="dp-fs">
            <button className="dp-fs-btn" onClick={() => setFontSize(s => Math.max(28, s - 8))} aria-label="Smaller text">−</button>
            <span className="dp-fs-val">{fontSize}px</span>
            <button className="dp-fs-btn" onClick={() => setFontSize(s => Math.min(120, s + 8))} aria-label="Larger text">+</button>
          </div>

          {loading && (
            <div className="dp-loading">
              {[0,1,2].map(i => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
              <span style={{ marginLeft: 4 }}>Translating</span>
            </div>
          )}

          {!started ? (
            <button className="dp-start-btn" onClick={() => { if ("speechSynthesis" in window) window.speechSynthesis.resume(); setStarted(true); }}
              style={{ marginLeft: "auto" }}>
              <span>Enable Audio</span>
              <span className="dp-start-arr" aria-hidden="true">
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 11 3M4.5 3H11v6.5" /></svg>
                <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11 11 3M4.5 3H11v6.5" /></svg>
              </span>
            </button>
          ) : (
            <span style={{ marginLeft:"auto", fontSize:"12px", color:"var(--dim)" }}>Audio ✓</span>
          )}
        </div>
      </div>

      {/* ── STAGE ── */}
      <section className="dp-stage">

        {current ? (
          <>
            {/* history */}
            {history.length > 0 && (
              <div className="dp-history dp-in" style={{ "--d": ".05s" } as React.CSSProperties}>
                {history.slice(0, 3).map(h => (
                  <p key={h.id} className="dp-hist"
                    style={{ fontSize: `clamp(13px, ${Math.max(fontSize * 0.28, 13) / 16}rem, ${Math.max(fontSize * 0.3, 16)}px)`, marginBottom: 6 }}>
                    {h.translated}
                  </p>
                ))}
              </div>
            )}

            {/* current card */}
            <div className="dp-card dp-in" style={{ "--d": ".1s" } as React.CSSProperties}>
              <div className="dp-live-tag">
                <span className="dp-live-dot" />
                Live Translation · {selectedLang?.native}
              </div>
              <h2 className="dp-translation"
                style={{ fontSize: `clamp(26px, ${fontSize / 10}vw, ${fontSize}px)` }}>
                <ScrambleText text={current.translated} trigger={scramble} />
              </h2>
              <div className="dp-eng-wrap">
                <p className="dp-eng-label">Original English</p>
                <p className="dp-eng-text">{current.english}</p>
              </div>
            </div>
          </>
        ) : (
          /* ── WAITING: particle field ── */
          <div className="dp-waiting dp-in" style={{ "--d": ".1s" } as React.CSSProperties}>
            <ParticleField accentRgb={accentRgb} />
            <div className="dp-wait-content">
              <h2 className="dp-wait-title">Waiting for<br />the teacher…</h2>
              <p className="dp-wait-sub">
                Translations will appear here in {selectedLang?.name ?? "your language"} the moment speaking begins.
              </p>
              <button className="dp-wait-hint" onClick={() => setShowSelector(true)}>
                🏀 Change language
              </button>
            </div>
          </div>
        )}

        {error && (
          <div className="dp-notice dp-notice-err dp-in">
            <span className="dp-notice-icon">!</span>
            <div><strong style={{ display:"block", marginBottom:3, fontWeight:500 }}>Translation Error</strong>{error}</div>
          </div>
        )}
        {noVoice && speakEnabled && (
          <div className="dp-notice dp-notice-warn dp-in">
            <span className="dp-notice-icon">i</span>
            <div><strong style={{ display:"block", marginBottom:3, fontWeight:500 }}>No voice for this language</strong>Text is translating correctly — your device has no speech voice for {selectedLang?.name}.</div>
          </div>
        )}
      </section>

      <footer className="dp-foot">
        <div className="dp-foot-inner">
          <span>Vernacular Education · Real-Time Classroom</span>
          <span>{selectedLang?.name} · Live Display</span>
        </div>
      </footer>
    </main>
  );
}
