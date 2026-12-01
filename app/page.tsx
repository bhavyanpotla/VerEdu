// import Link from "next/link";

// const features = [
//   {
//     number: "01",
//     title: "Real-Time Translation",
//     description:
//       "Translate sentences and everyday conversations between eight Indian and international languages.",
//     icon: "文",
//     href: "/translate",
//     color: "bg-blue-50 text-blue-700",
//   },
//   {
//     number: "02",
//     title: "AI-Powered Lessons",
//     description:
//       "Understand difficult academic concepts through personalized explanations in your mother tongue.",
//     icon: "✦",
//     href: "/lesson",
//     color: "bg-purple-50 text-purple-700",
//   },
//   {
//     number: "03",
//     title: "Interactive Quizzes",
//     description:
//       "Test your understanding with AI-generated questions, explanations, and instant feedback.",
//     icon: "◎",
//     href: "/quiz",
//     color: "bg-emerald-50 text-emerald-700",
//   },
//   {
//     number: "04",
//     title: "Virtual Classroom",
//     description:
//       "Experience multilingual learning with accessible classroom-based educational activities.",
//     icon: "▤",
//     href: "/classroom",
//     color: "bg-orange-50 text-orange-700",
//   },
//   {
//     number: "05",
//     title: "PDF Learning",
//     description:
//       "Work with educational documents and make learning resources more accessible across languages.",
//     icon: "▧",
//     href: "/pdf",
//     color: "bg-pink-50 text-pink-700",
//   },
//   {
//     number: "06",
//     title: "Learning Dashboard",
//     description:
//       "Track your learning activities, monitor progress, and understand your educational journey.",
//     icon: "↗",
//     href: "/dashboard",
//     color: "bg-indigo-50 text-indigo-700",
//   },
// ];

// const languages = [
//   { native: "English", code: "EN" },
//   { native: "हिन्दी", code: "HI" },
//   { native: "বাংলা", code: "BN" },
//   { native: "मराठी", code: "MR" },
//   { native: "తెలుగు", code: "TE" },
//   { native: "தமிழ்", code: "TA" },
//   { native: "ગુજરાતી", code: "GU" },
//   { native: "ಕನ್ನಡ", code: "KN" },
// ];

// export default function Home() {
//   return (
//     <div className="overflow-hidden">
//       {/* Hero Section */}
//       <section className="relative bg-slate-950 text-white">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.25),_transparent_55%)]" />

//         <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
//           <div>
//             <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-indigo-300">
//               <span className="h-2 w-2 rounded-full bg-green-400" />
//               EDUCATION WITHOUT LANGUAGE BARRIERS
//             </div>

//             <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//               Your Language.
//               <br />
//               Your Learning.
//               <br />
//               <span className="text-indigo-400">Your Future.</span>
//             </h1>

//             <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
//               Every student deserves to learn in the language they understand
//               best. Discover a smarter way to learn, communicate, and grow
//               through the power of AI and multilingual education.
//             </p>

//             <div className="mt-9 flex flex-wrap gap-4">
//               <Link
//                 href="/lesson"
//                 className="rounded-xl bg-indigo-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500"
//               >
//                 Start Learning →
//               </Link>

//               <Link
//                 href="/translate"
//                 className="rounded-xl border border-slate-600 px-7 py-4 text-sm font-bold text-white transition hover:border-indigo-400 hover:bg-white/5"
//               >
//                 Explore Translation
//               </Link>
//             </div>

//             <div className="mt-12 flex flex-wrap gap-8 border-t border-slate-800 pt-8">
//               <div>
//                 <p className="text-3xl font-extrabold">08</p>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Supported Languages
//                 </p>
//               </div>

//               <div>
//                 <p className="text-3xl font-extrabold">AI</p>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Intelligent Learning
//                 </p>
//               </div>

//               <div>
//                 <p className="text-3xl font-extrabold">24/7</p>
//                 <p className="mt-1 text-xs text-slate-400">
//                   Learning Access
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Language Visualization */}
//           <div className="relative mx-auto w-full max-w-lg">
//             <div className="absolute -inset-10 rounded-full bg-indigo-600/20 blur-3xl" />

//             <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur-xl sm:p-10">
//               <div className="flex items-center justify-between border-b border-white/10 pb-5">
//                 <div>
//                   <p className="text-sm font-bold">Language Universe</p>
//                   <p className="mt-1 text-xs text-slate-400">
//                     One platform. Eight languages.
//                   </p>
//                 </div>

//                 <span className="rounded-lg bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-400">
//                   ACTIVE
//                 </span>
//               </div>

//               <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
//                 {languages.map((language, index) => (
//                   <div
//                     key={language.code}
//                     className={`rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center transition hover:-translate-y-1 hover:border-indigo-400/50 ${
//                       index === 0 ? "border-indigo-400/50 bg-indigo-500/10" : ""
//                     }`}
//                   >
//                     <p className="text-2xl font-bold text-white">
//                       {language.native}
//                     </p>
//                     <p className="mt-2 text-[10px] font-semibold tracking-widest text-slate-400">
//                       {language.code}
//                     </p>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-7 rounded-2xl border border-indigo-400/20 bg-indigo-500/10 p-5">
//                 <div className="flex items-center justify-between">
//                   <span className="text-xs font-semibold text-indigo-300">
//                     THE POWER OF MOTHER TONGUE
//                   </span>
//                   <span className="text-lg text-indigo-300">✦</span>
//                 </div>

//                 <p className="mt-3 text-xl font-bold">
//                   Learn better. Understand deeper.
//                 </p>

//                 <p className="mt-2 text-sm leading-6 text-slate-400">
//                   Breaking language barriers to make quality education
//                   accessible to everyone.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
//         <div className="mx-auto mb-14 max-w-2xl text-center">
//           <span className="text-xs font-bold tracking-[0.2em] text-indigo-600">
//             WHAT WE OFFER
//           </span>

//           <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
//             Everything you need to learn
//           </h2>

//           <p className="mt-5 text-base leading-7 text-slate-500">
//             A unified educational platform designed to make learning
//             accessible, interactive, and language-independent.
//           </p>
//         </div>

//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {features.map((feature) => (
//             <Link
//               href={feature.href}
//               key={feature.number}
//               className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
//             >
//               <div className="flex items-center justify-between">
//                 <div
//                   className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold ${feature.color}`}
//                 >
//                   {feature.icon}
//                 </div>

//                 <span className="text-xs font-bold tracking-widest text-slate-300">
//                   {feature.number}
//                 </span>
//               </div>

//               <h3 className="mt-7 text-xl font-bold text-slate-900 transition group-hover:text-indigo-600">
//                 {feature.title}
//               </h3>

//               <p className="mt-3 text-sm leading-7 text-slate-500">
//                 {feature.description}
//               </p>

//               <div className="mt-6 flex items-center gap-2 text-sm font-bold text-indigo-600">
//                 Explore Feature
//                 <span className="transition group-hover:translate-x-2">→</span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="px-5 pb-24">
//         <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-indigo-600 px-7 py-16 text-center text-white sm:px-12">
//           <p className="text-xs font-bold tracking-[0.2em] text-indigo-200">
//             YOUR JOURNEY STARTS HERE
//           </p>

//           <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
//             Education should speak your language.
//           </h2>

//           <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-indigo-100">
//             Discover a world where language is no longer a barrier to knowledge.
//             Start exploring multilingual education today.
//           </p>

//           <Link
//             href="/translate"
//             className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 text-sm font-bold text-indigo-700 transition hover:-translate-y-1 hover:bg-indigo-50"
//           >
//             Start Exploring →
//           </Link>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-slate-200 bg-white px-5 py-8">
//         <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
//           <div>
//             <p className="font-extrabold text-slate-900">
//               V<span className="text-indigo-600">Edu</span>
//             </p>
//             <p className="mt-1 text-xs text-slate-500">
//               Breaking barriers through multilingual education.
//             </p>
//           </div>

//           <p className="text-xs text-slate-400">
//             © {new Date().getFullYear()} VEdu. All rights reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const features = [
  { title: "Real-time translation", description: "Translate sentences and everyday conversations across eight languages.", href: "/translate", icon: "M3 5h9M7.5 3v2M5 5c.5 3 2.5 6 6 8M11 5c-.5 3-2.5 6-6 8M14 20l3.5-8 3.5 8M15.2 17.5h4.6" },
  { title: "AI-powered lessons", description: "Understand hard academic ideas through explanations in your mother tongue.", href: "/lesson", icon: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" },
  { title: "Interactive quizzes", description: "Test what you know with generated questions, explanations and instant feedback.", href: "/quiz", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" },
  { title: "Virtual classroom", description: "Join accessible, multilingual classroom activities.", href: "/classroom", icon: "M3 5h18v11H3zM8 20h8M12 16v4" },
  { title: "PDF learning", description: "Make educational documents easier to understand in your language.", href: "/pdf", icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6" },
  { title: "Learning dashboard", description: "Track your activity and watch your progress take shape.", href: "/dashboard", icon: "M4 20h16M7 20v-7M12 20V6M17 20v-10" },
];

const languages = [
  { native: "English",   code: "EN", name: "English",  word: "Learn"      },
  { native: "हिन्दी",    code: "HI", name: "Hindi",    word: "सीखो"      },
  { native: "বাংলা",     code: "BN", name: "Bengali",  word: "শেখো"      },
  { native: "मराठी",    code: "MR", name: "Marathi",  word: "शिका"      },
  { native: "తెలుగు",   code: "TE", name: "Telugu",   word: "నేర్చుకో" },
  { native: "தமிழ்",    code: "TA", name: "Tamil",    word: "கற்க"      },
  { native: "ગુજરાતી",  code: "GU", name: "Gujarati", word: "શીખો"      },
  { native: "ಕನ್ನಡ",    code: "KN", name: "Kannada",  word: "ಕಲಿಯಿರಿ"  },
];

const INTERVAL = 2000;

const Glyph = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11 11 3M4.5 3H11v6.5" />
  </svg>
);
const Arrow = () => (
  <span className="ve-arr" aria-hidden="true">
    <Glyph />
    <Glyph />
  </span>
);

const Github = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
const Linkedin = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const Mail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7.5 8.5 6 8.5-6" />
  </svg>
);

const lessonText = [
  "Plants turn sunlight into energy.",
  "पौधे सूरज की रोशनी को ऊर्जा में बदलते हैं।",
  "গাছপালা সূর্যের আলোকে শক্তিতে রূপান্তরিত করে।",
  "झाडे सूर्यप्रकाशाचे ऊर्जेत रूपांतर करतात.",
  "మొక్కలు సూర్యకాంతిని శక్తిగా మారుస్తాయి.",
  "தாவரங்கள் சூரிய ஒளியை ஆற்றலாக மாற்றுகின்றன.",
  "છોડ સૂર્યપ્રકાશને ઊર્જામાં ફેરવે છે.",
  "ಸಸ್ಯಗಳು ಸೂರ್ಯನ ಬೆಳಕನ್ನು ಶಕ್ತಿಯಾಗಿ ಪರಿವರ್ತಿಸುತ್ತವೆ.",
];

const graphemes = (s: string): string[] => {
  const I = Intl as any;
  return I.Segmenter
    ? Array.from(new I.Segmenter(undefined, { granularity: "grapheme" }).segment(s), (x: any) => x.segment as string)
    : Array.from(s);
};

function Lesson() {
  const [lv, setLv] = useState(0);
  const [text, setText] = useState(lessonText[0]);
  const [done, setDone] = useState<number[]>([]);
  const [bursts, setBursts] = useState<number[]>([]);
  const [rot, setRot] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const first = useRef(true);
  const box = useRef<HTMLDivElement>(null);
  const lvRef = useRef(0);
  const resume = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const select = (k: number) => {
    lvRef.current = k;
    setLv(k);
    setRot((r) => {
      const cur = ((r % 360) + 360) % 360;
      let d = k * 45 - cur;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      return r + d;
    });
  };

  const pick = (k: number) => {
    select(k);
    setPaused(true);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 6000);
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(resume.current); };
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => select((lvRef.current + 1) % languages.length), 2000);
    return () => clearInterval(t);
  }, [inView, paused]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const target = lessonText[lv];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(target); return; }
    const g = graphemes(target);
    const pool = g.filter((c) => c.trim());
    const total = 22;
    let f = 0;
    const t = setInterval(() => {
      f++;
      if (f >= total) { clearInterval(t); setText(target); return; }
      const reveal = Math.floor((f / total) * g.length);
      setText(g.map((c, k) => (k < reveal || !c.trim() ? c : pool[Math.floor(Math.random() * pool.length)])).join(""));
    }, 32);
    return () => clearInterval(t);
  }, [lv]);

  const celebrate = () => {
    const id = Date.now();
    setBursts((b) => [...b, id]);
    setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1000);
    setDone((d) => (d.includes(lv) ? d : [...d, lv]));
  };

  return (
    <div className="ve-wrap ve-lesson" ref={box}>
      <div className="ve-lcopy">
        <h2 className="ve-h2">Words change. The idea stays.</h2>
        <p className="ve-lead2">Choose a language and watch the same lesson rewrite itself.</p>
      </div>
      <div className="ve-dial" role="group" aria-label="Lesson language">
        <span className="ve-ring" />
        <span className="ve-ring ve-ring2" />
        <span className="ve-orb" style={{ transform: `rotate(${rot}deg)` }} />
        <div className="ve-dc" aria-hidden="true">
          <b key={lv} lang={languages[lv].code.toLowerCase()}>{languages[lv].native}</b>
          <span>{languages[lv].name}</span>
        </div>
        {languages.map((l, k) => {
          const a = ((-90 + k * 45) * Math.PI) / 180;
          return (
            <button key={l.code} lang={l.code.toLowerCase()} className={`ve-node ${done.includes(k) ? "done" : ""}`}
              style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%` }}
              aria-pressed={k === lv} onClick={() => pick(k)}>
              {l.native}
            </button>
          );
        })}
      </div>
      <div className="ve-lpanel" data-spot>
        <div className="ve-lbar">
          <span>Science · Lesson 3</span>
          <span><i className="ve-live" />Live preview</span>
        </div>
        <p className="ve-ltext" lang={languages[lv].code.toLowerCase()} aria-live="polite">{text}</p>
        <p className="ve-lorig">{lv === 0 ? "Original lesson in English" : lessonText[0]}</p>
        <div className="ve-lfoot">
          <div>
            <div className="ve-meter" aria-hidden="true">
              {languages.map((l, k) => <i key={l.code} className={done.includes(k) ? "on" : ""} />)}
            </div>
            <span className="ve-cap">{done.length === n8 ? "All eight languages. Well done." : `${done.length} of 8 languages understood`}</span>
          </div>
          <button className="ve-got" onClick={celebrate}>
            I understand
            <span className="ve-burst" aria-hidden="true">
              {bursts.map((id) =>
                Array.from({ length: 12 }, (_, k) => {
                  const a = (k / 12) * Math.PI * 2;
                  const d = 46 + (k % 3) * 14;
                  return <i key={`${id}-${k}`} style={{ "--x": `${Math.cos(a) * d}px`, "--y": `${Math.sin(a) * d}px` } as React.CSSProperties} />;
                })
              )}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

const n8 = languages.length;

function Tuner({ value, onPick }: { value: number; onPick: (k: number) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const last = languages.length - 1;
  const STEPS = 8;
  const focus = hover ?? value;
  const at = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.min(last, Math.max(0, ((e.clientX - r.left) / r.width) * last));
  };
  return (
    <div className="ve-tuner" role="group" aria-label="Choose a language">
      <div className="ve-scale" onPointerMove={(e) => setHover(at(e))} onPointerLeave={() => setHover(null)} onClick={(e) => onPick(Math.round(at(e)))}>
        <div className="ve-ticks" aria-hidden="true">
          {Array.from({ length: last * STEPS + 1 }, (_, t) => {
            const d = t / STEPS - focus;
            const w = Math.exp(-(d * d) / 0.45);
            const major = t % STEPS === 0;
            return <i key={t} style={{ height: `${(major ? 14 : 8) + 30 * w}px`, opacity: 0.22 + 0.78 * w }} />;
          })}
        </div>
        <span className="ve-needle" aria-hidden="true" style={{ left: `${(value / last) * 100}%` }} />
        <div className="ve-tlabels">
          {languages.map((l, k) => (
            <button key={l.code} lang={l.code.toLowerCase()} className="ve-tl"
              style={{ left: `${(k / last) * 100}%` }} aria-pressed={k === value} aria-label={l.name}
              onClick={(e) => { e.stopPropagation(); onPick(k); }}>
              <span className="ve-tl-n">{l.native}</span>
              <span className="ve-tl-c">{l.code}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const n = languages.length;
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const railRef  = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const prevRef  = useRef<HTMLButtonElement>(null);
  const nextRef  = useRef<HTMLButtonElement>(null);
  const drag     = useRef({ down: false, x: 0, left: 0, moved: false });
  const magRef   = useRef<HTMLAnchorElement>(null);
  const resume   = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const pick = (k: number) => {
    setI(k);
    setPaused(true);
    clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 8000);
  };

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 80);
    return () => { clearTimeout(t); clearTimeout(resume.current); };
  }, []);

  useEffect(() => {
    if (!ready || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), INTERVAL);
    return () => clearInterval(t);
  }, [ready, paused, n]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const update = () => {
      const max   = el.scrollWidth - el.clientWidth;
      const ratio = el.clientWidth / el.scrollWidth;
      const pos   = max > 0 ? el.scrollLeft / max : 0;
      if (thumbRef.current) { thumbRef.current.style.width = `${ratio * 100}%`; thumbRef.current.style.left = `${pos * (1 - ratio) * 100}%`; }
      if (prevRef.current) prevRef.current.disabled = el.scrollLeft < 4;
      if (nextRef.current) nextRef.current.disabled = el.scrollLeft > max - 4;
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const step = (dir: number) => {
    const el   = railRef.current;
    const card = el?.querySelector<HTMLElement>(".ve-card");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };
  const dragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    drag.current = { down: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const dragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) { d.moved = true; e.currentTarget.classList.add("drag"); }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  };
  const dragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current.down = false;
    e.currentTarget.classList.remove("drag");
  };
  const dragClick = (e: React.MouseEvent) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; }
  };

  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const t = (e.target as Element).closest<HTMLElement>("[data-spot]");
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`);
    t.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const pull = (e: React.MouseEvent<HTMLDivElement>) => {
    const b = magRef.current;
    if (!b) return;
    const r  = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top  + r.height / 2);
    b.style.transform = `translate(${dx * 0.3}px, ${dy * 0.4}px)`;
    const inner = b.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transform = `translate(${dx * 0.07}px, ${dy * 0.1}px)`;
  };
  const release = () => {
    const b = magRef.current;
    if (!b) return;
    b.style.transform = "";
    const inner = b.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transform = "";
  };

  return (
    /* ↓ NOTE: the <header className="ve-nav"> block has been removed.
         Your shared Navbar component (in layout.tsx) renders the nav instead. */
    <main id="top" className={`ve ${ready ? "is-ready" : ""}`} onMouseMove={spot}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');
        :root { color-scheme: dark; }
        .ve { --bg:#000; --panel:#08080a; --fg:#f1f1ef; --dim:#8b8b92; --line:rgba(255,255,255,.09); --a1:#8ab4ff; --a2:#c58af9; --ease:cubic-bezier(.76,0,.24,1); --out:cubic-bezier(.16,1,.3,1);
          background:var(--bg); color:var(--fg); overflow-x:clip; -webkit-font-smoothing:antialiased; font-weight:300;
          font-family:"Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali","Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Kannada",system-ui,sans-serif; }
        .ve *, .ve *:before, .ve *:after { box-sizing:border-box; }
        :where(.ve a) { color:inherit; text-decoration:none; }
        :where(.ve button) { font:inherit; color:inherit; background:none; border:0; padding:0; cursor:pointer; }
        .ve ::selection { background:rgba(138,180,255,.35); }
        .ve :focus-visible { outline:2px solid var(--a1); outline-offset:4px; }
        .ve-wrap { width:min(1180px, calc(100% - 56px)); margin:0 auto; }

        .ve-in { opacity:0; transform:translateY(14px); transition:opacity 1s var(--out), transform 1s var(--out); }
        .is-ready .ve-in { opacity:1; transform:none; transition-delay:var(--d,0s); }

        [data-spot] { position:relative; }
        [data-spot]:after { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .45s;
          background:radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.06), transparent 65%); }
        [data-spot]:hover:after { opacity:1; }

        .ve-hero { position:relative; min-height:100svh; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:110px 0 56px; }
        .ve-hero:before { content:""; position:absolute; inset:0 0 auto 0; height:70%; pointer-events:none; background:radial-gradient(ellipse 55% 60% at 50% 0%, rgba(138,180,255,.09), transparent 70%); }
        .ve-reel { position:relative; display:grid; width:fit-content; max-width:100%; margin:0; overflow:hidden; font-size:clamp(3.6rem, 10.5vw, 9.5rem); font-weight:300; line-height:1.3; }
        .ve-reel span { grid-area:1/1; white-space:nowrap; transform:translateY(105%); padding:0 .04em;
          background:linear-gradient(180deg,#fff 25%,#8a8a94 100%); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; }
        .ve-reel span[lang="en"] { letter-spacing:-.04em; }
        .is-ready .ve-reel .on { transform:none; transition:transform .8s var(--ease); }
        .is-ready .ve-reel .up { transform:translateY(-105%); transition:transform .8s var(--ease); }
        .ve-sub { position:relative; margin:-.2em 0 0; font-size:clamp(1.05rem, 1.9vw, 1.5rem); font-weight:300; letter-spacing:-.015em; color:var(--dim); }
        .ve-lead { position:relative; max-width:50ch; margin:28px 0 0; font-size:15px; line-height:1.7; color:var(--dim); }
        .ve-actions { position:relative; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:16px 28px; margin-top:32px; }
        .ve-ghost { font-size:14px; color:var(--dim); transition:color .3s; } .ve-ghost:hover { color:var(--fg); }
        .ve-tuner-wrap { position:relative; display:flex; justify-content:center; width:100%; margin-top:clamp(40px, 8vh, 84px); }
        .ve-tuner { width:min(780px, 100%); padding:0 48px; }
        .ve-scale { position:relative; cursor:pointer; touch-action:pan-y; }
        .ve-ticks { display:flex; justify-content:space-between; align-items:flex-end; height:52px; }
        .ve-ticks i { width:1px; background:var(--fg); transition:height .45s var(--out), opacity .45s var(--out); }
        .ve-needle { position:absolute; top:-4px; width:2px; height:58px; margin-left:-1px; border-radius:2px; background:linear-gradient(to bottom, var(--a1), var(--a2)); transition:left .7s cubic-bezier(.34,1.3,.5,1); }
        .ve-needle:before { content:""; position:absolute; left:50%; top:-3px; width:7px; height:7px; margin-left:-3.5px; border-radius:50%; background:var(--a1); }
        .ve-tlabels { position:relative; height:34px; margin-top:14px; }
        .ve-tl { position:absolute; top:0; transform:translateX(-50%); padding:4px 6px; font-size:14px; font-weight:400; color:var(--dim); white-space:nowrap; transition:color .3s; }
        .ve-tl:hover, .ve-tl[aria-pressed="true"] { color:var(--fg); }
        .ve-tl-c { display:none; letter-spacing:.06em; }

        .ve-btn { position:relative; isolation:isolate; overflow:hidden; display:inline-flex; align-items:center; gap:14px; height:48px; padding:0 6px 0 22px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; transition:transform .6s var(--out); }
        .ve-btn > span:first-child { transition:transform .6s var(--out); color:#000; -webkit-text-fill-color:#000; background:none; }
        .ve-btn:before { content:""; position:absolute; inset:0; z-index:-1; background:linear-gradient(100deg,var(--a1),var(--a2)); transform:translateY(101%); border-radius:50% 50% 0 0 / 100% 100% 0 0; transition:transform .55s var(--out), border-radius .55s var(--out); }
        .ve-btn:hover:before { transform:none; border-radius:0; }
        .ve-btn .ve-arr { background:#000; color:var(--fg); }
        .ve-arr { position:relative; display:grid; place-items:center; flex:none; width:36px; height:36px; border-radius:50%; overflow:hidden; }
        .ve-arr svg { width:13px; height:13px; transition:transform .55s var(--out); }
        .ve-arr svg + svg { position:absolute; transform:translate(-220%, 220%); }
        .ve a:hover .ve-arr svg:first-child { transform:translate(220%, -220%); }
        .ve a:hover .ve-arr svg + svg { transform:none; }

        .ve-sec { padding:clamp(88px, 14vh, 170px) 0; }
        .ve-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; margin-bottom:clamp(32px, 5vh, 56px); }
        .ve-h2 { max-width:18ch; margin:0; font-size:clamp(1.9rem, 3.4vw, 3rem); font-weight:300; line-height:1.1; letter-spacing:-.035em; }
        .ve-ctls { display:flex; gap:10px; }
        .ve-ctl { display:grid; place-items:center; width:46px; height:46px; border-radius:50%; border:1px solid var(--line); transition:background .3s, color .3s, border-color .3s, opacity .3s; }
        .ve-ctl svg { width:16px; height:16px; }
        .ve-ctl:hover:not(:disabled) { background:var(--fg); color:#000; border-color:var(--fg); }
        .ve-ctl:disabled { opacity:.3; cursor:default; }
        .ve-rail { display:flex; gap:16px; overflow-x:auto; padding:6px max(28px, calc((100% - 1180px) / 2)); scroll-padding-inline:max(28px, calc((100% - 1180px) / 2)); scroll-snap-type:x mandatory; scrollbar-width:none; overscroll-behavior-x:contain; user-select:none; cursor:grab; }
        .ve-rail::-webkit-scrollbar { display:none; }
        .ve-rail.drag { scroll-snap-type:none; cursor:grabbing; }
        .ve-card { position:relative; flex:none; width:clamp(272px, 29vw, 352px); height:clamp(340px, 52vh, 420px); scroll-snap-align:start; display:flex; flex-direction:column; justify-content:space-between; padding:26px; border:1px solid var(--line); border-radius:24px; background:var(--panel); overflow:hidden; transition:border-color .4s, transform .6s var(--out); }
        .ve-card:hover { border-color:rgba(255,255,255,.2); transform:translateY(-4px); }
        .ve-card:before { content:""; position:absolute; right:-45%; bottom:-45%; width:110%; aspect-ratio:1; border-radius:50%; background:repeating-radial-gradient(circle, transparent 0 26px, rgba(255,255,255,.055) 26px 27px); transition:transform .9s var(--out); }
        .ve-card:hover:before { transform:scale(1.18); }
        .ve-ico { position:relative; z-index:1; display:grid; place-items:center; width:52px; height:52px; border-radius:16px; border:1px solid var(--line); background:rgba(255,255,255,.03); transition:background .4s, color .4s, border-color .4s; }
        .ve-ico svg { width:22px; height:22px; }
        .ve-card:hover .ve-ico { background:var(--fg); color:#000; border-color:var(--fg); }
        .ve-card-body { position:relative; z-index:1; }
        .ve-card h3 { margin:0; font-size:22px; font-weight:400; line-height:1.2; letter-spacing:-.025em; }
        .ve-card p { margin:12px 0 0; max-width:30ch; font-size:14.5px; line-height:1.6; color:var(--dim); }
        .ve-card-foot { position:relative; z-index:1; display:flex; align-items:center; justify-content:space-between; font-size:13px; color:var(--dim); }
        .ve-card .ve-arr { border:1px solid var(--line); transition:background .4s, color .4s, border-color .4s; }
        .ve-card:hover .ve-arr { background:var(--fg); color:#000; border-color:var(--fg); }
        .ve-track { position:relative; height:2px; margin-top:28px; overflow:hidden; border-radius:2px; background:var(--line); }
        .ve-track span { position:absolute; top:0; bottom:0; border-radius:2px; background:var(--fg); }

        .ve-line { border-top:1px solid var(--line); }
        .ve-lesson { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-areas:"copy dial" "panel dial"; gap:clamp(28px, 5vh, 48px) clamp(32px, 6vw, 88px); align-items:start; }
        .ve-lcopy { grid-area:copy; }
        .ve-lead2 { margin:20px 0 0; max-width:36ch; font-size:15px; line-height:1.6; color:var(--dim); }
        .ve-dial { position:relative; grid-area:dial; align-self:center; justify-self:center; width:min(100%, 440px); aspect-ratio:1; }
        .ve-ring { position:absolute; inset:9%; border:1px solid var(--line); border-radius:50%; }
        .ve-ring2 { inset:24%; border-style:dashed; border-color:rgba(255,255,255,.06); }
        .ve-orb { position:absolute; inset:0; transition:transform 1.1s cubic-bezier(.34,1.35,.5,1); }
        .ve-orb:before { content:""; position:absolute; left:50%; top:9%; width:1px; height:41%; background:linear-gradient(to bottom, var(--a1), transparent); }
        .ve-orb:after { content:""; position:absolute; left:50%; top:9%; width:10px; height:10px; margin:-5px 0 0 -5px; border-radius:50%; background:linear-gradient(135deg,var(--a1),var(--a2)); box-shadow:0 0 16px rgba(138,180,255,.5); }
        .ve-dc { position:absolute; inset:28%; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; }
        .ve-dc b { font-size:clamp(1.6rem, 3.6vw, 2.5rem); font-weight:300; line-height:1.25; animation:ve-swap .6s var(--out); }
        .ve-dc span { margin-top:6px; font-size:12.5px; color:var(--dim); }
        @keyframes ve-swap { from { opacity:0; transform:translateY(8px); } }
        .ve-node { position:absolute; transform:translate(-50%,-50%); padding:8px 14px; border:1px solid var(--line); border-radius:99px; background:var(--panel); font-size:14px; font-weight:400; color:var(--dim); white-space:nowrap; transition:color .3s, background .4s, border-color .3s; }
        .ve-node:hover { color:var(--fg); border-color:rgba(255,255,255,.28); }
        .ve-node[aria-pressed="true"] { background:var(--fg); color:#000; border-color:var(--fg); transition-delay:.45s; }
        .ve-node.done:after { content:""; position:absolute; top:-3px; right:-3px; width:9px; height:9px; border-radius:50%; background:linear-gradient(135deg,var(--a1),var(--a2)); box-shadow:0 0 0 2px #000; }
        .ve-lpanel { grid-area:panel; display:flex; flex-direction:column; min-height:340px; padding:clamp(24px, 3.4vw, 40px); border:1px solid var(--line); border-radius:28px; background:var(--panel); overflow:hidden; }
        .ve-lbar { display:flex; justify-content:space-between; padding-bottom:18px; border-bottom:1px solid var(--line); font-size:12.5px; color:var(--dim); }
        .ve-live { display:inline-block; width:6px; height:6px; margin-right:8px; border-radius:50%; background:var(--a1); animation:ve-pulse 2s ease-in-out infinite; }
        @keyframes ve-pulse { 50% { opacity:.25; } }
        .ve-ltext { margin:auto 0 0; padding-top:36px; min-height:4.6em; font-size:clamp(1.45rem, 2.3vw, 2.1rem); font-weight:300; line-height:1.3; letter-spacing:-.02em; }
        .ve-lorig { margin:14px 0 0; font-size:13.5px; color:var(--dim); }
        .ve-lfoot { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-top:32px; padding-top:20px; border-top:1px solid var(--line); }
        .ve-meter { display:flex; gap:4px; margin-bottom:8px; }
        .ve-meter i { width:18px; height:4px; border-radius:4px; background:var(--line); transition:background .5s; }
        .ve-meter i.on { background:linear-gradient(90deg,var(--a1),var(--a2)); }
        .ve-cap { font-size:12.5px; color:var(--dim); }
        .ve-got { position:relative; flex:none; height:42px; padding:0 20px; border-radius:99px; background:var(--fg); color:#000; font-size:14px; font-weight:500; transition:transform .3s var(--out); }
        .ve-got:hover { transform:translateY(-2px); } .ve-got:active { transform:scale(.95); }
        .ve-burst { position:absolute; left:50%; top:50%; pointer-events:none; }
        .ve-burst i { position:absolute; width:6px; height:6px; margin:-3px; border-radius:50%; background:var(--fg); animation:ve-pop .9s var(--out) forwards; }
        .ve-burst i:nth-child(even) { background:var(--a1); } .ve-burst i:nth-child(3n) { background:var(--a2); }
        @keyframes ve-pop { from { transform:translate(0,0) scale(1); opacity:1; } to { transform:translate(var(--x),var(--y)) scale(.2); opacity:0; } }

        .ve-panel { position:relative; display:flex; flex-direction:column; align-items:center; text-align:center; padding:clamp(44px, 8vh, 80px) 24px clamp(20px, 3vh, 36px); border:1px solid var(--line); border-radius:28px; background:var(--panel); overflow:hidden; }
        .ve-panel:before { content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0; transition:opacity .5s;
          background-image:linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px); background-size:44px 44px;
          -webkit-mask-image:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),#000,transparent 70%); mask-image:radial-gradient(240px circle at var(--mx,50%) var(--my,50%),#000,transparent 70%); }
        .ve-panel:hover:before { opacity:1; }
        .ve-panel > * { position:relative; z-index:1; }
        .ve-panel h2 { margin:0; font-size:clamp(1.6rem, 3vw, 2.4rem); font-weight:300; line-height:1.12; letter-spacing:-.035em; }
        .ve-mag { display:inline-block; margin-top:8px; padding:26px 52px; }
        .ve-btn-lg { height:50px; padding:0 5px 0 24px; font-size:14.5px; gap:16px; }
        .ve-btn-lg .ve-arr { width:40px; height:40px; }

        .ve-foot { border-top:1px solid var(--line); padding:clamp(48px, 8vh, 80px) 0 28px; font-size:14px; color:var(--dim); }
        .ve-foot-grid { display:grid; grid-template-columns:1.4fr 1fr 1fr; gap:40px; }
        .ve-foot-grid p { margin:14px 0 0; max-width:28ch; line-height:1.6; }
        .ve-foot h4 { margin:0 0 16px; font-size:12.5px; font-weight:400; color:var(--fg); }
        .ve-foot-col { display:flex; flex-direction:column; gap:10px; align-items:flex-start; }
        .ve-foot-col a { transition:color .3s; } .ve-foot-col a:hover { color:var(--fg); }
        .ve-brand { display:block; max-width:17ch; font-size:18px; font-weight:400; line-height:1.25; letter-spacing:-.03em; color:var(--fg); }
        .ve-social { display:flex; gap:10px; }
        .ve-foot .ve-social a { display:grid; place-items:center; width:42px; height:42px; border:1px solid var(--line); border-radius:50%; transition:background .35s, color .35s, border-color .35s, transform .5s var(--out); }
        .ve-foot .ve-social a:hover { background:var(--fg); color:#000; border-color:var(--fg); transform:translateY(-3px); }
        .ve-social svg { width:17px; height:17px; }
        .ve-foot-base { display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px 24px; margin-top:clamp(40px, 7vh, 72px); padding-top:22px; border-top:1px solid var(--line); font-size:12.5px; }
        .ve-foot-base a { transition:color .3s; } .ve-foot-base a:hover { color:var(--fg); }

        @media (max-width:860px) {
          .ve-chips { border-radius:24px; }
          .ve-mag { padding:22px 16px; }
          .ve-lesson { grid-template-columns:1fr; grid-template-areas:"copy" "dial" "panel"; }
          .ve-foot-grid { grid-template-columns:1fr 1fr; }
          .ve-foot-grid > :first-child { grid-column:1 / -1; }
        }
        @media (max-width:520px) { .ve-node { padding:7px 11px; font-size:13px; } .ve-tuner { padding:0 22px; } .ve-tl-n { display:none; } .ve-tl-c { display:inline; font-size:12px; } .ve-wrap { width:calc(100% - 36px); } .ve-rail { padding-inline:18px; scroll-padding-inline:18px; } .ve-ctls { display:none; } }
        @media (prefers-reduced-motion:reduce) {
          .ve *, .ve *:before, .ve *:after { animation-duration:.01ms !important; transition-duration:.01ms !important; transition-delay:0s !important; }
        }
      `}</style>

      {/* ── hero ── */}
      <section className="ve-hero">
        <h1 className="ve-reel" aria-label="Learn in the language you think in">
          {languages.map((l, k) => {
            const off = (k - i + n) % n;
            return (
              <span key={l.code} lang={l.code.toLowerCase()} aria-hidden="true"
                className={off === 0 ? "on" : off === n - 1 ? "up" : ""}>
                {l.word}
              </span>
            );
          })}
        </h1>
        <p className="ve-sub ve-in" style={{ "--d": ".5s" } as React.CSSProperties}>in the language you think in.</p>
        <p className="ve-lead ve-in" style={{ "--d": ".65s" } as React.CSSProperties}>
          Translation, lessons, quizzes and classrooms in eight languages, so students spend their effort on ideas instead of decoding.
        </p>
        <div className="ve-actions ve-in" style={{ "--d": ".8s" } as React.CSSProperties}>
          <Link href="/lesson" className="ve-btn"><span>Start learning</span><Arrow /></Link>
          <Link href="/translate" className="ve-ghost">Explore translation</Link>
        </div>
        <div id="languages" className="ve-tuner-wrap ve-in" style={{ "--d": ".95s" } as React.CSSProperties}>
          <Tuner value={i} onPick={pick} />
        </div>
      </section>

      {/* ── platform cards ── */}
      <section id="platform" className="ve-sec">
        <div className="ve-wrap ve-head">
          <h2 className="ve-h2">One platform for every step of learning.</h2>
          <div className="ve-ctls">
            <button ref={prevRef} className="ve-ctl" aria-label="Previous features" onClick={() => step(-1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 3 4.5 8l5 5" /></svg>
            </button>
            <button ref={nextRef} className="ve-ctl" aria-label="Next features" onClick={() => step(1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="m6.5 3 5 5-5 5" /></svg>
            </button>
          </div>
        </div>
        <div className="ve-rail" ref={railRef} role="region" aria-label="Features"
          onPointerDown={dragStart} onPointerMove={dragMove} onPointerUp={dragEnd}
          onPointerLeave={dragEnd} onClickCapture={dragClick}>
          {features.map((f) => (
            <Link key={f.href} href={f.href} className="ve-card" data-spot draggable={false}>
              <span className="ve-ico" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d={f.icon} /></svg>
              </span>
              <div className="ve-card-body">
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
              <div className="ve-card-foot">
                <span>Open</span>
                <Arrow />
              </div>
            </Link>
          ))}
        </div>
        <div className="ve-wrap">
          <div className="ve-track" aria-hidden="true"><span ref={thumbRef} /></div>
        </div>
      </section>

      {/* ── lesson demo ── */}
      <section id="about" className="ve-sec ve-line">
        <Lesson />
      </section>

      {/* ── closing CTA ── */}
      <section className="ve-sec" style={{ paddingTop: 0 }}>
        <div className="ve-wrap">
          <div className="ve-panel" data-spot>
            <h2>Start in your language.</h2>
            <div className="ve-mag" onMouseMove={pull} onMouseLeave={release}>
              <Link href="/translate" className="ve-btn ve-btn-lg" ref={magRef}>
                <span>Get started</span>
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── footer ── */}
      <footer className="ve-foot">
        <div className="ve-wrap">
          <div className="ve-foot-grid">
            <div>
              <Link href="/" className="ve-brand">Vernacular Education and Translation</Link>
              <p>Learning in the language you know best.</p>
            </div>
            <div className="ve-foot-col">
              <h4>Explore</h4>
              <Link href="/translate">Translate</Link>
              <Link href="/lesson">Lessons</Link>
              <Link href="/quiz">Quizzes</Link>
              <Link href="/classroom">Classroom</Link>
              <Link href="/dashboard">Dashboard</Link>
            </div>
            <div className="ve-foot-col">
              <h4>Contact</h4>
              <div className="ve-social">
                <a href="https://github.com/bhavyanpotla" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
                <a href="https://www.linkedin.com/in/bhavyan-naicdu-potla-836740377/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
                <a href="mailto:bhavyanpotla@gmail.com" aria-label="Email"><Mail /></a>
              </div>
            </div>
          </div>
          <div className="ve-foot-base">
            <span>© {new Date().getFullYear()} Vernacular Education and Translation</span>
            <span>Designed by Bhavyan Potla</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </main>
  );
}