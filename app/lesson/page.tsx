// "use client";

// import { useState } from "react";
// import LanguageSelect from "@/components/LanguageSelect";
// import { LangCode } from "@/lib/languages";
// import { trackEvent } from "@/lib/tracker";

// interface LessonResult {
//   explanation: string;
//   keyPoints: string[];
//   example: string;
// }

// export default function LessonPage() {
//   const [language, setLanguage] = useState<LangCode>("te");
//   const [grade, setGrade] = useState<number>(8);
//   const [topic, setTopic] = useState("");
//   const [question, setQuestion] = useState("");

//   const [result, setResult] = useState<LessonResult | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleGenerate = async () => {
//     if (!topic.trim()) {
//       setError("Please enter a topic to generate your lesson.");
//       return;
//     }

//     if (topic.trim().length > 200) {
//       setError("Topic must be 200 characters or fewer.");
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setResult(null);

//     try {
//       const response = await fetch("/api/lesson", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           topic: topic.trim(),
//           grade,
//           language,
//           ...(question.trim() ? { question: question.trim() } : {}),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Unable to generate the lesson.");
//       }

//       if (
//         typeof data.explanation !== "string" ||
//         !Array.isArray(data.keyPoints) ||
//         typeof data.example !== "string"
//       ) {
//         throw new Error("The lesson service returned an invalid response.");
//       }

//       setResult({
//         explanation: data.explanation,
//         keyPoints: data.keyPoints,
//         example: data.example,
//       });

//       trackEvent({
//         type: "lesson",
//         language,
//         topic: topic.trim(),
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

//   return (
//     <div className="min-h-screen bg-slate-50 px-5 py-16">
//       <div className="mx-auto max-w-5xl">
//         {/* Header */}
//         <div className="mb-12 text-center">
//           <span className="rounded-full bg-purple-100 px-4 py-2 text-xs font-bold tracking-wider text-purple-700">
//             PERSONALIZED AI LEARNING
//           </span>

//           <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
//             Learn Your Way.
//           </h1>

//           <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-500">
//             Explore any academic topic through AI-generated lessons in your
//             preferred language, tailored to your school grade.
//           </p>
//         </div>

//         {/* Input Form */}
//         <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">
//           <div className="mb-8">
//             <h2 className="text-xl font-bold text-slate-900">
//               Create Your Lesson
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               Customize your learning experience below.
//             </p>
//           </div>

//           <div className="grid gap-6 sm:grid-cols-2">
//             {/* Language */}
//             <LanguageSelect
//               label="Learning Language"
//               value={language}
//               onChange={setLanguage}
//               disabled={loading}
//             />

//             {/* Grade */}
//             <div>
//               <label
//                 htmlFor="grade"
//                 className="mb-2 block text-sm font-semibold text-slate-700"
//               >
//                 School Grade
//               </label>

//               <select
//                 id="grade"
//                 value={grade}
//                 onChange={(e) => setGrade(Number(e.target.value))}
//                 disabled={loading}
//                 className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:opacity-50"
//               >
//                 {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
//                   <option key={g} value={g}>
//                     Grade {g}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Topic */}
//           <div className="mt-7">
//             <label
//               htmlFor="topic"
//               className="mb-2 block text-sm font-semibold text-slate-700"
//             >
//               What do you want to learn?
//             </label>

//             <input
//               id="topic"
//               type="text"
//               value={topic}
//               onChange={(e) => {
//                 setTopic(e.target.value);
//                 setError("");
//               }}
//               placeholder="e.g. Photosynthesis, Fractions, Solar System..."
//               maxLength={200}
//               disabled={loading}
//               className="w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-50"
//             />
//           </div>

//           {/* Optional Question */}
//           <div className="mt-6">
//             <label
//               htmlFor="question"
//               className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700"
//             >
//               Do you have a specific question?
//               <span className="text-xs font-normal text-slate-400">
//                 Optional
//               </span>
//             </label>

//             <textarea
//               id="question"
//               value={question}
//               onChange={(e) => setQuestion(e.target.value)}
//               placeholder="Ask something specific about this topic..."
//               rows={3}
//               maxLength={500}
//               disabled={loading}
//               className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-50"
//             />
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

//           {/* Generate Button */}
//           <button
//             onClick={handleGenerate}
//             disabled={loading || !topic.trim()}
//             className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {loading ? (
//               <>
//                 <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                 Creating Your Lesson...
//               </>
//             ) : (
//               <>✦ Generate My Lesson</>
//             )}
//           </button>

//           <p className="mt-4 text-center text-xs text-slate-400">
//             AI-generated educational content tailored to your grade and
//             language.
//           </p>
//         </div>

//         {/* Generated Lesson */}
//         {result && (
//           <section className="mt-10 space-y-6">
//             <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
//               <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-6">
//                 <div>
//                   <span className="text-xs font-bold tracking-widest text-indigo-600">
//                     YOUR GENERATED LESSON
//                   </span>

//                   <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
//                     {topic}
//                   </h2>
//                 </div>

//                 <span className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700">
//                   Grade {grade}
//                 </span>
//               </div>

//               {/* Explanation */}
//               <div>
//                 <div className="mb-4 flex items-center gap-3">
//                   <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 font-bold text-indigo-700">
//                     01
//                   </div>

//                   <h3 className="text-lg font-bold text-slate-900">
//                     Understanding the Concept
//                   </h3>
//                 </div>

//                 <p className="whitespace-pre-wrap text-sm leading-8 text-slate-600">
//                   {result.explanation}
//                 </p>
//               </div>

//               {/* Key Points */}
//               <div className="mt-10 border-t border-slate-100 pt-8">
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 font-bold text-purple-700">
//                     02
//                   </div>

//                   <h3 className="text-lg font-bold text-slate-900">
//                     Important Key Points
//                   </h3>
//                 </div>

//                 {result.keyPoints.length > 0 ? (
//                   <ul className="space-y-4">
//                     {result.keyPoints.map((point, index) => (
//                       <li key={index} className="flex gap-3 text-sm leading-7 text-slate-600">
//                         <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-xs font-bold text-green-700">
//                           ✓
//                         </span>

//                         {point}
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-sm text-slate-500">
//                     No additional key points were provided.
//                   </p>
//                 )}
//               </div>

//               {/* Example */}
//               <div className="mt-10 border-t border-slate-100 pt-8">
//                 <div className="mb-5 flex items-center gap-3">
//                   <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 font-bold text-orange-700">
//                     03
//                   </div>

//                   <h3 className="text-lg font-bold text-slate-900">
//                     Practical Example
//                   </h3>
//                 </div>

//                 <div className="rounded-2xl border border-orange-100 bg-orange-50 p-6">
//                   <p className="whitespace-pre-wrap text-sm leading-8 text-slate-700">
//                     {result.example}
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <button
//               onClick={() => {
//                 setResult(null);
//                 setTopic("");
//                 setQuestion("");
//                 setError("");
//                 window.scrollTo({ top: 0, behavior: "smooth" });
//               }}
//               className="w-full rounded-xl border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
//             >
//               + Create Another Lesson
//             </button>
//           </section>
//         )}

//         {/* Bottom Information */}
//         {!result && (
//           <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50 p-6">
//             <h3 className="font-bold text-purple-900">
//               Learning in your mother tongue matters.
//             </h3>

//             <p className="mt-2 text-sm leading-7 text-purple-800/70">
//               VEdu uses AI to simplify educational concepts and present them in
//               a language you understand, helping make learning more accessible
//               for students everywhere.
//             </p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { LangCode } from "@/lib/languages";
import { trackEvent } from "@/lib/tracker";

/* ───────────── Types & data ───────────── */
interface LessonResult {
  explanation: string;
  keyPoints: string[];
  example: string;
}
type Lesson = LessonResult & { id: number; topic: string; grade: number; language: LangCode };

const c = (v: string) => v as LangCode;
const LANGS = [
  { code: c("en"), hello: "Hello", native: "English", name: "English" },
  { code: c("hi"), hello: "नमस्ते", native: "हिन्दी", name: "Hindi" },
  { code: c("bn"), hello: "নমস্কার", native: "বাংলা", name: "Bengali" },
  { code: c("mr"), hello: "नमस्कार", native: "मराठी", name: "Marathi" },
  { code: c("te"), hello: "నమస్కారం", native: "తెలుగు", name: "Telugu" },
  { code: c("ta"), hello: "வணக்கம்", native: "தமிழ்", name: "Tamil" },
  { code: c("gu"), hello: "નમસ્તે", native: "ગુજરાતી", name: "Gujarati" },
  { code: c("kn"), hello: "ನಮಸ್ಕಾರ", native: "ಕನ್ನಡ", name: "Kannada" },
];
const indexOfLang = (code: LangCode) => Math.max(0, LANGS.findIndex((l) => l.code === code));

const SUGGESTIONS = ["Photosynthesis", "Fractions", "Solar System", "Newton's laws", "Water cycle"];
const STEPS = ["Understanding your topic", "Writing the explanation", "Picking the key points", "Finding a real-world example"];
const RING = 2 * Math.PI * 9;
const MAX_TOPIC = 200;

/* ───────────── Hooks ───────────── */
const graphemes = (s: string): string[] => {
  const I = Intl as any;
  return I.Segmenter
    ? Array.from(new I.Segmenter(undefined, { granularity: "grapheme" }).segment(s), (x: any) => x.segment as string)
    : Array.from(s);
};

/** Reveals `target` left-to-right out of scrambled glyphs of the same script. */
function useDecode(target: string, frames = 30) {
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

/* ───────────── Language deck: swipe the cards ───────────── */
type Fly = { dir: number; ms: number } | null;

function LangDeck({ value, onChange, disabled }: { value: LangCode; onChange: (c: LangCode) => void; disabled?: boolean }) {
  const n = LANGS.length;
  const start = indexOfLang(value);
  const [order, setOrder] = useState<number[]>(() => Array.from({ length: n }, (_, i) => (start + i) % n));
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [fly, setFly] = useState<Fly>(null);
  const [dropKey, setDropKey] = useState(0);
  const lock = useRef(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const g = useRef({ id: -1, x: 0, last: 0, lastT: 0, vx: 0, moved: false });
  const top = order[0];

  // Whatever card ends up on top is the chosen language
  useEffect(() => {
    onChange(LANGS[top].code);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [top]);

  const flingTop = (dir: number, ms = 300, then?: () => void) => {
    if (lock.current && !then) return;
    lock.current = true;
    setFly({ dir, ms });
    setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setFly(null);
      setDx(0);
      lock.current = false;
      then?.();
    }, ms + 10);
  };
  const prev = () => {
    if (lock.current) return;
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
    setDropKey((k) => k + 1);
  };
  const jump = (k: number) => {
    if (lock.current) return;
    setOrder((o) => {
      const i = o.indexOf(k);
      return [...o.slice(i), ...o.slice(0, i)];
    });
    setDropKey((x) => x + 1);
  };
  const shuffle = () => {
    if (lock.current) return;
    const steps = 5 + Math.floor(Math.random() * 5);
    let i = 0;
    const run = () => flingTop(i % 2 ? -1 : 1, 120, () => (++i < steps ? run() : undefined));
    run();
  };

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
    el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 14}deg`);
  };
  const untilt = () => {
    deckRef.current?.style.setProperty("--rx", "0deg");
    deckRef.current?.style.setProperty("--ry", "0deg");
  };

  const cardStyle = (k: number): React.CSSProperties => {
    const p = order.indexOf(k);
    if (p === 0) {
      return fly
        ? { transform: `translateX(${fly.dir * 130}%) rotate(${fly.dir * 16}deg)`, opacity: 0, transition: `transform ${fly.ms}ms ease-in, opacity ${fly.ms}ms`, zIndex: 30 }
        : {
            transform: `translateX(${dx}px) rotate(${dx * 0.05}deg) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))`,
            transition: dragging ? "none" : "transform .5s var(--out)",
            zIndex: 30,
          };
    }
    return {
      transform: `translateY(${p * 16}px) scale(${1 - p * 0.06}) rotate(${p % 2 ? 2.4 : -2.4}deg)`,
      opacity: p < 4 ? 1 - p * 0.2 : 0,
      zIndex: 20 - p,
    };
  };

  const cur = LANGS[top];

  return (
    <div className="ls-deckwrap" data-disabled={disabled || undefined}>
      <div
        ref={deckRef}
        className="ls-deck"
        role="group"
        aria-label="Learning language"
        tabIndex={0}
        onPointerMove={tilt}
        onPointerLeave={untilt}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") flingTop(1);
          if (e.key === "ArrowLeft") prev();
        }}
      >
        {LANGS.map((l, k) => {
          const p = order.indexOf(k);
          const isTop = p === 0;
          return (
            <div
              key={l.code}
              lang={l.code}
              className={`ls-lc ${isTop && dropKey ? (dropKey % 2 ? "ls-dropA" : "ls-dropB") : ""}`}
              data-top={isTop || undefined}
              data-grab={isTop && dragging ? "" : undefined}
              style={cardStyle(k)}
              aria-hidden={!isTop}
              onClick={!isTop && p < 4 ? () => jump(k) : undefined}
              onPointerDown={
                isTop
                  ? (e) => {
                      if (lock.current) return;
                      g.current = { id: e.pointerId, x: e.clientX, last: e.clientX, lastT: performance.now(), vx: 0, moved: false };
                      e.currentTarget.setPointerCapture(e.pointerId);
                    }
                  : undefined
              }
              onPointerMove={
                isTop
                  ? (e) => {
                      const s = g.current;
                      if (s.id !== e.pointerId) return;
                      const now = performance.now();
                      s.vx = (e.clientX - s.last) / Math.max(1, now - s.lastT);
                      s.last = e.clientX;
                      s.lastT = now;
                      const d = e.clientX - s.x;
                      if (Math.abs(d) > 4) {
                        s.moved = true;
                        setDragging(true);
                      }
                      setDx(d);
                    }
                  : undefined
              }
              onPointerUp={
                isTop
                  ? (e) => {
                      const s = g.current;
                      if (s.id !== e.pointerId) return;
                      s.id = -1;
                      setDragging(false);
                      const d = e.clientX - s.x;
                      if (Math.abs(d) > 80 || Math.abs(s.vx) > 0.7) flingTop(d >= 0 ? 1 : -1);
                      else if (!s.moved) flingTop(1);
                      else setDx(0);
                    }
                  : undefined
              }
              onPointerCancel={isTop ? () => { g.current.id = -1; setDragging(false); setDx(0); } : undefined}
            >
              <span className="ls-lc-ghost" aria-hidden="true">{l.hello}</span>
              <span className="ls-lc-hello">{l.hello}</span>
              <b className="ls-lc-native">{l.native}</b>
              <span className="ls-lc-name">
                {l.name}
                <i>{isTop ? "swipe or tap" : ""}</i>
              </span>
            </div>
          );
        })}
      </div>
      <span className="ls-sr" aria-live="polite">{cur.name}</span>

      <div className="ls-deckctl">
        <button type="button" className="ls-ctl" aria-label="Previous language" onClick={prev}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 3 4.5 8l5 5" /></svg>
        </button>
        <button type="button" className="ls-dice" onClick={shuffle}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="4.5" />
            <circle cx="9" cy="9" r="1" fill="currentColor" /><circle cx="15" cy="9" r="1" fill="currentColor" />
            <circle cx="9" cy="15" r="1" fill="currentColor" /><circle cx="15" cy="15" r="1" fill="currentColor" />
          </svg>
          Surprise me
        </button>
        <button type="button" className="ls-ctl" aria-label="Next language" onClick={() => flingTop(1)}>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 3 5 5-5 5" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ───────────── Grade ladder ───────────── */
function GradeLadder({ value, onChange, disabled }: { value: number; onChange: (g: number) => void; disabled?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value;
  return (
    <div className="ls-ladder" data-disabled={disabled || undefined}>
      <div className="ls-gradehead">
        <span>Grade</span>
        <b key={shown}>{shown}</b>
      </div>
      <div className="ls-steps" role="radiogroup" aria-label="School grade" onPointerLeave={() => setHover(null)}>
        {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
          <button
            key={g}
            type="button"
            role="radio"
            aria-checked={g === value}
            aria-label={`Grade ${g}`}
            className="ls-step"
            data-on={g <= value || undefined}
            data-hot={(hover !== null && g <= hover) || undefined}
            style={{ height: `${22 + g * 6.5}px`, "--i": g } as React.CSSProperties}
            disabled={disabled}
            onPointerEnter={() => setHover(g)}
            onClick={() => onChange(g)}
          />
        ))}
      </div>
    </div>
  );
}

/* ───────────── Loading + result ───────────── */
const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

function Composing() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="ls-comp" role="status" aria-live="polite">
      <ul>
        {STEPS.map((label, i) => (
          <li key={label} className="ls-cstep" data-state={i < step ? "done" : i === step ? "active" : undefined}>
            <span className="ls-dot">{i < step && <Check />}</span>
            {label}
          </li>
        ))}
      </ul>
      <div className="ls-prog"><span style={{ "--p": `${((step + 1) / STEPS.length) * 100}%` } as React.CSSProperties} /></div>
    </div>
  );
}

function Chapter({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.setAttribute("data-in", "");
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="ls-ch">
      <span className="ls-num">{n}</span>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

function ResultView({ lesson, onReset }: { lesson: Lesson; onReset: () => void }) {
  const text = useDecode(lesson.explanation);
  const [ticked, setTicked] = useState<number[]>([]);
  const total = lesson.keyPoints.length;
  const toggle = (i: number) => setTicked((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));
  const L = LANGS[indexOfLang(lesson.language)];

  return (
    <div className="ls-rcard" lang={lesson.language}>
      <p className="ls-kicker">Your lesson</p>
      <h2 className="ls-rtitle">{lesson.topic}</h2>
      <div className="ls-badges">
        <span>Grade {lesson.grade}</span>
        <span>{L.name}</span>
      </div>

      <Chapter n="01" title="Understanding the concept">
        <p className="ls-body">{text}</p>
      </Chapter>

      <Chapter n="02" title="Important key points">
        {total > 0 ? (
          <>
            <ul className="ls-points">
              {lesson.keyPoints.map((p, i) => (
                <li key={i}>
                  <button type="button" className="ls-point" aria-pressed={ticked.includes(i)} onClick={() => toggle(i)}>
                    <span className="ls-box"><Check /></span>
                    <span>{p}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="ls-meter">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="2" />
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - ticked.length / total)} transform="rotate(-90 12 12)" />
              </svg>
              {ticked.length === total ? "All key points covered. Nicely done." : `${ticked.length} of ${total} understood. Tap each one as you go.`}
            </div>
          </>
        ) : (
          <p className="ls-body">No additional key points were provided.</p>
        )}
      </Chapter>

      <Chapter n="03" title="Practical example">
        <div className="ls-example">
          <p className="ls-body">{lesson.example}</p>
        </div>
      </Chapter>

      <button type="button" className="ls-again" onClick={onReset}>
        Create another lesson
      </button>
    </div>
  );
}

/* ───────────── Styles ───────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');
.ls-page { --bg:#000; --panel:#08080a; --fg:#f1f1ef; --dim:#8b8b92; --line:rgba(255,255,255,.09); --a1:#8ab4ff; --a2:#c58af9; --out:cubic-bezier(.16,1,.3,1);
  position:relative; min-height:100svh; overflow-x:clip; background:var(--bg); color:var(--fg); color-scheme:dark; font-weight:300; -webkit-font-smoothing:antialiased;
  font-family:"Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada",system-ui,sans-serif; }
.ls-page:before { content:""; position:absolute; inset:0 0 auto 0; height:520px; pointer-events:none; background:radial-gradient(ellipse 50% 60% at 50% 0%, rgba(138,180,255,.09), transparent 70%); }
.ls-page *, .ls-page *:before, .ls-page *:after { box-sizing:border-box; }
.ls-page button { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
.ls-page ::selection { background:rgba(138,180,255,.35); }
.ls-page :focus-visible { outline:2px solid var(--a1); outline-offset:3px; }
.ls-top { position:absolute; inset:0 0 auto 0; z-index:2; padding:26px 28px; font-size:13px; }
.ls-back { color:var(--dim); text-decoration:none; transition:color .3s; } .ls-back:hover { color:var(--fg); }
.ls-wrap { position:relative; width:min(1080px, calc(100% - 40px)); margin:0 auto; padding:clamp(88px, 13vh, 128px) 0 72px; }
.ls-hero { margin-bottom:clamp(32px, 6vh, 56px); text-align:center; animation:ls-rise .9s var(--out) both; }
.ls-title { margin:0; font-size:clamp(2.2rem, 5.4vw, 4.2rem); font-weight:300; line-height:1.08; letter-spacing:-.04em; background:linear-gradient(180deg,#fff 25%,#8a8a94); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
.ls-sub { max-width:46ch; margin:16px auto 0; font-size:15px; line-height:1.6; color:var(--dim); }
@keyframes ls-rise { from { opacity:0; transform:translateY(16px); } }
@keyframes ls-swapin { from { opacity:0; transform:translateY(8px); } }

.ls-card { position:relative; padding:clamp(20px, 3vw, 40px); overflow:hidden; border:1px solid var(--line); border-radius:28px; background:var(--panel); animation:ls-rise .9s .12s var(--out) both; }
.ls-card:after { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .45s; background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.05), transparent 65%); }
.ls-card:hover:after { opacity:1; }
.ls-grid { display:grid; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr); gap:clamp(28px, 5vw, 64px); }
.ls-left { display:flex; flex-direction:column; gap:36px; }
.ls-right { padding-left:clamp(28px, 5vw, 64px); border-left:1px solid var(--line); }
.ls-label { display:block; margin-bottom:14px; font-size:12.5px; color:var(--dim); }

/* language deck */
.ls-deckwrap { display:flex; flex-direction:column; align-items:center; gap:30px; transition:opacity .3s; }
.ls-deckwrap[data-disabled], .ls-ladder[data-disabled] { opacity:.5; pointer-events:none; }
.ls-deck { position:relative; width:min(100%, 290px); aspect-ratio:1 / 1.02; margin-bottom:24px; perspective:900px; outline:0; }
.ls-deck:focus-visible { outline:2px solid var(--a1); outline-offset:10px; border-radius:28px; }
.ls-lc { position:absolute; inset:0; display:flex; flex-direction:column; justify-content:space-between; padding:22px; overflow:hidden; border:1px solid rgba(255,255,255,.1); border-radius:24px; background:linear-gradient(155deg,#16161a,#08080a 62%); user-select:none; touch-action:pan-y; cursor:pointer; transform-origin:50% 100%; transition:transform .55s var(--out), opacity .4s; will-change:transform; }
.ls-lc[data-top] { border-color:rgba(138,180,255,.35); box-shadow:0 24px 60px rgba(0,0,0,.65); cursor:grab; }
.ls-lc[data-top]:before { content:""; position:absolute; left:22px; right:22px; top:0; height:1px; background:linear-gradient(90deg, transparent, var(--a1), var(--a2), transparent); }
.ls-lc[data-grab] { cursor:grabbing; }
.ls-lc-ghost { position:absolute; right:-6px; bottom:-18px; font-size:5.6rem; font-weight:500; line-height:1; white-space:nowrap; opacity:.045; pointer-events:none; }
.ls-lc-hello { position:relative; font-size:15px; color:var(--dim); }
.ls-lc-native { position:relative; font-size:clamp(2rem, 4.4vw, 2.8rem); font-weight:300; line-height:1.25; letter-spacing:-.02em; }
.ls-lc-name { position:relative; display:flex; justify-content:space-between; font-size:12.5px; color:var(--dim); }
.ls-lc-name i { font-style:normal; color:#5f5f66; }
.ls-dropA { animation:ls-dropA .55s var(--out); } .ls-dropB { animation:ls-dropB .55s var(--out); }
@keyframes ls-dropA { from { opacity:0; translate:0 -34px; scale:1.07; } }
@keyframes ls-dropB { from { opacity:0; translate:0 -34px; scale:1.07; } }
.ls-deckctl { display:flex; align-items:center; gap:10px; }
.ls-ctl { display:grid; place-items:center; width:42px; height:42px; border:1px solid var(--line); border-radius:50%; transition:background .3s, color .3s, border-color .3s; }
.ls-ctl svg { width:14px; height:14px; }
.ls-dice { display:inline-flex; align-items:center; gap:9px; height:42px; padding:0 18px; border:1px solid var(--line); border-radius:99px; font-size:13.5px; font-weight:400; transition:background .3s, color .3s, border-color .3s; }
.ls-dice svg { width:18px; height:18px; transition:transform .6s var(--out); }
.ls-dice:hover svg { transform:rotate(180deg); }
.ls-ctl:hover, .ls-dice:hover { background:var(--fg); color:#000; border-color:var(--fg); }
.ls-sr { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* grade ladder */
.ls-gradehead { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:14px; font-size:12.5px; color:var(--dim); }
.ls-gradehead b { font-size:2rem; font-weight:300; letter-spacing:-.03em; color:var(--fg); animation:ls-swapin .35s var(--out); }
.ls-steps { display:flex; align-items:flex-end; gap:6px; height:96px; }
.ls-step { flex:1; border-radius:6px 6px 3px 3px; background:rgba(255,255,255,.08); transform-origin:bottom; animation:ls-grow .7s var(--out) both; animation-delay:calc(var(--i) * 35ms); transition:background .3s, transform .4s var(--out); }
.ls-step[data-on] { background:rgba(255,255,255,.72); }
.ls-step[data-hot] { background:rgba(138,180,255,.6); }
.ls-step[aria-checked="true"] { background:linear-gradient(180deg, var(--a1), var(--a2)); }
.ls-step:hover { transform:scaleY(1.06); }
@keyframes ls-grow { from { transform:scaleY(0); } }

/* topic */
.ls-q { position:relative; }
.ls-input { width:100%; padding:6px 0 14px; border:0; border-bottom:1px solid var(--line); background:none; outline:0; font:inherit; font-size:clamp(1.4rem, 2.6vw, 2.1rem); font-weight:300; letter-spacing:-.02em; color:var(--fg); }
.ls-input::placeholder { color:#4b4b52; }
.ls-input:disabled { opacity:.5; }
.ls-underline { position:absolute; left:0; right:0; bottom:0; height:1px; background:linear-gradient(90deg, var(--a1), var(--a2)); transform:scaleX(0); transform-origin:left; transition:transform .7s var(--out); }
.ls-input:focus ~ .ls-underline { transform:scaleX(1); }
.ls-meta { display:flex; justify-content:space-between; gap:12px; margin-top:12px; font-size:12px; color:var(--dim); font-variant-numeric:tabular-nums; }
.ls-sug { display:flex; flex-wrap:wrap; gap:8px; margin-top:18px; }
.ls-sugchip { padding:7px 14px; border:1px solid var(--line); border-radius:99px; font-size:13px; font-weight:400; color:var(--dim); transition:color .3s, border-color .3s, transform .4s var(--out); }
.ls-sugchip:hover:not(:disabled) { color:var(--fg); border-color:rgba(255,255,255,.28); transform:translateY(-2px); }

/* optional question */
.ls-acc { margin-top:28px; padding-top:16px; border-top:1px solid var(--line); }
.ls-accbtn { display:flex; width:100%; align-items:center; justify-content:space-between; font-size:14px; font-weight:400; text-align:left; }
.ls-accbtn small { margin-left:8px; font-size:12px; font-weight:300; color:var(--dim); }
.ls-plus { position:relative; flex:none; width:26px; height:26px; border:1px solid var(--line); border-radius:50%; transition:transform .5s var(--out); }
.ls-plus:before, .ls-plus:after { content:""; position:absolute; left:50%; top:50%; width:9px; height:1px; margin:-.5px 0 0 -4.5px; background:currentColor; }
.ls-plus:after { transform:rotate(90deg); }
.ls-acc[data-open] .ls-plus { transform:rotate(45deg); }
.ls-accbody { display:grid; grid-template-rows:0fr; transition:grid-template-rows .55s var(--out); }
.ls-acc[data-open] .ls-accbody { grid-template-rows:1fr; }
.ls-accbody > div { overflow:hidden; }
.ls-area { display:block; width:100%; margin-top:14px; padding:14px 16px; resize:none; outline:0; border:1px solid var(--line); border-radius:14px; background:rgba(255,255,255,.02); font:inherit; font-size:14.5px; line-height:1.7; color:var(--fg); transition:border-color .3s; }
.ls-area:focus { border-color:rgba(138,180,255,.5); }
.ls-area::placeholder { color:#4b4b52; }

.ls-err { margin-top:22px; padding:12px 16px; border:1px solid rgba(255,138,138,.25); border-radius:14px; background:rgba(255,138,138,.06); font-size:14px; color:#ffa8a8; }
.ls-bar { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:28px; padding-top:22px; border-top:1px solid var(--line); }
.ls-hint { font-size:12.5px; color:var(--dim); }
.ls-go { position:relative; isolation:isolate; overflow:hidden; display:inline-flex; align-items:center; gap:14px; height:50px; padding:0 24px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; transition:transform .3s var(--out); }
.ls-go:before { content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(100deg,var(--a1),var(--a2)); transform:translateY(101%); border-radius:50% 50% 0 0 / 100% 100% 0 0; transition:transform .55s var(--out), border-radius .55s var(--out); }
.ls-go:hover:not(:disabled):before { transform:none; border-radius:0; }
.ls-go:active:not(:disabled) { transform:scale(.97); }
.ls-go svg { width:16px; height:16px; transition:transform .5s var(--out); }
.ls-go:hover:not(:disabled) svg { transform:translateX(4px); }
.ls-go:disabled { opacity:.35; cursor:not-allowed; }
.ls-spin { width:15px; height:15px; border:2px solid rgba(0,0,0,.2); border-top-color:#000; border-radius:50%; animation:ls-turn .7s linear infinite; }
@keyframes ls-turn { to { transform:rotate(360deg); } }

/* composing */
.ls-comp { margin-top:24px; padding:clamp(24px, 3vw, 36px); border:1px solid var(--line); border-radius:28px; background:var(--panel); animation:ls-rise .6s var(--out) both; }
.ls-comp ul { margin:0; padding:0; list-style:none; }
.ls-cstep { display:flex; align-items:center; gap:14px; padding:9px 0; font-size:15px; color:#55555c; transition:color .4s; }
.ls-cstep[data-state="active"] { color:var(--fg); } .ls-cstep[data-state="done"] { color:var(--dim); }
.ls-dot { display:grid; place-items:center; flex:none; width:20px; height:20px; border:1px solid var(--line); border-radius:50%; transition:background .3s, border-color .3s; }
.ls-dot svg { width:11px; height:11px; }
.ls-cstep[data-state="active"] .ls-dot { border-color:var(--a1); animation:ls-pulse 1.2s ease-in-out infinite; }
.ls-cstep[data-state="done"] .ls-dot { background:var(--fg); border-color:var(--fg); color:#000; }
@keyframes ls-pulse { 50% { box-shadow:0 0 0 5px rgba(138,180,255,.14); } }
.ls-prog { height:2px; margin-top:18px; overflow:hidden; border-radius:2px; background:var(--line); }
.ls-prog span { display:block; height:100%; width:var(--p); background:linear-gradient(90deg, var(--a1), var(--a2)); transition:width 1s var(--out); }

/* result */
.ls-rcard { margin-top:24px; padding:clamp(24px, 4vw, 48px); border:1px solid var(--line); border-radius:28px; background:var(--panel); animation:ls-rise .8s var(--out) both; }
.ls-kicker { margin:0 0 10px; font-size:12.5px; color:var(--dim); }
.ls-rtitle { margin:0; font-size:clamp(1.9rem, 3.8vw, 3rem); font-weight:300; line-height:1.1; letter-spacing:-.035em; overflow-wrap:anywhere; }
.ls-badges { display:flex; flex-wrap:wrap; gap:8px; margin:18px 0 clamp(24px, 4vh, 40px); }
.ls-badges span { padding:6px 14px; border:1px solid var(--line); border-radius:99px; font-size:12.5px; font-weight:400; color:var(--dim); }
.ls-ch { display:grid; grid-template-columns:56px minmax(0,1fr); gap:16px; padding:clamp(26px, 4.5vh, 40px) 0; border-top:1px solid var(--line); opacity:0; transform:translateY(18px); transition:opacity .9s var(--out), transform .9s var(--out); }
.ls-ch[data-in] { opacity:1; transform:none; }
.ls-num { padding-top:6px; font-size:13px; color:var(--dim); font-variant-numeric:tabular-nums; }
.ls-ch h3 { margin:0 0 16px; font-size:clamp(1.2rem, 2vw, 1.5rem); font-weight:400; letter-spacing:-.02em; }
.ls-body { margin:0; font-size:16px; line-height:1.9; color:#cfcfd2; white-space:pre-wrap; overflow-wrap:anywhere; }
.ls-points { display:flex; flex-direction:column; gap:8px; margin:0; padding:0; list-style:none; }
.ls-point { display:flex; align-items:flex-start; gap:14px; width:100%; padding:14px 16px; border:1px solid var(--line); border-radius:16px; text-align:left; font-size:15.5px; line-height:1.65; color:var(--dim); transition:border-color .3s, color .3s, background .3s; }
.ls-point:hover { border-color:rgba(255,255,255,.22); color:var(--fg); }
.ls-point[aria-pressed="true"] { border-color:rgba(138,180,255,.35); background:rgba(255,255,255,.03); color:var(--fg); }
.ls-box { display:grid; place-items:center; flex:none; width:22px; height:22px; margin-top:2px; border:1px solid rgba(255,255,255,.25); border-radius:7px; transition:background .3s, border-color .3s; }
.ls-box svg { width:12px; height:12px; color:#000; stroke-dasharray:16; stroke-dashoffset:16; transition:stroke-dashoffset .45s var(--out); }
.ls-point[aria-pressed="true"] .ls-box { border-color:transparent; background:linear-gradient(135deg, var(--a1), var(--a2)); }
.ls-point[aria-pressed="true"] .ls-box svg { stroke-dashoffset:0; }
.ls-meter { display:flex; align-items:center; gap:10px; margin-top:18px; font-size:12.5px; color:var(--dim); }
.ls-meter svg { width:24px; height:24px; flex:none; color:var(--a1); }
.ls-meter circle:last-child { transition:stroke-dashoffset .6s var(--out); }
.ls-example { position:relative; padding:20px 24px 20px 28px; border-radius:0 16px 16px 0; background:rgba(255,255,255,.02); }
.ls-example:before { content:""; position:absolute; left:0; top:0; bottom:0; width:2px; border-radius:2px; background:linear-gradient(to bottom, var(--a1), var(--a2)); }
.ls-again { display:flex; align-items:center; margin:12px auto 0; height:48px; padding:0 26px; border:1px solid var(--line) !important; border-radius:99px; font-size:14px; font-weight:400; transition:background .3s, color .3s, border-color .3s; }
.ls-again:hover { background:var(--fg); color:#000; border-color:var(--fg) !important; }
.ls-info { margin-top:28px; padding:24px 28px; border-top:1px solid var(--line); text-align:center; }
.ls-info h3 { margin:0; font-size:1.05rem; font-weight:400; }
.ls-info p { max-width:56ch; margin:10px auto 0; font-size:14px; line-height:1.7; color:var(--dim); }

@media (max-width:860px) {
  .ls-grid { grid-template-columns:1fr; }
  .ls-right { padding:28px 0 0; border-left:0; border-top:1px solid var(--line); }
  .ls-ch { grid-template-columns:1fr; gap:6px; }
}
@media (max-width:520px) { .ls-hint { display:none; } .ls-go { width:100%; justify-content:center; } }
@media (prefers-reduced-motion:reduce) {
  .ls-page *, .ls-page *:before, .ls-page *:after { animation-duration:.01ms !important; transition-duration:.01ms !important; transition-delay:0s !important; }
}
`;

/* ───────────── Page ───────────── */
export default function LessonPage() {
  const [language, setLanguage] = useState<LangCode>("te");
  const [grade, setGrade] = useState<number>(8);
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [qOpen, setQOpen] = useState(false);

  const [result, setResult] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const canRun = !loading && !!topic.trim();

  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  const handleGenerate = async () => {
    if (!topic.trim()) return setError("Please enter a topic to generate your lesson.");
    if (topic.trim().length > MAX_TOPIC) return setError("Topic must be 200 characters or fewer.");

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/lesson", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic.trim(),
          grade,
          language,
          ...(question.trim() ? { question: question.trim() } : {}),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to generate the lesson.");
      if (typeof data.explanation !== "string" || !Array.isArray(data.keyPoints) || typeof data.example !== "string") {
        throw new Error("The lesson service returned an invalid response.");
      }
      setResult({
        id: Date.now(),
        topic: topic.trim(),
        grade,
        language,
        explanation: data.explanation,
        keyPoints: data.keyPoints,
        example: data.example,
      });
      trackEvent({ type: "lesson", language, topic: topic.trim(), ts: Date.now() });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setTopic("");
    setQuestion("");
    setQOpen(false);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Soft pointer light across the card
  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <main className="ls-page">
      <style>{CSS}</style>

      <header className="ls-top">
        <Link href="/" className="ls-back">← Back to home</Link>
      </header>

      <div className="ls-wrap">
        <div className="ls-hero">
          <h1 className="ls-title">Learn your way.</h1>
          <p className="ls-sub">Pick a topic, a language and a grade. Get a lesson that fits you.</p>
        </div>

        <section className="ls-card" onMouseMove={spot}>
          <div className="ls-grid">
            <div className="ls-left">
              <div>
                <span className="ls-label">Learning language</span>
                <LangDeck value={language} onChange={setLanguage} disabled={loading} />
              </div>
              <GradeLadder value={grade} onChange={setGrade} disabled={loading} />
            </div>

            <div className="ls-right">
              <label htmlFor="topic" className="ls-label">What do you want to learn?</label>
              <div className="ls-q">
                <input
                  id="topic"
                  className="ls-input"
                  type="text"
                  value={topic}
                  maxLength={MAX_TOPIC}
                  disabled={loading}
                  placeholder="e.g. Photosynthesis"
                  onChange={(e) => {
                    setTopic(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && canRun) handleGenerate();
                  }}
                />
                <span className="ls-underline" />
              </div>
              <div className="ls-meta">
                <span>Or try one of these</span>
                <span>{topic.length}/{MAX_TOPIC}</span>
              </div>
              <div className="ls-sug">
                {SUGGESTIONS.map((sug) => (
                  <button key={sug} type="button" className="ls-sugchip" disabled={loading} onClick={() => { setTopic(sug); setError(""); }}>
                    {sug}
                  </button>
                ))}
              </div>

              <div className="ls-acc" data-open={qOpen || undefined}>
                <button type="button" className="ls-accbtn" aria-expanded={qOpen} aria-controls="question-body" onClick={() => setQOpen((o) => !o)}>
                  <span>Ask something specific<small>Optional</small></span>
                  <span className="ls-plus" aria-hidden="true" />
                </button>
                <div className="ls-accbody" id="question-body">
                  <div>
                    <textarea
                      id="question"
                      className="ls-area"
                      rows={3}
                      maxLength={500}
                      value={question}
                      disabled={loading}
                      tabIndex={qOpen ? 0 : -1}
                      aria-label="Specific question"
                      placeholder="Ask something specific about this topic..."
                      onChange={(e) => setQuestion(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {error && <div role="alert" className="ls-err">{error}</div>}

              <div className="ls-bar">
                <span className="ls-hint">Press Enter in the topic box to start</span>
                <button type="button" className="ls-go" disabled={!canRun} onClick={handleGenerate}>
                  {loading ? (
                    <>
                      <span className="ls-spin" /> Creating
                    </>
                  ) : (
                    <>
                      Generate lesson
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {loading && <Composing />}

        {result && (
          <div ref={resultRef}>
            <ResultView key={result.id} lesson={result} onReset={reset} />
          </div>
        )}

        {!result && !loading && (
          <div className="ls-info">
            <h3>Learning in your mother tongue matters.</h3>
            <p>
              VEdu uses AI to simplify educational concepts and present them in a language you understand, helping make learning more accessible for students everywhere.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}