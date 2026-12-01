// "use client";

// import { useState } from "react";
// import { LANGUAGES, type LangCode } from "@/lib/languages";
// import { trackEvent } from "@/lib/tracker";
// import QuizCard, { type QuizQuestion } from "@/components/QuizCard";

// export default function QuizPage() {
//   const [language, setLanguage] = useState<LangCode>("en");
//   const [grade, setGrade] = useState(5);
//   const [topic, setTopic] = useState("");
//   const [count, setCount] = useState(5);

//   const [questions, setQuestions] = useState<QuizQuestion[]>([]);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
//   const [score, setScore] = useState(0);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [finished, setFinished] = useState(false);

//   async function startQuiz() {
//     if (!topic.trim()) {
//       setError("Please enter a topic.");
//       return;
//     }

//     setLoading(true);
//     setError("");

//     try {
//       const response = await fetch("/api/quiz", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           topic: topic.trim(),
//           grade,
//           language,
//           count,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Unable to generate quiz.");
//       }

//       if (
//         !Array.isArray(data.questions) ||
//         data.questions.length === 0 ||
//         data.questions.some(
//           (q: QuizQuestion) =>
//             typeof q.q !== "string" ||
//             !Array.isArray(q.options) ||
//             q.options.length !== 4 ||
//             !Number.isInteger(q.answerIndex) ||
//             q.answerIndex < 0 ||
//             q.answerIndex > 3 ||
//             typeof q.explanation !== "string"
//         )
//       ) {
//         throw new Error("The generated quiz has an invalid format.");
//       }

//       setQuestions(data.questions);
//       setCurrentQuestion(0);
//       setSelectedIndex(null);
//       setScore(0);
//       setFinished(false);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   function handleAnswer(index: number) {
//     if (selectedIndex !== null) return;

//     setSelectedIndex(index);

//     if (index === questions[currentQuestion].answerIndex) {
//       setScore((previous) => previous + 1);
//     }
//   }

//   function handleNext() {
//     if (currentQuestion === questions.length - 1) {
//       setFinished(true);

//       const finalScore =
//         score +
//         (selectedIndex === questions[currentQuestion].answerIndex ? 0 : 0);

//       trackEvent({
//         type: "quiz",
//         language,
//         topic,
//         score: finalScore,
//         total: questions.length,
//         ts: Date.now(),
//       });

//       return;
//     }

//     setCurrentQuestion((previous) => previous + 1);
//     setSelectedIndex(null);
//   }

//   function retryQuiz() {
//     setQuestions([]);
//     setCurrentQuestion(0);
//     setSelectedIndex(null);
//     setScore(0);
//     setFinished(false);
//     setError("");
//   }

//   const percentage =
//     questions.length > 0
//       ? Math.round((score / questions.length) * 100)
//       : 0;

//   return (
//     <main className="min-h-screen bg-[#0b0e14] px-4 py-12 text-white sm:px-8">

//       <div className="mx-auto max-w-3xl">

//         <div className="mb-10 text-center">
//           <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
//             VERNACULAR EDUCATION
//           </span>

//           <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
//             Knowledge Quiz
//           </h1>

//           <p className="mt-4 text-gray-400">
//             Test your knowledge and learn in your mother tongue.
//           </p>
//         </div>

//         {questions.length === 0 && (
//           <div className="rounded-2xl border border-white/10 bg-[#151923] p-6 sm:p-8">

//             <h2 className="mb-6 text-xl font-semibold">
//               Configure Your Quiz
//             </h2>

//             <div className="space-y-6">

//               <div>
//                 <label className="mb-2 block text-sm text-gray-400">
//                   Learning Language
//                 </label>

//                 <select
//                   value={language}
//                   onChange={(e) =>
//                     setLanguage(e.target.value as LangCode)
//                   }
//                   className="w-full rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-white outline-none focus:border-blue-500"
//                 >
//                   {LANGUAGES.map((lang) => (
//                     <option key={lang.code} value={lang.code}>
//                       {lang.name} ({lang.native})
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm text-gray-400">
//                   Grade
//                 </label>

//                 <select
//                   value={grade}
//                   onChange={(e) => setGrade(Number(e.target.value))}
//                   className="w-full rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-white outline-none focus:border-blue-500"
//                 >
//                   {Array.from({ length: 12 }, (_, i) => i + 1).map(
//                     (g) => (
//                       <option key={g} value={g}>
//                         Grade {g}
//                       </option>
//                     )
//                   )}
//                 </select>
//               </div>

//               <div>
//                 <label className="mb-2 block text-sm text-gray-400">
//                   Quiz Topic
//                 </label>

//                 <input
//                   type="text"
//                   value={topic}
//                   onChange={(e) => setTopic(e.target.value)}
//                   placeholder="e.g. Mathematics, Science, History..."
//                   className="w-full rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="mb-3 block text-sm text-gray-400">
//                   Number of Questions
//                 </label>

//                 <div className="grid grid-cols-2 gap-4">
//                   {[5, 10].map((number) => (
//                     <button
//                       key={number}
//                       type="button"
//                       onClick={() => setCount(number)}
//                       className={`rounded-xl border p-4 font-semibold transition ${
//                         count === number
//                           ? "border-blue-500 bg-blue-500/10 text-blue-400"
//                           : "border-white/10 bg-white/5 text-gray-400 hover:border-white/30"
//                       }`}
//                     >
//                       {number} Questions
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {error && (
//                 <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
//                   {error}
//                 </p>
//               )}

//               <button
//                 type="button"
//                 onClick={startQuiz}
//                 disabled={loading}
//                 className="w-full rounded-xl bg-blue-600 p-4 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {loading ? "Generating Your Quiz..." : "Start Quiz →"}
//               </button>

//             </div>
//           </div>
//         )}

//         {questions.length > 0 && !finished && (
//           <QuizCard
//             question={questions[currentQuestion]}
//             questionNumber={currentQuestion + 1}
//             totalQuestions={questions.length}
//             selectedIndex={selectedIndex}
//             onAnswer={handleAnswer}
//             onNext={handleNext}
//           />
//         )}

//         {finished && (
//           <div className="rounded-2xl border border-white/10 bg-[#151923] p-8 text-center sm:p-12">

//             <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-blue-500/30 bg-blue-500/10 text-3xl font-bold text-blue-400">
//               {percentage}%
//             </div>

//             <h2 className="mt-7 text-3xl font-bold">
//               {percentage >= 80
//                 ? "Excellent Work!"
//                 : percentage >= 50
//                   ? "Good Effort!"
//                   : "Keep Learning!"}
//             </h2>

//             <p className="mt-3 text-gray-400">
//               You have completed your quiz on {topic}.
//             </p>

//             <div className="my-8 grid grid-cols-2 gap-4">
//               <div className="rounded-xl bg-white/5 p-5">
//                 <p className="text-sm text-gray-400">Your Score</p>
//                 <p className="mt-2 text-3xl font-bold text-green-400">
//                   {score}/{questions.length}
//                 </p>
//               </div>

//               <div className="rounded-xl bg-white/5 p-5">
//                 <p className="text-sm text-gray-400">Accuracy</p>
//                 <p className="mt-2 text-3xl font-bold text-blue-400">
//                   {percentage}%
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={retryQuiz}
//               className="w-full rounded-xl bg-blue-600 p-4 font-semibold transition hover:bg-blue-500"
//             >
//               Try Another Quiz ↻
//             </button>

//           </div>
//         )}

//       </div>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LANGUAGES, type LangCode } from "@/lib/languages";
import { trackEvent } from "@/lib/tracker";

/* ───────────── Types & constants ───────────── */
interface QuizQuestion {
  q: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const TOPIC_IDEAS = ["Fractions", "The solar system", "Indian history", "Photosynthesis", "Grammar"];
const LETTERS = ["A", "B", "C", "D"];
const RING = 2 * Math.PI * 52;

/* ───────────── Hooks ───────────── */
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Types and deletes example topics, for use as an animated placeholder. */
function useTypewriter(words: string[], on: boolean) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (!on) return;
    if (reduced()) {
      setText(words[0]);
      return;
    }
    let w = 0, i = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[w];
      if (!del) {
        i++;
        setText(word.slice(0, i));
        if (i === word.length) {
          del = true;
          t = setTimeout(tick, 1400);
          return;
        }
      } else {
        i--;
        setText(word.slice(0, i));
        if (i === 0) {
          del = false;
          w = (w + 1) % words.length;
        }
      }
      t = setTimeout(tick, del ? 35 : 80);
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  return text;
}

function useCountUp(target: number, ms = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduced()) return setV(target);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

const streakOf = (r: boolean[]) => {
  let s = 0;
  for (let i = r.length - 1; i >= 0 && r[i]; i--) s++;
  return s;
};
const bestStreak = (r: boolean[]) => {
  let best = 0, cur = 0;
  r.forEach((x) => (best = Math.max(best, (cur = x ? cur + 1 : 0))));
  return best;
};

/* ───────────── Constellation language picker ───────────── */
function Constellation({ value, onChange }: { value: LangCode; onChange: (c: LangCode) => void }) {
  const n = LANGUAGES.length;
  const pts = LANGUAGES.map((_, i) => ({
    x: 9 + (i * 82) / Math.max(1, n - 1),
    y: 50 + Math.sin(i * 1.75 + 0.6) * 27,
  }));
  const sel = Math.max(0, LANGUAGES.findIndex((l) => l.code === value));
  const links: [number, number][] = [];
  for (let i = 0; i < n - 1; i++) links.push([i, i + 1]);
  for (let i = 0; i < n - 2; i += 2) links.push([i, i + 2]);

  const spot = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div className="qz-sky" onMouseMove={spot} role="radiogroup" aria-label="Quiz language">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} data-hot={a === sel || b === sel || undefined} />
        ))}
      </svg>
      {LANGUAGES.map((l, i) => (
        <button
          key={l.code}
          type="button"
          role="radio"
          aria-checked={i === sel}
          aria-label={l.name}
          lang={l.code}
          className="qz-star"
          style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%`, "--d": (i * 0.37) % 3 } as React.CSSProperties}
          onClick={() => onChange(l.code)}
        >
          <i />
          <span>{l.native}</span>
        </button>
      ))}
      <p className="qz-skycap">
        Quiz in <b>{LANGUAGES[sel].name}</b>
      </p>
    </div>
  );
}

/* ───────────── Question view ───────────── */
function QuestionView(props: {
  question: QuizQuestion;
  n: number;
  total: number;
  selected: number | null;
  results: boolean[];
  onAnswer: (i: number) => void;
  onNext: () => void;
}) {
  const { question, n, total, selected, results, onAnswer, onNext } = props;
  const answered = selected !== null;
  const streak = streakOf(results);

  // Keyboard: 1-4 or A-D to answer, Enter to continue
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const idx = "1234".includes(k) && k ? Number(k) - 1 : "abcd".indexOf(k);
      if (!answered && idx >= 0 && idx < 4 && k.length === 1) onAnswer(idx);
      else if (answered && (e.key === "Enter" || e.key === "ArrowRight")) onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answered, onAnswer, onNext]);

  return (
    <div className="qz-qcard" key={n}>
      <div className="qz-segs" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} data-s={i < results.length ? (results[i] ? "ok" : "no") : i === n - 1 ? "now" : undefined} />
        ))}
      </div>
      <div className="qz-qmeta">
        <span>Question {n} of {total}</span>
        {streak >= 2 && <em key={streak} className="qz-streak">{streak} in a row</em>}
      </div>

      <h2 className="qz-q">{question.q}</h2>

      <div className="qz-opts" role="group" aria-label="Answers">
        {question.options.map((opt, i) => {
          const state = !answered ? undefined : i === question.answerIndex ? "right" : i === selected ? "wrong" : "dim";
          return (
            <button key={i} type="button" className="qz-opt" data-state={state} disabled={answered} onClick={() => onAnswer(i)}>
              <kbd>{LETTERS[i]}</kbd>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="qz-exp" data-open={answered || undefined}>
        <div>
          <p className="qz-expin">
            <b>{selected === question.answerIndex ? "Correct. " : "Not quite. "}</b>
            {question.explanation}
          </p>
        </div>
      </div>

      <div className="qz-bar">
        <span className="qz-hint">{answered ? "Press Enter to continue" : "Tap an answer, or press 1 to 4"}</span>
        <button type="button" className="qz-go" disabled={!answered} onClick={onNext}>
          {n === total ? "See results" : "Next question"}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
    </div>
  );
}

/* ───────────── Result view ───────────── */
function ResultView({ topic, score, total, results, onRetry }: { topic: string; score: number; total: number; results: boolean[]; onRetry: () => void }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const shown = useCountUp(pct);
  const [fill, setFill] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFill(pct / 100), 120);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <div className="qz-qcard qz-result">
      {pct >= 80 && (
        <div className="qz-burst" aria-hidden="true">
          {Array.from({ length: 28 }, (_, k) => {
            const a = (k / 28) * Math.PI * 2;
            const d = 90 + (k % 4) * 22;
            return <i key={k} style={{ "--x": `${Math.cos(a) * d}px`, "--y": `${Math.sin(a) * d}px` } as React.CSSProperties} />;
          })}
        </div>
      )}
      <div className="qz-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <linearGradient id="qzg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8ab4ff" />
              <stop offset="1" stopColor="#c58af9" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="6" />
          <circle cx="60" cy="60" r="52" fill="none" stroke="url(#qzg)" strokeWidth="6" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - fill)} transform="rotate(-90 60 60)" style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)" }} />
        </svg>
        <b>{shown}<small>%</small></b>
      </div>

      <h2 className="qz-rtitle">{pct >= 80 ? "Excellent work." : pct >= 50 ? "Good effort." : "Keep learning."}</h2>
      <p className="qz-rsub">You have completed your quiz on {topic}.</p>

      <div className="qz-recap" aria-hidden="true">
        {results.map((r, i) => <span key={i} data-s={r ? "ok" : "no"} style={{ animationDelay: `${i * 60}ms` }} />)}
      </div>

      <div className="qz-stats">
        <div><span>Score</span><b>{score}/{total}</b></div>
        <div><span>Accuracy</span><b>{pct}%</b></div>
        <div><span>Best streak</span><b>{bestStreak(results)}</b></div>
      </div>

      <button type="button" className="qz-go qz-wide" onClick={onRetry}>
        Try another quiz
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4.5h4.5" /></svg>
      </button>
    </div>
  );
}

/* ───────────── Styles ───────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');
.qz-page { --bg:#000; --panel:#08080a; --fg:#f1f1ef; --dim:#8b8b92; --line:rgba(255,255,255,.09); --a1:#8ab4ff; --a2:#c58af9; --bad:#ff9a9a; --out:cubic-bezier(.16,1,.3,1);
  position:relative; min-height:100svh; overflow-x:clip; background:var(--bg); color:var(--fg); color-scheme:dark; font-weight:300; -webkit-font-smoothing:antialiased;
  font-family:"Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada",system-ui,sans-serif; }
.qz-page:before { content:""; position:absolute; inset:0 0 auto 0; height:520px; pointer-events:none; background:radial-gradient(ellipse 50% 60% at 50% 0%, rgba(138,180,255,.09), transparent 70%); }
.qz-page *, .qz-page *:before, .qz-page *:after { box-sizing:border-box; }
.qz-page button { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
.qz-page ::selection { background:rgba(138,180,255,.35); }
.qz-page :focus-visible { outline:2px solid var(--a1); outline-offset:3px; }
.qz-top { position:absolute; inset:0 0 auto 0; z-index:2; padding:26px 28px; font-size:13px; }
.qz-back { color:var(--dim); text-decoration:none; transition:color .3s; } .qz-back:hover { color:var(--fg); }
.qz-wrap { position:relative; width:min(860px, calc(100% - 40px)); margin:0 auto; padding:clamp(88px, 13vh, 128px) 0 72px; }
.qz-hero { margin-bottom:clamp(28px, 5vh, 48px); text-align:center; animation:qz-rise .9s var(--out) both; }
.qz-title { margin:0; font-size:clamp(2.2rem, 5.4vw, 4.2rem); font-weight:300; line-height:1.08; letter-spacing:-.04em; background:linear-gradient(180deg,#fff 25%,#8a8a94); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
.qz-sub { max-width:46ch; margin:16px auto 0; font-size:15px; line-height:1.6; color:var(--dim); }
@keyframes qz-rise { from { opacity:0; transform:translateY(16px); } }
.qz-card, .qz-qcard { position:relative; padding:clamp(20px, 3vw, 40px); border:1px solid var(--line); border-radius:28px; background:var(--panel); animation:qz-rise .8s .1s var(--out) both; }
.qz-card[data-disabled] .qz-body { opacity:.5; pointer-events:none; }
.qz-label { display:block; margin-bottom:14px; font-size:12.5px; color:var(--dim); }

/* topic bar with typewriter */
.qz-topic { position:relative; display:flex; align-items:center; gap:14px; padding:0 22px; height:66px; border:1px solid var(--line); border-radius:99px; background:rgba(255,255,255,.02); transition:border-color .4s, box-shadow .4s; }
.qz-topic:focus-within { border-color:rgba(138,180,255,.55); box-shadow:0 0 0 6px rgba(138,180,255,.07); }
.qz-topic svg { flex:none; width:19px; height:19px; color:var(--dim); }
.qz-topic input { flex:1; min-width:0; height:100%; border:0; outline:0; background:none; font:inherit; font-size:clamp(1.05rem, 2vw, 1.3rem); color:var(--fg); }
.qz-type { position:absolute; left:55px; top:50%; transform:translateY(-50%); font-size:clamp(1.05rem, 2vw, 1.3rem); color:#55555c; pointer-events:none; white-space:nowrap; }
.qz-type:after { content:""; display:inline-block; width:1.5px; height:1.1em; margin-left:2px; vertical-align:-.15em; background:var(--a1); animation:qz-blink 1s steps(1) infinite; }
@keyframes qz-blink { 50% { opacity:0; } }

.qz-grid { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr); gap:clamp(24px, 4vw, 56px); margin-top:32px; }

/* constellation */
.qz-sky { position:relative; aspect-ratio:2 / 1.12; overflow:hidden; border:1px solid var(--line); border-radius:20px; background:#050506; }
.qz-sky:before { content:""; position:absolute; inset:0; pointer-events:none; background:radial-gradient(220px circle at var(--mx,50%) var(--my,50%), rgba(138,180,255,.12), transparent 70%); opacity:0; transition:opacity .4s; }
.qz-sky:hover:before { opacity:1; }
.qz-sky svg { position:absolute; inset:0; width:100%; height:100%; }
.qz-sky line { stroke:rgba(255,255,255,.1); stroke-width:1; vector-effect:non-scaling-stroke; transition:stroke .5s; }
.qz-sky line[data-hot] { stroke:rgba(138,180,255,.55); }
.qz-star { position:absolute; display:flex; flex-direction:column; align-items:center; gap:7px; transform:translate(-50%,-11px); padding:4px; font-size:11.5px; font-weight:400; color:var(--dim); transition:color .3s; }
.qz-star i { position:relative; display:block; width:9px; height:9px; border-radius:50%; background:var(--fg); animation:qz-tw 3s ease-in-out infinite; animation-delay:calc(var(--d) * 1s); transition:transform .5s var(--out), background .4s; }
.qz-star:hover { color:var(--fg); } .qz-star:hover i { transform:scale(1.7); }
.qz-star[aria-checked="true"] { color:var(--fg); }
.qz-star[aria-checked="true"] i { width:13px; height:13px; margin:-2px 0; background:linear-gradient(135deg, var(--a1), var(--a2)); animation:none; box-shadow:0 0 18px rgba(138,180,255,.7); }
.qz-star[aria-checked="true"] i:after { content:""; position:absolute; inset:-8px; border:1px solid rgba(138,180,255,.5); border-radius:50%; animation:qz-ping 1.8s ease-out infinite; }
@keyframes qz-tw { 50% { opacity:.3; } }
@keyframes qz-ping { from { transform:scale(.6); opacity:1; } to { transform:scale(1.6); opacity:0; } }
.qz-skycap { position:absolute; left:14px; bottom:10px; margin:0; font-size:12px; color:var(--dim); }
.qz-skycap b { font-weight:400; color:var(--fg); }

/* grade stickers */
.qz-badges { display:grid; grid-template-columns:repeat(6, 1fr); gap:8px; }
.qz-badge { aspect-ratio:1; display:grid; place-items:center; border:1px solid var(--line); border-radius:50%; font-size:14px; font-weight:400; color:var(--dim); transform:rotate(var(--r)); transition:transform .5s var(--out), color .3s, border-color .3s; }
.qz-badge:hover { color:var(--fg); border-color:rgba(255,255,255,.3); transform:rotate(0) scale(1.14); }
.qz-badge[aria-checked="true"] { border-color:transparent; background:linear-gradient(135deg, var(--a1), var(--a2)); color:#000; animation:qz-pop .5s var(--out); }
@keyframes qz-pop { 40% { transform:rotate(0) scale(1.28); } }

/* count switch */
.qz-seg { position:relative; display:grid; grid-template-columns:1fr 1fr; margin-top:30px; padding:4px; border:1px solid var(--line); border-radius:99px; }
.qz-thumb { position:absolute; top:4px; bottom:4px; left:4px; width:calc(50% - 4px); border-radius:99px; background:var(--fg); transition:transform .55s cubic-bezier(.34,1.3,.5,1); }
.qz-seg[data-v="1"] .qz-thumb { transform:translateX(100%); }
.qz-seg button { position:relative; z-index:1; height:40px; font-size:13.5px; font-weight:400; color:var(--dim); transition:color .35s; }
.qz-seg button[aria-pressed="true"] { color:#000; }

.qz-err { margin-top:24px; padding:12px 16px; border:1px solid rgba(255,138,138,.25); border-radius:14px; background:rgba(255,138,138,.06); font-size:14px; color:#ffa8a8; }
.qz-bar { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-top:28px; padding-top:22px; border-top:1px solid var(--line); }
.qz-hint { font-size:12.5px; color:var(--dim); }
.qz-go { position:relative; isolation:isolate; overflow:hidden; display:inline-flex; align-items:center; justify-content:center; gap:14px; height:50px; padding:0 24px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; transition:transform .3s var(--out); }
.qz-go:before { content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(100deg,var(--a1),var(--a2)); transform:translateY(101%); border-radius:50% 50% 0 0 / 100% 100% 0 0; transition:transform .55s var(--out), border-radius .55s var(--out); }
.qz-go:hover:not(:disabled):before { transform:none; border-radius:0; }
.qz-go:active:not(:disabled) { transform:scale(.97); }
.qz-go svg { width:16px; height:16px; transition:transform .5s var(--out); }
.qz-go:hover:not(:disabled) svg { transform:translateX(4px); }
.qz-go:disabled { opacity:.35; cursor:not-allowed; }
.qz-wide { width:100%; margin-top:30px; }
.qz-spin { width:15px; height:15px; border:2px solid rgba(0,0,0,.2); border-top-color:#000; border-radius:50%; animation:qz-turn .7s linear infinite; }
@keyframes qz-turn { to { transform:rotate(360deg); } }

/* question */
.qz-qcard { animation:qz-slide .6s var(--out) both; }
@keyframes qz-slide { from { opacity:0; transform:translateX(28px); } }
.qz-segs { display:flex; gap:5px; }
.qz-segs span { flex:1; height:4px; border-radius:4px; background:var(--line); transition:background .5s; }
.qz-segs span[data-s="now"] { background:rgba(255,255,255,.35); }
.qz-segs span[data-s="ok"], .qz-recap span[data-s="ok"] { background:linear-gradient(90deg, var(--a1), var(--a2)); }
.qz-segs span[data-s="no"], .qz-recap span[data-s="no"] { background:rgba(255,154,154,.45); }
.qz-qmeta { display:flex; align-items:center; justify-content:space-between; min-height:28px; margin-top:16px; font-size:12.5px; color:var(--dim); }
.qz-streak { padding:3px 12px; border:1px solid rgba(138,180,255,.4); border-radius:99px; font-style:normal; font-size:12px; color:var(--fg); animation:qz-pop2 .5s var(--out); }
@keyframes qz-pop2 { from { transform:scale(.6); opacity:0; } }
.qz-q { margin:20px 0 28px; font-size:clamp(1.4rem, 2.8vw, 2.1rem); font-weight:300; line-height:1.3; letter-spacing:-.025em; overflow-wrap:anywhere; }
.qz-opts { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.qz-opt { display:flex; align-items:flex-start; gap:14px; padding:16px 18px; border:1px solid var(--line); border-radius:18px; background:rgba(255,255,255,.015); text-align:left; font-size:15.5px; line-height:1.55; color:var(--fg); transition:border-color .3s, background .3s, opacity .4s, transform .4s var(--out); }
.qz-opt kbd { flex:none; display:grid; place-items:center; width:26px; height:26px; border:1px solid var(--line); border-radius:8px; font:inherit; font-size:12px; font-weight:400; color:var(--dim); transition:background .3s, color .3s, border-color .3s; }
.qz-opt:hover:not(:disabled) { border-color:rgba(255,255,255,.3); transform:translateY(-2px); }
.qz-opt:disabled { cursor:default; }
.qz-opt[data-state="dim"] { opacity:.4; }
.qz-opt[data-state="right"] { border-color:rgba(138,180,255,.65); background:rgba(138,180,255,.07); animation:qz-glow .7s var(--out); }
.qz-opt[data-state="right"] kbd { border-color:transparent; background:linear-gradient(135deg, var(--a1), var(--a2)); color:#000; }
.qz-opt[data-state="wrong"] { border-color:rgba(255,154,154,.55); background:rgba(255,154,154,.06); animation:qz-shake .45s; }
.qz-opt[data-state="wrong"] kbd { border-color:transparent; background:var(--bad); color:#000; }
@keyframes qz-glow { from { box-shadow:0 0 0 0 rgba(138,180,255,.5); } to { box-shadow:0 0 0 14px rgba(138,180,255,0); } }
@keyframes qz-shake { 20%, 60% { transform:translateX(-6px); } 40%, 80% { transform:translateX(6px); } }
.qz-exp { display:grid; grid-template-rows:0fr; transition:grid-template-rows .55s var(--out); }
.qz-exp[data-open] { grid-template-rows:1fr; }
.qz-exp > div { overflow:hidden; }
.qz-expin { margin:18px 0 0; padding:16px 20px; border-left:2px solid var(--a1); border-radius:0 14px 14px 0; background:rgba(255,255,255,.025); font-size:15px; line-height:1.75; color:#cfcfd2; }
.qz-expin b { font-weight:500; color:var(--fg); }

/* result */
.qz-result { text-align:center; overflow:hidden; }
.qz-ring { position:relative; width:150px; height:150px; margin:0 auto; }
.qz-ring svg { width:100%; height:100%; }
.qz-ring b { position:absolute; inset:0; display:grid; place-items:center; font-size:2.6rem; font-weight:300; letter-spacing:-.04em; }
.qz-ring small { font-size:1.1rem; color:var(--dim); margin-left:2px; align-self:end; }
.qz-ring b { display:flex; align-items:center; justify-content:center; }
.qz-rtitle { margin:28px 0 0; font-size:clamp(1.8rem, 3.4vw, 2.6rem); font-weight:300; letter-spacing:-.035em; }
.qz-rsub { margin:10px 0 0; font-size:15px; color:var(--dim); }
.qz-recap { display:flex; justify-content:center; gap:5px; max-width:360px; margin:26px auto 0; }
.qz-recap span { flex:1; height:4px; border-radius:4px; animation:qz-pop2 .5s var(--out) both; }
.qz-stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; margin-top:28px; }
.qz-stats div { padding:18px 10px; border:1px solid var(--line); border-radius:18px; }
.qz-stats span { display:block; font-size:12px; color:var(--dim); }
.qz-stats b { display:block; margin-top:6px; font-size:1.7rem; font-weight:300; letter-spacing:-.03em; }
.qz-burst { position:absolute; left:50%; top:110px; pointer-events:none; }
.qz-burst i { position:absolute; width:6px; height:6px; margin:-3px; border-radius:50%; background:var(--fg); animation:qz-fly 1.2s var(--out) .3s both; }
.qz-burst i:nth-child(even) { background:var(--a1); } .qz-burst i:nth-child(3n) { background:var(--a2); }
@keyframes qz-fly { from { transform:translate(0,0) scale(1); opacity:1; } to { transform:translate(var(--x), var(--y)) scale(.2); opacity:0; } }

@media (max-width:760px) {
  .qz-grid { grid-template-columns:1fr; }
  .qz-opts { grid-template-columns:1fr; }
}
@media (max-width:520px) { .qz-hint { display:none; } .qz-bar .qz-go { width:100%; } .qz-stats b { font-size:1.4rem; } }
@media (prefers-reduced-motion:reduce) {
  .qz-page *, .qz-page *:before, .qz-page *:after { animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; }
}
`;

/* ───────────── Page ───────────── */
export default function QuizPage() {
  const [language, setLanguage] = useState<LangCode>("en");
  const [grade, setGrade] = useState(5);
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(5);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);

  const typed = useTypewriter(TOPIC_IDEAS, !topic && !loading);

  async function startQuiz() {
    if (!topic.trim()) {
      setError("Please enter a topic.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), grade, language, count }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate quiz.");
      }

      if (
        !Array.isArray(data.questions) ||
        data.questions.length === 0 ||
        data.questions.some(
          (q: QuizQuestion) =>
            typeof q.q !== "string" ||
            !Array.isArray(q.options) ||
            q.options.length !== 4 ||
            !Number.isInteger(q.answerIndex) ||
            q.answerIndex < 0 ||
            q.answerIndex > 3 ||
            typeof q.explanation !== "string"
        )
      ) {
        throw new Error("The generated quiz has an invalid format.");
      }

      setQuestions(data.questions);
      setCurrentQuestion(0);
      setSelectedIndex(null);
      setScore(0);
      setResults([]);
      setFinished(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleAnswer(index: number) {
    if (selectedIndex !== null) return;
    setSelectedIndex(index);
    const correct = index === questions[currentQuestion].answerIndex;
    setResults((r) => [...r, correct]);
    if (correct) setScore((previous) => previous + 1);
  }

  function handleNext() {
    if (currentQuestion === questions.length - 1) {
      setFinished(true);
      trackEvent({
        type: "quiz",
        language,
        topic,
        score,
        total: questions.length,
        ts: Date.now(),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setCurrentQuestion((previous) => previous + 1);
    setSelectedIndex(null);
  }

  function retryQuiz() {
    setQuestions([]);
    setCurrentQuestion(0);
    setSelectedIndex(null);
    setScore(0);
    setResults([]);
    setFinished(false);
    setError("");
  }

  const playing = questions.length > 0 && !finished;

  return (
    <main className="qz-page">
      <style>{CSS}</style>

      <header className="qz-top">
        <Link href="/" className="qz-back">← Back to home</Link>
      </header>

      <div className="qz-wrap">
        {questions.length === 0 && (
          <div className="qz-hero">
            <h1 className="qz-title">Test what you know.</h1>
            <p className="qz-sub">Pick a topic and a language, answer, learn, and watch your streak grow.</p>
          </div>
        )}

        {questions.length === 0 && (
          <section className="qz-card" data-disabled={loading || undefined}>
            <div className="qz-body">
              <label htmlFor="quiz-topic" className="qz-label">Quiz topic</label>
              <div className="qz-topic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
                {!topic && <span className="qz-type" aria-hidden="true">{typed}</span>}
                <input
                  id="quiz-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => {
                    setTopic(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) startQuiz();
                  }}
                />
              </div>

              <div className="qz-grid">
                <div>
                  <span className="qz-label">Learning language</span>
                  <Constellation value={language} onChange={setLanguage} />
                </div>
                <div>
                  <span className="qz-label">Grade</span>
                  <div className="qz-badges" role="radiogroup" aria-label="Grade">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                      <button
                        key={g}
                        type="button"
                        role="radio"
                        aria-checked={g === grade}
                        aria-label={`Grade ${g}`}
                        className="qz-badge"
                        style={{ "--r": `${((g % 3) - 1) * 7}deg` } as React.CSSProperties}
                        onClick={() => setGrade(g)}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="qz-seg" data-v={count === 10 ? 1 : 0} role="group" aria-label="Number of questions">
                    <span className="qz-thumb" />
                    {[5, 10].map((num) => (
                      <button key={num} type="button" aria-pressed={count === num} onClick={() => setCount(num)}>
                        {num} questions
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {error && <div role="alert" className="qz-err">{error}</div>}

            <div className="qz-bar">
              <span className="qz-hint">Press Enter in the topic bar to start</span>
              <button type="button" className="qz-go" onClick={startQuiz} disabled={loading || !topic.trim()}>
                {loading ? (
                  <>
                    <span className="qz-spin" /> Generating
                  </>
                ) : (
                  <>
                    Start quiz
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </>
                )}
              </button>
            </div>
          </section>
        )}

        {playing && (
          <QuestionView
            question={questions[currentQuestion]}
            n={currentQuestion + 1}
            total={questions.length}
            selected={selectedIndex}
            results={results}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        )}

        {finished && <ResultView topic={topic} score={score} total={questions.length} results={results} onRetry={retryQuiz} />}
      </div>
    </main>
  );
}