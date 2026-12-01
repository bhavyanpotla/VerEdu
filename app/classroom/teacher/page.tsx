// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import {
//   startRecognition,
// } from "@/lib/speech";
// import { sendMessage } from "@/lib/classroomChannel";

// interface Sentence {
//   id: number;
//   text: string;
// }

// export default function TeacherPage() {
//   const [listening, setListening] = useState(false);
//   const [interim, setInterim] = useState("");
//   const [sentences, setSentences] = useState<Sentence[]>([]);
//   const [error, setError] = useState("");

//   const stopRecognitionRef = useRef<(() => void) | null>(null);
//   const sentenceIdRef = useRef(0);

//   const supported =
//     typeof window !== "undefined" &&
//     "webkitSpeechRecognition" in window;

//   useEffect(() => {
//     return () => {
//       stopRecognitionRef.current?.();
//     };
//   }, []);

//   const handleStart = () => {
//     if (!supported) {
//       setError(
//         "Your browser does not support speech recognition. Please use Google Chrome."
//       );
//       return;
//     }

//     setError("");
//     setInterim("");
//     setListening(true);

//     stopRecognitionRef.current = startRecognition({
//       lang: "en-IN",

//       onFinal: (text) => {
//         const cleanText = text.trim();

//         if (!cleanText) return;

//         const sentence: Sentence = {
//           id: ++sentenceIdRef.current,
//           text: cleanText,
//         };

//         setSentences((previous) => [
//           ...previous,
//           sentence,
//         ]);

//         sendMessage({
//           type: "sentence",
//           text: cleanText,
//           ts: Date.now(),
//         });
//       },

//       onInterim: (text) => {
//         setInterim(text);
//       },

//       onError: (message) => {
//         setError(message);

//         if (
//           message === "not-allowed" ||
//           message === "service-not-allowed"
//         ) {
//           stopRecognitionRef.current?.();
//           stopRecognitionRef.current = null;
//           setListening(false);
//         }
//       },
//     });
//   };

//   const handleStop = () => {
//     stopRecognitionRef.current?.();
//     stopRecognitionRef.current = null;

//     setListening(false);
//     setInterim("");
//   };

//   const handleClear = () => {
//     setSentences([]);
//     setInterim("");
//     setError("");

//     sendMessage({
//       type: "clear",
//     });
//   };

//   return (
//     <main className="min-h-screen bg-slate-950 text-white px-5 py-10">

//       <div className="max-w-5xl mx-auto">

//         <div className="flex flex-wrap items-center justify-between gap-4 mb-10">

//           <div>
//             <Link
//               href="/classroom"
//               className="text-sm text-slate-400 hover:text-white transition"
//             >
//               ← Back to Classroom
//             </Link>

//             <h1 className="text-3xl md:text-4xl font-bold mt-4">
//               Teacher Console
//             </h1>

//             <p className="text-slate-400 mt-2">
//               Speak in English. Your sentences will be shared live.
//             </p>
//           </div>

//           <div className={`rounded-full px-4 py-2 text-sm border ${
//             listening
//               ? "border-green-500/30 bg-green-500/10 text-green-400"
//               : "border-slate-700 bg-slate-900 text-slate-400"
//           }`}>
//             <span className="inline-block w-2 h-2 rounded-full bg-current mr-2" />
//             {listening ? "Microphone Active" : "Microphone Inactive"}
//           </div>

//         </div>

//         {!supported && (
//           <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-5 text-yellow-300 mb-6">
//             <h3 className="font-semibold mb-2">
//               Browser Not Supported
//             </h3>

//             <p className="text-sm leading-relaxed">
//               Speech recognition requires a browser that supports
//               Web Speech API. Please open this page using Google Chrome
//               and allow microphone access.
//             </p>
//           </div>
//         )}

//         <section className="rounded-2xl border border-slate-800 bg-slate-900 p-7 mb-7">

//           <h2 className="text-lg font-semibold mb-2">
//             Microphone Control
//           </h2>

//           <p className="text-sm text-slate-400 mb-7">
//             Start speaking to generate English transcripts automatically.
//           </p>

//           <div className="flex flex-wrap gap-4">

//             {!listening ? (
//               <button
//                 onClick={handleStart}
//                 disabled={!supported}
//                 className="rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed px-7 py-3 font-semibold transition"
//               >
//                 🎙 Start Microphone
//               </button>
//             ) : (
//               <button
//                 onClick={handleStop}
//                 className="rounded-xl bg-red-600 hover:bg-red-500 px-7 py-3 font-semibold transition"
//               >
//                 ■ Stop Microphone
//               </button>
//             )}

//             <button
//               onClick={handleClear}
//               className="rounded-xl border border-slate-700 hover:bg-slate-800 px-7 py-3 font-semibold transition"
//             >
//               Clear Sentences
//             </button>

//           </div>

//           {error && (
//             <div className="mt-5 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
//               {error}
//             </div>
//           )}

//         </section>

//         <section className="rounded-2xl border border-slate-800 bg-slate-900 p-7 mb-7">

//           <div className="flex items-center justify-between mb-5">
//             <h2 className="text-lg font-semibold">
//               Live Transcription
//             </h2>

//             <span className="text-xs text-slate-500">
//               Interim Results
//             </span>
//           </div>

//           <div className="min-h-28 rounded-xl bg-slate-950 border border-slate-800 p-6 flex items-center">

//             {interim ? (
//               <p className="text-lg text-blue-300 leading-relaxed">
//                 {interim}
//               </p>
//             ) : (
//               <p className="text-slate-600 italic">
//                 {listening
//                   ? "Listening... Start speaking."
//                   : "Start the microphone to see live transcription."}
//               </p>
//             )}

//           </div>

//         </section>

//         <section className="rounded-2xl border border-slate-800 bg-slate-900 p-7">

//           <div className="flex items-center justify-between mb-6">

//             <div>
//               <h2 className="text-lg font-semibold">
//                 Recognized Sentences
//               </h2>

//               <p className="text-sm text-slate-500 mt-1">
//                 Finalized English sentences sent to the display.
//               </p>
//             </div>

//             <span className="rounded-full bg-blue-500/10 text-blue-400 px-3 py-1 text-sm">
//               {sentences.length} Sentences
//             </span>

//           </div>

//           <div className="space-y-3">

//             {sentences.length === 0 ? (
//               <div className="text-center py-12 text-slate-500">
//                 <p className="text-3xl mb-3">🎤</p>
//                 <p>No sentences recognized yet.</p>
//                 <p className="text-sm mt-2">
//                   Your finalized speech will appear here.
//                 </p>
//               </div>
//             ) : (
//               sentences.map((sentence, index) => (
//                 <div
//                   key={sentence.id}
//                   className="flex gap-4 rounded-xl bg-slate-950 border border-slate-800 p-5"
//                 >
//                   <span className="text-blue-400 font-semibold text-sm">
//                     {index + 1}.
//                   </span>

//                   <p className="text-slate-200 leading-relaxed">
//                     {sentence.text}
//                   </p>
//                 </div>
//               ))
//             )}

//           </div>

//         </section>

//         <div className="text-center mt-8">
//           <Link
//             href="/classroom/display"
//             target="_blank"
//             className="text-blue-400 hover:text-blue-300 text-sm"
//           >
//             Open Display Screen in New Tab →
//           </Link>
//         </div>

//       </div>

//     </main>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { startRecognition } from "@/lib/speech";
import { sendMessage } from "@/lib/classroomChannel";

interface Sentence {
  id: number;
  text: string;
}

/* ── icons ── */
const Glyph = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11 11 3M4.5 3H11v6.5" />
  </svg>
);
const Arrow = () => (
  <span className="tp-arr" aria-hidden="true"><Glyph /><Glyph /></span>
);

const MicIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="6" height="11" rx="3"/>
    <path d="M5 10a7 7 0 0 0 14 0M12 19v3M9 22h6"/>
  </svg>
);
const StopIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <rect x="6" y="6" width="12" height="12" rx="2"/>
  </svg>
);
const TrashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
  </svg>
);
const BackIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3 4 7l5 4"/>
  </svg>
);
const WaveIcon = () => (
  <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M2 12h4M8 6v12M14 9v6M20 4v16M26 7v10M32 10v4M38 5v14M44 9v6"/>
  </svg>
);

/* animated sound-wave bars shown while listening */
function SoundWave({ active }: { active: boolean }) {
  return (
    <div className="tp-wave" aria-hidden="true">
      {Array.from({ length: 9 }, (_, k) => (
        <span key={k} className={active ? "tp-bar tp-bar-active" : "tp-bar"} style={{ "--i": k } as React.CSSProperties} />
      ))}
    </div>
  );
}

/* animated mic pulse rings */
function MicPulse({ active }: { active: boolean }) {
  return (
    <div className={`tp-mic-wrap ${active ? "tp-mic-live" : ""}`}>
      {active && <>
        <span className="tp-pulse tp-pulse1" />
        <span className="tp-pulse tp-pulse2" />
        <span className="tp-pulse tp-pulse3" />
      </>}
      <div className="tp-mic-btn-inner">
        {active ? <StopIcon /> : <MicIcon />}
      </div>
    </div>
  );
}

export default function TeacherPage() {
  const [listening, setListening]   = useState(false);
  const [interim,   setInterim]     = useState("");
  const [sentences, setSentences]   = useState<Sentence[]>([]);
  const [error,     setError]       = useState("");
  const [ready,     setReady]       = useState(false);
  const [cleared,   setCleared]     = useState(false);

  const stopRef      = useRef<(() => void) | null>(null);
  const idRef        = useRef(0);
  const listRef      = useRef<HTMLDivElement>(null);

  const supported =
    typeof window !== "undefined" &&
    "webkitSpeechRecognition" in window;

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => { clearTimeout(t); stopRef.current?.(); };
  }, []);

  /* auto-scroll sentence list */
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [sentences]);

  const handleStart = () => {
    if (!supported) {
      setError("Your browser does not support speech recognition. Please use Google Chrome.");
      return;
    }
    setError(""); setInterim(""); setListening(true);
    stopRef.current = startRecognition({
      lang: "en-IN",
      onFinal: (text) => {
        const clean = text.trim();
        if (!clean) return;
        const s: Sentence = { id: ++idRef.current, text: clean };
        setSentences(p => [...p, s]);
        sendMessage({ type: "sentence", text: clean, ts: Date.now() });
      },
      onInterim: (text) => setInterim(text),
      onError: (msg) => {
        setError(msg);
        if (msg === "not-allowed" || msg === "service-not-allowed") {
          stopRef.current?.(); stopRef.current = null; setListening(false);
        }
      },
    });
  };

  const handleStop = () => {
    stopRef.current?.(); stopRef.current = null;
    setListening(false); setInterim("");
  };

  const handleClear = () => {
    setSentences([]); setInterim(""); setError("");
    setCleared(true);
    setTimeout(() => setCleared(false), 1800);
    sendMessage({ type: "clear" });
  };

  return (
    <main className={`tp ${ready ? "tp-ready" : ""}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&display=swap');
        :root { color-scheme: dark; }

        .tp {
          --bg:    #000;
          --panel: #08080a;
          --fg:    #f1f1ef;
          --dim:   #8b8b92;
          --line:  rgba(255,255,255,.09);
          --a1:    #8ab4ff;
          --a2:    #c58af9;
          --red:   #ff6b6b;
          --green: #4ade80;
          --ease:  cubic-bezier(.76,0,.24,1);
          --out:   cubic-bezier(.16,1,.3,1);

          min-height: 100svh;
          background: var(--bg);
          color: var(--fg);
          font-family: "Figtree", system-ui, sans-serif;
          font-weight: 300;
          -webkit-font-smoothing: antialiased;
          overflow-x: clip;
        }
        .tp *, .tp *::before, .tp *::after { box-sizing: border-box; }
        :where(.tp a)      { color: inherit; text-decoration: none; }
        :where(.tp button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
        .tp ::selection    { background: rgba(138,180,255,.35); }
        .tp :focus-visible { outline: 2px solid var(--a1); outline-offset: 4px; border-radius: 4px; }
        .tp-wrap { width: min(1100px, calc(100% - 56px)); margin: 0 auto; }

        /* ── load-in ── */
        .tp-in {
          opacity: 0; transform: translateY(16px);
          transition: opacity .8s var(--out), transform .8s var(--out);
        }
        .tp-ready .tp-in { opacity: 1; transform: none; transition-delay: var(--d, 0s); }

        /* ── pointer light ── */
        [data-spot] { position: relative; }
        [data-spot]::after {
          content: ""; position: absolute; inset: 0; border-radius: inherit;
          pointer-events: none; opacity: 0; transition: opacity .4s;
          background: radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.05), transparent 65%);
        }
        [data-spot]:hover::after { opacity: 1; }

        /* ════════════════════════════
           TOP BAR
        ════════════════════════════ */
        .tp-topbar {
          position: sticky; top: 0; z-index: 20;
          padding: 18px 0;
          background: rgba(0,0,0,.7);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid var(--line);
        }
        .tp-topbar-inner {
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
        }
        .tp-back {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 13px; color: var(--dim);
          transition: color .3s;
        }
        .tp-back:hover { color: var(--fg); }
        .tp-back svg { width: 14px; height: 14px; }

        /* status pill */
        .tp-status {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 7px 16px; border-radius: 99px;
          font-size: 12.5px; font-weight: 400;
          border: 1px solid var(--line);
          background: var(--panel);
          transition: border-color .4s, background .4s, color .4s;
        }
        .tp-status.live {
          border-color: rgba(74,222,128,.35);
          background: rgba(74,222,128,.07);
          color: var(--green);
        }
        .tp-status-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: currentColor;
        }
        .tp-status.live .tp-status-dot {
          animation: tp-blink 1.8s ease-in-out infinite;
        }
        @keyframes tp-blink { 50% { opacity: .2; } }

        /* open display link */
        .tp-open-link {
          display: none;
          align-items: center; gap: 8px;
          font-size: 13px; color: var(--dim);
          transition: color .3s;
        }
        .tp-open-link:hover { color: var(--fg); }
        .tp-open-link svg { width: 12px; height: 12px; }
        @media (min-width: 640px) { .tp-open-link { display: inline-flex; } }

        /* ════════════════════════════
           PAGE HEADER
        ════════════════════════════ */
        .tp-header {
          padding: clamp(48px,8vh,80px) 0 clamp(32px,5vh,56px);
          border-bottom: 1px solid var(--line);
        }
        .tp-title {
          margin: 0;
          font-size: clamp(2.2rem, 5vw, 4rem);
          font-weight: 300; line-height: 1.08; letter-spacing: -.04em;
          background: linear-gradient(180deg, #fff 20%, #8a8a94 100%);
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .tp-title em {
          font-style: normal;
          background: linear-gradient(100deg, var(--a1), var(--a2));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .tp-subtitle {
          margin: 14px 0 0;
          font-size: 15px; line-height: 1.65; color: var(--dim);
          max-width: 44ch;
        }

        /* ════════════════════════════
           MAIN GRID
        ════════════════════════════ */
        .tp-body {
          padding: clamp(32px,5vh,56px) 0 clamp(60px,10vh,100px);
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 24px;
          align-items: start;
        }

        /* ════════════════════════════
           LEFT COLUMN
        ════════════════════════════ */
        .tp-left { display: flex; flex-direction: column; gap: 20px; }

        /* MIC CARD */
        .tp-mic-card {
          display: flex; flex-direction: column; align-items: center;
          gap: 32px;
          padding: clamp(32px,4vw,48px) 28px;
          border: 1px solid var(--line);
          border-radius: 28px; background: var(--panel);
          text-align: center;
          transition: border-color .4s;
        }
        .tp-mic-card.tp-live-card {
          border-color: rgba(74,222,128,.2);
        }

        /* mic orb */
        .tp-mic-wrap {
          position: relative;
          display: grid; place-items: center;
          width: 120px; height: 120px;
        }
        .tp-pulse {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(74,222,128,.35);
          animation: tp-ring 2.4s var(--out) infinite;
        }
        .tp-pulse1 { inset: 0; animation-delay: 0s; }
        .tp-pulse2 { inset: -14px; animation-delay: .5s; }
        .tp-pulse3 { inset: -28px; animation-delay: 1s; }
        @keyframes tp-ring {
          0%   { opacity: .8; transform: scale(.9); }
          100% { opacity: 0;  transform: scale(1.35); }
        }
        .tp-mic-btn-inner {
          position: relative; z-index: 2;
          display: grid; place-items: center;
          width: 80px; height: 80px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: var(--panel);
          transition: background .4s, border-color .4s;
        }
        .tp-mic-live .tp-mic-btn-inner {
          background: rgba(74,222,128,.1);
          border-color: rgba(74,222,128,.35);
        }
        .tp-mic-btn-inner svg { width: 28px; height: 28px; }

        /* wave bars */
        .tp-wave {
          display: flex; align-items: center; gap: 3px; height: 32px;
        }
        .tp-bar {
          width: 3px; border-radius: 3px;
          background: var(--line);
          height: 8px;
          transition: height .3s, background .3s;
        }
        .tp-bar-active {
          background: linear-gradient(to top, var(--a1), var(--a2));
          animation: tp-bounce 1s ease-in-out infinite alternate;
          animation-delay: calc(var(--i) * 0.08s);
        }
        @keyframes tp-bounce {
          from { height: 6px; }
          to   { height: 28px; }
        }

        .tp-mic-label {
          font-size: 14px; color: var(--dim);
        }
        .tp-mic-label strong { color: var(--fg); font-weight: 400; }

        /* mic action buttons */
        .tp-mic-actions { display: flex; gap: 12px; width: 100%; }

        .tp-btn-start {
          flex: 1;
          position: relative; isolation: isolate; overflow: hidden;
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          height: 48px; border-radius: 99px;
          background: var(--fg); color: #000 !important;
          font-size: 14px; font-weight: 500;
          transition: transform .5s var(--out);
        }
        .tp-btn-start > * { color: #000 !important; -webkit-text-fill-color: #000 !important; background: none !important; }
        .tp-btn-start::before {
          content: ""; position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(100deg, var(--green), #22c55e);
          transform: translateY(101%);
          border-radius: 50% 50% 0 0 / 100% 100% 0 0;
          transition: transform .5s var(--out), border-radius .5s var(--out);
        }
        .tp-btn-start:hover::before { transform: none; border-radius: 0; }
        .tp-btn-start:disabled { opacity: .35; cursor: not-allowed; }
        .tp-btn-start svg { width: 18px; height: 18px; }

        .tp-btn-stop {
          flex: 1;
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          height: 48px; border-radius: 99px;
          background: rgba(255,107,107,.12);
          border: 1px solid rgba(255,107,107,.3);
          color: var(--red) !important;
          font-size: 14px; font-weight: 500;
          transition: background .3s, border-color .3s;
        }
        .tp-btn-stop:hover { background: rgba(255,107,107,.2); border-color: rgba(255,107,107,.5); }
        .tp-btn-stop svg { width: 14px; height: 14px; }

        .tp-btn-clear {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          height: 48px; padding: 0 20px; border-radius: 99px;
          border: 1px solid var(--line);
          font-size: 13px; color: var(--dim);
          transition: color .3s, border-color .3s, background .3s;
        }
        .tp-btn-clear:hover { color: var(--fg); border-color: rgba(255,255,255,.22); background: rgba(255,255,255,.04); }
        .tp-btn-clear svg { width: 14px; height: 14px; }

        /* error box */
        .tp-error {
          display: flex; gap: 12px; align-items: flex-start;
          padding: 16px 18px; border-radius: 16px;
          border: 1px solid rgba(255,107,107,.25);
          background: rgba(255,107,107,.07);
          font-size: 13.5px; color: #ff9e9e; line-height: 1.6;
        }
        .tp-error-icon {
          flex: none; margin-top: 1px;
          width: 18px; height: 18px; border-radius: 50%;
          border: 1px solid rgba(255,107,107,.4);
          display: grid; place-items: center;
          font-size: 10px; font-weight: 700; color: var(--red);
        }

        /* browser warning */
        .tp-warn {
          padding: 18px 20px; border-radius: 16px;
          border: 1px solid rgba(250,204,21,.22);
          background: rgba(250,204,21,.06);
          font-size: 13.5px; color: #fde68a; line-height: 1.6;
        }
        .tp-warn strong { display: block; margin-bottom: 6px; font-weight: 500; color: #fde68a; }

        /* stats strip */
        .tp-stats {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 1px; background: var(--line);
          border: 1px solid var(--line); border-radius: 20px; overflow: hidden;
        }
        .tp-stat {
          background: var(--panel); padding: 20px 22px;
          display: flex; flex-direction: column; gap: 4px;
        }
        .tp-stat-n {
          font-size: clamp(1.6rem, 2.5vw, 2.2rem); font-weight: 300; letter-spacing: -.04em;
          background: linear-gradient(135deg, var(--a1), var(--a2));
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; line-height: 1;
        }
        .tp-stat-l { font-size: 12px; color: var(--dim); }

        /* ════════════════════════════
           RIGHT COLUMN
        ════════════════════════════ */
        .tp-right { display: flex; flex-direction: column; gap: 20px; }

        /* INTERIM PANEL */
        .tp-interim-panel {
          padding: clamp(24px,3vw,36px);
          border: 1px solid var(--line); border-radius: 24px;
          background: var(--panel); overflow: hidden;
        }
        .tp-panel-head {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 20px;
        }
        .tp-panel-title { font-size: 14px; font-weight: 400; }
        .tp-panel-tag {
          font-size: 11.5px; letter-spacing: .05em; color: var(--dim);
          padding: 4px 10px; border-radius: 99px; border: 1px solid var(--line);
        }
        .tp-panel-tag.tp-tag-live {
          color: var(--a1); border-color: rgba(138,180,255,.3);
          background: rgba(138,180,255,.07);
        }
        .tp-interim-box {
          min-height: 100px; border-radius: 16px;
          border: 1px solid var(--line); background: rgba(0,0,0,.4);
          padding: 20px 22px;
          display: flex; align-items: center;
        }
        .tp-interim-text {
          font-size: clamp(1.1rem, 1.8vw, 1.4rem);
          line-height: 1.5; color: var(--a1);
          font-weight: 300; letter-spacing: -.01em;
        }
        .tp-interim-placeholder {
          font-size: 14px; color: var(--dim); font-style: italic;
        }

        /* typing cursor */
        .tp-cursor {
          display: inline-block;
          width: 2px; height: 1.1em;
          margin-left: 3px; vertical-align: middle;
          background: var(--a1);
          animation: tp-cursor .9s step-end infinite;
        }
        @keyframes tp-cursor { 50% { opacity: 0; } }

        /* SENTENCES LIST */
        .tp-sentences-panel {
          flex: 1;
          display: flex; flex-direction: column;
          padding: clamp(24px,3vw,36px);
          border: 1px solid var(--line); border-radius: 24px;
          background: var(--panel); overflow: hidden;
          min-height: 320px;
        }
        .tp-sentences-head {
          display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
          margin-bottom: 20px;
        }
        .tp-sentences-count {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 5px 12px; border-radius: 99px;
          border: 1px solid rgba(138,180,255,.25);
          background: rgba(138,180,255,.07);
          font-size: 12px; color: var(--a1);
        }

        .tp-list {
          flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;
          max-height: 420px;
          scrollbar-width: thin; scrollbar-color: var(--line) transparent;
        }
        .tp-list::-webkit-scrollbar { width: 4px; }
        .tp-list::-webkit-scrollbar-thumb { background: var(--line); border-radius: 4px; }

        .tp-empty {
          flex: 1; display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 12px; color: var(--dim); text-align: center;
          padding: 40px 0;
        }
        .tp-empty-icon {
          display: grid; place-items: center;
          width: 56px; height: 56px; border-radius: 50%;
          border: 1px solid var(--line);
          color: var(--dim);
        }
        .tp-empty-icon svg { width: 22px; height: 22px; }
        .tp-empty p { margin: 0; font-size: 14px; }
        .tp-empty span { font-size: 13px; color: rgba(139,139,146,.6); }

        /* sentence row */
        .tp-row {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px 18px;
          border: 1px solid var(--line); border-radius: 16px;
          background: rgba(0,0,0,.35);
          animation: tp-slide .4s var(--out);
          transition: border-color .3s;
        }
        .tp-row:hover { border-color: rgba(255,255,255,.18); }
        @keyframes tp-slide {
          from { opacity: 0; transform: translateY(10px); }
        }
        .tp-row-num {
          flex: none; min-width: 26px;
          font-size: 12px; font-weight: 500; color: var(--a1);
          padding-top: 2px;
        }
        .tp-row-text {
          font-size: 15px; line-height: 1.6; color: var(--fg);
        }

        /* cleared feedback */
        .tp-cleared {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 14px; border-radius: 12px;
          border: 1px solid rgba(74,222,128,.2);
          background: rgba(74,222,128,.06);
          font-size: 13px; color: var(--green);
          animation: tp-slide .4s var(--out);
        }

        /* ════════════════════════════
           DUAL ARROW ORB (shared CTA)
        ════════════════════════════ */
        .tp-arr {
          position: relative; display: grid; place-items: center;
          flex: none; width: 36px; height: 36px;
          border-radius: 50%; overflow: hidden;
        }
        .tp-arr svg { width: 13px; height: 13px; transition: transform .55s var(--out); }
        .tp-arr svg + svg { position: absolute; transform: translate(-220%,220%); }
        .tp a:hover .tp-arr svg:first-child { transform: translate(220%,-220%); }
        .tp a:hover .tp-arr svg + svg { transform: none; }

        /* display link pill at bottom */
        .tp-display-link {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 12px 20px; border-radius: 99px;
          border: 1px solid var(--line); background: var(--panel);
          font-size: 13px; color: var(--dim);
          transition: color .3s, border-color .3s;
        }
        .tp-display-link:hover { color: var(--fg); border-color: rgba(255,255,255,.22); }
        .tp-display-link .tp-arr { background: rgba(255,255,255,.06); color: var(--fg); }

        /* ════════════════════════════
           RESPONSIVE
        ════════════════════════════ */
        @media (max-width: 860px) {
          .tp-body { grid-template-columns: 1fr; }
          .tp-left  { order: 1; }
          .tp-right { order: 0; }
        }
        @media (max-width: 520px) {
          .tp-wrap { width: calc(100% - 36px); }
          .tp-mic-actions { flex-wrap: wrap; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tp *, .tp *::before, .tp *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* ── TOP BAR ─────────────────────────────── */}
      <div className="tp-topbar">
        <div className="tp-wrap tp-topbar-inner">
          <Link href="/classroom" className="tp-back">
            <BackIcon />
            Back to Classroom
          </Link>
          <div className={`tp-status ${listening ? "live" : ""}`}>
            <span className="tp-status-dot" />
            {listening ? "Microphone Active" : "Microphone Inactive"}
          </div>
          <Link href="/classroom/display" target="_blank" className="tp-open-link">
            Open Display <Glyph />
          </Link>
        </div>
      </div>

      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="tp-header">
        <div className="tp-wrap">
          <h1 className={`tp-title tp-in`} style={{ "--d": ".05s" } as React.CSSProperties}>
            Teacher <em>Console</em>
          </h1>
          <p className={`tp-subtitle tp-in`} style={{ "--d": ".18s" } as React.CSSProperties}>
            Speak in English. Your sentences are transcribed and broadcast live to the student display.
          </p>
        </div>
      </div>

      {/* ── BODY GRID ───────────────────────────── */}
      <div className="tp-body tp-wrap">

        {/* ── LEFT ── */}
        <aside className="tp-left">

          {/* browser warning */}
          {!supported && (
            <div className="tp-warn tp-in">
              <strong>Browser Not Supported</strong>
              Speech recognition requires Web Speech API — please open this page in Google Chrome and allow microphone access.
            </div>
          )}

          {/* mic card */}
          <div className={`tp-mic-card tp-in ${listening ? "tp-live-card" : ""}`} style={{ "--d": ".1s" } as React.CSSProperties}>
            <MicPulse active={listening} />
            <SoundWave active={listening} />
            <p className="tp-mic-label">
              {listening
                ? <><strong>Live</strong> — speak naturally in English</>
                : <>Press <strong>Start</strong> to begin transcription</>}
            </p>
            <div className="tp-mic-actions">
              {!listening ? (
                <button className="tp-btn-start" onClick={handleStart} disabled={!supported}>
                  <MicIcon /><span>Start Microphone</span>
                </button>
              ) : (
                <button className="tp-btn-stop" onClick={handleStop}>
                  <StopIcon /><span>Stop</span>
                </button>
              )}
              <button className="tp-btn-clear" onClick={handleClear} title="Clear all sentences">
                <TrashIcon />
              </button>
            </div>
            {error && (
              <div className="tp-error">
                <span className="tp-error-icon">!</span>
                {error}
              </div>
            )}
          </div>

          {/* stats */}
          <div className="tp-stats tp-in" style={{ "--d": ".2s" } as React.CSSProperties}>
            <div className="tp-stat">
              <div className="tp-stat-n">{sentences.length}</div>
              <div className="tp-stat-l">Sentences sent</div>
            </div>
            <div className="tp-stat">
              <div className="tp-stat-n">{sentences.reduce((a, s) => a + s.text.split(" ").length, 0)}</div>
              <div className="tp-stat-l">Words spoken</div>
            </div>
          </div>

          {/* open display link */}
          <div className="tp-in" style={{ "--d": ".28s" } as React.CSSProperties}>
            <Link href="/classroom/display" target="_blank" className="tp-display-link">
              <span>Open Student Display</span>
              <span className="tp-arr" aria-hidden="true"><Glyph /><Glyph /></span>
            </Link>
          </div>

        </aside>

        {/* ── RIGHT ── */}
        <div className="tp-right">

          {/* interim panel */}
          <div className="tp-interim-panel tp-in" data-spot style={{ "--d": ".14s" } as React.CSSProperties}>
            <div className="tp-panel-head">
              <span className="tp-panel-title">Live Transcription</span>
              <span className={`tp-panel-tag ${listening && interim ? "tp-tag-live" : ""}`}>
                {listening && interim ? "● Capturing" : "Interim"}
              </span>
            </div>
            <div className="tp-interim-box">
              {interim ? (
                <p className="tp-interim-text">
                  {interim}
                  <span className="tp-cursor" aria-hidden="true" />
                </p>
              ) : (
                <p className="tp-interim-placeholder">
                  {listening ? "Listening… start speaking." : "Start the microphone to see live transcription."}
                </p>
              )}
            </div>
          </div>

          {/* sentences panel */}
          <div className="tp-sentences-panel tp-in" style={{ "--d": ".22s" } as React.CSSProperties}>
            <div className="tp-sentences-head">
              <div>
                <div className="tp-panel-title">Recognized Sentences</div>
                <div style={{ fontSize: "13px", color: "var(--dim)", marginTop: "4px" }}>
                  Finalized English sentences sent to the display
                </div>
              </div>
              <div className="tp-sentences-count">
                {sentences.length} Sentence{sentences.length !== 1 ? "s" : ""}
              </div>
            </div>

            <div className="tp-list" ref={listRef}>
              {cleared && (
                <div className="tp-cleared">✓ Sentences cleared and display reset</div>
              )}
              {!cleared && sentences.length === 0 ? (
                <div className="tp-empty">
                  <div className="tp-empty-icon"><WaveIcon /></div>
                  <p>No sentences recognized yet.</p>
                  <span>Your finalized speech will appear here.</span>
                </div>
              ) : (
                sentences.map((s, idx) => (
                  <div key={s.id} className="tp-row">
                    <span className="tp-row-num">{idx + 1}.</span>
                    <p className="tp-row-text">{s.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}