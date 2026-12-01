// import Link from "next/link";

// export default function ClassroomPage() {
//   return (
//     <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6 py-16">
//       <div className="max-w-4xl w-full">

//         <div className="text-center mb-14">
//           <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 mb-6">
//             Vernacular Education Platform
//           </div>

//           <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
//             Live Classroom
//           </h1>

//           <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
//             Break language barriers in the classroom. Speak naturally in
//             English and let students follow along in their preferred
//             mother tongue through real-time translation.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-6">

//           <Link
//             href="/classroom/teacher"
//             className="group rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-blue-500/60 hover:bg-slate-900/80 transition-all duration-300"
//           >
//             <div className="w-14 h-14 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center text-2xl mb-7">
//               🎙
//             </div>

//             <h2 className="text-2xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
//               I am the Teacher
//             </h2>

//             <p className="text-slate-400 leading-relaxed mb-6">
//               Start your microphone and teach normally. Your English
//               speech will be transcribed and shared with the classroom
//               display automatically.
//             </p>

//             <span className="text-blue-400 font-medium">
//               Open Teacher Console →
//             </span>
//           </Link>

//           <Link
//             href="/classroom/display"
//             className="group rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-purple-500/60 hover:bg-slate-900/80 transition-all duration-300"
//           >
//             <div className="w-14 h-14 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center text-2xl mb-7">
//               ◉
//             </div>

//             <h2 className="text-2xl font-semibold mb-3 group-hover:text-purple-400 transition-colors">
//               Open Display Screen
//             </h2>

//             <p className="text-slate-400 leading-relaxed mb-6">
//               Open the classroom projection screen. Choose a language
//               and display live translations with optional audio
//               pronunciation.
//             </p>

//             <span className="text-purple-400 font-medium">
//               Open Student Display →
//             </span>
//           </Link>

//         </div>

//         <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
//           <h3 className="font-semibold mb-4">
//             How to use Live Classroom
//           </h3>

//           <div className="grid md:grid-cols-3 gap-5 text-sm text-slate-400">

//             <div>
//               <span className="text-blue-400 font-semibold block mb-2">
//                 01 — Teacher
//               </span>
//               Open the Teacher Console and allow microphone access.
//             </div>

//             <div>
//               <span className="text-blue-400 font-semibold block mb-2">
//                 02 — Display
//               </span>
//               Open the Display Screen in another tab or window.
//             </div>

//             <div>
//               <span className="text-blue-400 font-semibold block mb-2">
//                 03 — Learn
//               </span>
//               Select a language and start listening to live translations.
//             </div>

//           </div>

//           <p className="text-xs text-slate-500 mt-6">
//             Both screens must be open in the same browser and on the
//             same origin. A stable internet connection is required for
//             translation.
//           </p>
//         </div>

//       </div>
//     </main>
//   );
// }

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const Glyph = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11 11 3M4.5 3H11v6.5" />
  </svg>
);
const Arrow = () => (
  <span className="cl-arr" aria-hidden="true">
    <Glyph /><Glyph />
  </span>
);

const steps = [
  { n: "01", label: "Teacher", body: "Open the Teacher Console on your device and grant microphone access. Speak naturally — no special prep needed." },
  { n: "02", label: "Display", body: "Open the Display Screen in a second tab or on the classroom projector. Both must share the same browser origin." },
  { n: "03", label: "Learn",   body: "Students choose their language and follow along with live translations — audio pronunciation included." },
];

const languages = ["English","हिन्दी","বাংলা","मराठी","తెలుగు","தமிழ்","ગુજરાતી","ಕನ್ನಡ"];

/* Animated counter */
function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let start = 0;
      const dur = 1400;
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(ease * to));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* Orbiting language tag ring */
function LangOrbit() {
  const [angle, setAngle] = useState(0);
  const raf = useRef<number>(0);
  const last = useRef(0);
  useEffect(() => {
    const tick = (now: number) => {
      const dt = now - last.current;
      last.current = now;
      setAngle(a => a + dt * 0.018);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  return (
    <div className="cl-orbit" aria-hidden="true">
      <div className="cl-orbit-ring cl-orbit-ring1" />
      <div className="cl-orbit-ring cl-orbit-ring2" />
      <div className="cl-orbit-core">
        <span className="cl-orbit-icon">◉</span>
        <span className="cl-orbit-label">Live</span>
      </div>
      {languages.map((lang, k) => {
        const a = ((angle + k * (360 / languages.length)) * Math.PI) / 180;
        const r = 42; // % of container
        return (
          <span
            key={lang}
            className="cl-orbit-tag"
            style={{
              left: `${50 + r * Math.cos(a)}%`,
              top:  `${50 + r * Math.sin(a)}%`,
            }}
          >
            {lang}
          </span>
        );
      })}
    </div>
  );
}

export default function ClassroomPage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(t);
  }, []);

  /* pointer-light for [data-spot] panels */
  const spot = (e: React.MouseEvent<HTMLElement>) => {
    const t = (e.target as Element).closest<HTMLElement>("[data-spot]");
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--mx", `${e.clientX - r.left}px`);
    t.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <main
      id="top"
      className={`cl ${ready ? "cl-ready" : ""}`}
      onMouseMove={spot}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&family=Noto+Sans+Bengali:wght@300;400&family=Noto+Sans+Devanagari:wght@300;400&family=Noto+Sans+Gujarati:wght@300;400&family=Noto+Sans+Kannada:wght@300;400&family=Noto+Sans+Tamil:wght@300;400&family=Noto+Sans+Telugu:wght@300;400&display=swap');

        :root { color-scheme: dark; }

        /* ── tokens ── */
        .cl {
          --bg:    #000;
          --panel: #08080a;
          --fg:    #f1f1ef;
          --dim:   #8b8b92;
          --line:  rgba(255,255,255,.09);
          --a1:    #8ab4ff;
          --a2:    #c58af9;
          --ease:  cubic-bezier(.76,0,.24,1);
          --out:   cubic-bezier(.16,1,.3,1);

          background: var(--bg);
          color: var(--fg);
          overflow-x: clip;
          -webkit-font-smoothing: antialiased;
          font-weight: 300;
          font-family: "Figtree","Noto Sans","Noto Sans Devanagari","Noto Sans Bengali",
                       "Noto Sans Gujarati","Noto Sans Tamil","Noto Sans Telugu",
                       "Noto Sans Kannada",system-ui,sans-serif;
        }
        .cl *, .cl *::before, .cl *::after { box-sizing: border-box; }
        :where(.cl a)      { color: inherit; text-decoration: none; }
        :where(.cl button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
        .cl ::selection    { background: rgba(138,180,255,.35); }
        .cl :focus-visible { outline: 2px solid var(--a1); outline-offset: 4px; }

        .cl-wrap { width: min(1180px, calc(100% - 56px)); margin: 0 auto; }

        /* ── load animation ── */
        .cl-in {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity .9s var(--out), transform .9s var(--out);
        }
        .cl-ready .cl-in { opacity: 1; transform: none; transition-delay: var(--d, 0s); }

        /* ── pointer light ── */
        [data-spot] { position: relative; }
        [data-spot]::after {
          content: "";
          position: absolute; inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity .4s;
          background: radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.055), transparent 65%);
        }
        [data-spot]:hover::after { opacity: 1; }

        /* ════════════════════════════════
           HERO
        ════════════════════════════════ */
        .cl-hero {
          position: relative;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 120px 24px 72px;
          overflow: hidden;
        }
        /* radial glow behind hero */
        .cl-hero::before {
          content: "";
          position: absolute;
          inset: 0 0 auto 0;
          height: 80%;
          pointer-events: none;
          background: radial-gradient(ellipse 60% 55% at 50% -10%, rgba(138,180,255,.11), transparent 70%);
        }
        /* subtle grid */
        .cl-hero::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(var(--line) 1px, transparent 1px),
            linear-gradient(90deg, var(--line) 1px, transparent 1px);
          background-size: 56px 56px;
          -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 80%);
          mask-image:         radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 80%);
        }

        .cl-badge {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 18px;
          border-radius: 99px;
          border: 1px solid rgba(138,180,255,.28);
          background: rgba(138,180,255,.07);
          font-size: 12.5px;
          color: var(--a1);
          letter-spacing: .04em;
          margin-bottom: 32px;
        }
        .cl-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--a1);
          animation: cl-pulse 2s ease-in-out infinite;
        }
        @keyframes cl-pulse { 50% { opacity: .25; } }

        .cl-hero-title {
          position: relative;
          z-index: 1;
          margin: 0;
          font-size: clamp(3rem, 8vw, 7.5rem);
          font-weight: 300;
          line-height: 1.08;
          letter-spacing: -.04em;
          background: linear-gradient(180deg, #fff 20%, #8a8a94 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cl-hero-title em {
          font-style: normal;
          background: linear-gradient(100deg, var(--a1), var(--a2));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .cl-hero-sub {
          position: relative;
          z-index: 1;
          max-width: 48ch;
          margin: 24px auto 0;
          font-size: clamp(1rem, 1.6vw, 1.2rem);
          line-height: 1.65;
          color: var(--dim);
        }

        .cl-hero-actions {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px 28px;
          margin-top: 36px;
        }

        /* ════════════════════════════════
           SHARED BUTTON
        ════════════════════════════════ */
        .cl-btn {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          height: 48px;
          padding: 0 6px 0 22px;
          border-radius: 99px;
          background: var(--fg);
          color: #000 !important;
          font-size: 14px;
          font-weight: 500;
          white-space: nowrap;
          transition: transform .6s var(--out);
        }
        .cl-btn > span:first-child {
          color: #000 !important;
          -webkit-text-fill-color: #000 !important;
          background: none !important;
          -webkit-background-clip: unset !important;
          background-clip: unset !important;
        }
        .cl-btn::before {
          content: "";
          position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(100deg, var(--a1), var(--a2));
          transform: translateY(101%);
          border-radius: 50% 50% 0 0 / 100% 100% 0 0;
          transition: transform .55s var(--out), border-radius .55s var(--out);
        }
        .cl-btn:hover::before { transform: none; border-radius: 0; }
        .cl-btn .cl-arr { background: #000; color: var(--fg); }

        .cl-btn-ghost {
          font-size: 14px;
          color: var(--dim);
          transition: color .3s;
        }
        .cl-btn-ghost:hover { color: var(--fg); }

        /* dual-arrow orb */
        .cl-arr {
          position: relative;
          display: grid;
          place-items: center;
          flex: none;
          width: 36px; height: 36px;
          border-radius: 50%;
          overflow: hidden;
        }
        .cl-arr svg { width: 13px; height: 13px; transition: transform .55s var(--out); }
        .cl-arr svg + svg { position: absolute; transform: translate(-220%, 220%); }
        .cl a:hover .cl-arr svg:first-child { transform: translate(220%, -220%); }
        .cl a:hover .cl-arr svg + svg { transform: none; }

        /* ════════════════════════════════
           ORBIT SECTION
        ════════════════════════════════ */
        .cl-orbit-sec {
          padding: clamp(80px,12vh,140px) 0;
        }
        .cl-orbit-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 6vw, 100px);
          align-items: center;
        }
        .cl-orbit-copy h2 {
          margin: 0;
          font-size: clamp(1.9rem, 3.2vw, 2.8rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: -.035em;
        }
        .cl-orbit-copy p {
          margin: 20px 0 0;
          max-width: 38ch;
          font-size: 15px;
          line-height: 1.7;
          color: var(--dim);
        }
        .cl-lang-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 28px;
        }
        .cl-chip {
          padding: 6px 14px;
          border-radius: 99px;
          border: 1px solid var(--line);
          background: var(--panel);
          font-size: 13px;
          color: var(--dim);
          transition: color .3s, border-color .3s, background .3s;
        }
        .cl-chip:hover { color: var(--fg); border-color: rgba(255,255,255,.25); }

        /* orbit visual */
        .cl-orbit {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          max-width: 460px;
          justify-self: center;
        }
        .cl-orbit-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px solid var(--line);
        }
        .cl-orbit-ring1 { inset: 8%; }
        .cl-orbit-ring2 { inset: 24%; border-style: dashed; border-color: rgba(255,255,255,.06); }
        .cl-orbit-core {
          position: absolute;
          inset: 34%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--panel);
          border: 1px solid var(--line);
          gap: 4px;
        }
        .cl-orbit-icon {
          font-size: 22px;
          background: linear-gradient(135deg, var(--a1), var(--a2));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cl-orbit-label { font-size: 11px; color: var(--dim); letter-spacing: .06em; }
        .cl-orbit-tag {
          position: absolute;
          transform: translate(-50%, -50%);
          padding: 5px 12px;
          border-radius: 99px;
          border: 1px solid var(--line);
          background: var(--panel);
          font-size: 12.5px;
          color: var(--dim);
          white-space: nowrap;
          pointer-events: none;
        }

        /* ════════════════════════════════
           ROLE CARDS
        ════════════════════════════════ */
        .cl-roles-sec {
          padding: clamp(80px,12vh,140px) 0;
          border-top: 1px solid var(--line);
        }
        .cl-roles-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          margin-bottom: clamp(32px, 5vh, 56px);
        }
        .cl-roles-head h2 {
          margin: 0;
          font-size: clamp(1.9rem, 3.2vw, 2.8rem);
          font-weight: 300;
          line-height: 1.1;
          letter-spacing: -.035em;
          max-width: 20ch;
        }
        .cl-roles {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .cl-role {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: clamp(28px, 3.5vw, 44px);
          border: 1px solid var(--line);
          border-radius: 28px;
          background: var(--panel);
          overflow: hidden;
          min-height: clamp(320px, 42vh, 440px);
          transition: border-color .4s, transform .6s var(--out);
        }
        .cl-role:hover { border-color: rgba(255,255,255,.2); transform: translateY(-5px); }

        /* animated radial pattern on card */
        .cl-role::before {
          content: "";
          position: absolute;
          right: -40%; bottom: -40%;
          width: 110%; aspect-ratio: 1;
          border-radius: 50%;
          background: repeating-radial-gradient(circle, transparent 0 24px, rgba(255,255,255,.05) 24px 25px);
          transition: transform .9s var(--out);
        }
        .cl-role:hover::before { transform: scale(1.2); }

        /* per-card accent glow */
        .cl-role-teacher::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          background: radial-gradient(ellipse 55% 40% at 10% 90%, rgba(138,180,255,.08), transparent 65%);
        }
        .cl-role-display::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          background: radial-gradient(ellipse 55% 40% at 90% 90%, rgba(197,138,249,.08), transparent 65%);
        }

        .cl-role-top { position: relative; z-index: 1; }
        .cl-role-ico {
          display: grid;
          place-items: center;
          width: 56px; height: 56px;
          border-radius: 18px;
          border: 1px solid var(--line);
          background: rgba(255,255,255,.03);
          font-size: 24px;
          margin-bottom: 24px;
          transition: background .4s, border-color .4s, transform .5s var(--out);
        }
        .cl-role:hover .cl-role-ico { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.2); transform: rotate(-6deg) scale(1.08); }

        .cl-role h3 {
          margin: 0;
          font-size: clamp(1.4rem, 2vw, 1.9rem);
          font-weight: 400;
          letter-spacing: -.025em;
          line-height: 1.15;
        }
        .cl-role p {
          margin: 14px 0 0;
          max-width: 32ch;
          font-size: 14.5px;
          line-height: 1.65;
          color: var(--dim);
        }

        .cl-role-foot {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: var(--dim);
        }
        .cl-role .cl-arr {
          border: 1px solid var(--line);
          transition: background .4s, color .4s, border-color .4s;
        }
        .cl-role:hover .cl-arr { background: var(--fg); color: #000; border-color: var(--fg); }

        /* teacher: blue tint on hover */
        .cl-role-teacher:hover h3 { color: var(--a1); transition: color .4s; }
        /* display: purple tint on hover */
        .cl-role-display:hover h3 { color: var(--a2); transition: color .4s; }

        /* ════════════════════════════════
           STATS STRIP
        ════════════════════════════════ */
        .cl-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
          border-radius: 24px;
          overflow: hidden;
          margin: clamp(40px,6vh,72px) 0;
        }
        .cl-stat {
          background: var(--panel);
          padding: clamp(24px,3.5vw,40px);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cl-stat-n {
          font-size: clamp(2.2rem, 4vw, 3.5rem);
          font-weight: 300;
          letter-spacing: -.04em;
          background: linear-gradient(135deg, var(--a1), var(--a2));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1;
        }
        .cl-stat-l { font-size: 13.5px; color: var(--dim); }

        /* ════════════════════════════════
           HOW IT WORKS
        ════════════════════════════════ */
        .cl-how-sec {
          padding: clamp(80px,12vh,140px) 0;
          border-top: 1px solid var(--line);
        }
        .cl-how-sec h2 {
          margin: 0 0 clamp(40px,6vh,64px);
          font-size: clamp(1.9rem, 3.2vw, 2.8rem);
          font-weight: 300;
          letter-spacing: -.035em;
        }
        .cl-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          counter-reset: step;
        }
        .cl-step {
          position: relative;
          padding: clamp(24px,3vw,36px);
          border: 1px solid var(--line);
          border-radius: 24px;
          background: var(--panel);
          overflow: hidden;
          transition: border-color .4s, transform .6s var(--out);
        }
        .cl-step:hover { border-color: rgba(255,255,255,.18); transform: translateY(-4px); }
        /* connecting line between steps */
        .cl-step:not(:last-child)::after {
          content: "";
          position: absolute;
          top: clamp(28px,3.5vw,42px);
          right: -11px;
          width: 22px; height: 1px;
          background: var(--line);
          z-index: 2;
        }
        .cl-step-n {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1px solid var(--line);
          font-size: 12px;
          color: var(--a1);
          letter-spacing: .04em;
          margin-bottom: 20px;
          background: rgba(138,180,255,.06);
        }
        .cl-step h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 400;
          letter-spacing: -.02em;
        }
        .cl-step p {
          margin: 10px 0 0;
          font-size: 14px;
          line-height: 1.65;
          color: var(--dim);
        }

        /* ════════════════════════════════
           CLOSING PANEL
        ════════════════════════════════ */
        .cl-cta-sec { padding: clamp(0px,4vh,40px) 0 clamp(80px,12vh,140px); }
        .cl-cta-panel {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: clamp(48px,8vh,88px) 24px clamp(28px,4vh,48px);
          border: 1px solid var(--line);
          border-radius: 32px;
          background: var(--panel);
          overflow: hidden;
        }
        /* animated grid on hover */
        .cl-cta-panel::before {
          content: "";
          position: absolute; inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity .5s;
          background-image:
            linear-gradient(rgba(255,255,255,.11) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.11) 1px, transparent 1px);
          background-size: 44px 44px;
          -webkit-mask-image: radial-gradient(260px circle at var(--mx,50%) var(--my,50%), #000, transparent 70%);
          mask-image:         radial-gradient(260px circle at var(--mx,50%) var(--my,50%), #000, transparent 70%);
        }
        .cl-cta-panel:hover::before { opacity: 1; }
        .cl-cta-panel > * { position: relative; z-index: 1; }
        .cl-cta-panel h2 {
          margin: 0;
          font-size: clamp(1.6rem, 3.2vw, 2.6rem);
          font-weight: 300;
          letter-spacing: -.035em;
          line-height: 1.1;
        }
        .cl-cta-panel p {
          margin: 16px 0 0;
          max-width: 40ch;
          font-size: 15px;
          line-height: 1.65;
          color: var(--dim);
        }
        .cl-cta-actions {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 32px;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* ════════════════════════════════
           NOTICE STRIP
        ════════════════════════════════ */
        .cl-notice {
          margin-top: 20px;
          padding: 18px 24px;
          border-radius: 16px;
          border: 1px solid var(--line);
          background: rgba(255,255,255,.025);
          font-size: 13px;
          color: var(--dim);
          line-height: 1.6;
          text-align: left;
          display: flex;
          gap: 12px;
          align-items: flex-start;
        }
        .cl-notice-icon {
          flex: none;
          margin-top: 1px;
          width: 18px; height: 18px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          border: 1px solid rgba(138,180,255,.35);
          color: var(--a1);
          font-size: 10px;
          font-weight: 600;
        }

        /* ════════════════════════════════
           RESPONSIVE
        ════════════════════════════════ */
        @media (max-width: 860px) {
          .cl-orbit-grid  { grid-template-columns: 1fr; }
          .cl-orbit       { max-width: 320px; margin: 0 auto; order: -1; }
          .cl-roles       { grid-template-columns: 1fr; }
          .cl-steps       { grid-template-columns: 1fr; }
          .cl-step:not(:last-child)::after { display: none; }
          .cl-stats       { grid-template-columns: 1fr; }
          .cl-roles-head  { flex-direction: column; align-items: flex-start; }
        }
        @media (max-width: 520px) {
          .cl-wrap { width: calc(100% - 36px); }
          .cl-cta-panel { padding: 44px 20px 32px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cl *, .cl *::before, .cl *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      {/* ══ HERO ══════════════════════════════════════════ */}
      <section className="cl-hero">
        <div className={`cl-badge cl-in`} style={{ "--d": ".1s" } as React.CSSProperties}>
          <span className="cl-badge-dot" />
          Vernacular Education Platform
        </div>
        <h1 className={`cl-hero-title cl-in`} style={{ "--d": ".25s" } as React.CSSProperties}>
          Live<br /><em>Classroom</em>
        </h1>
        <p className={`cl-hero-sub cl-in`} style={{ "--d": ".4s" } as React.CSSProperties}>
          Break language barriers in real time. Speak naturally in English — students
          follow along in whichever of eight languages they think in best.
        </p>
        <div className={`cl-hero-actions cl-in`} style={{ "--d": ".55s" } as React.CSSProperties}>
          <Link href="/classroom/teacher" className="cl-btn">
            <span>Open Teacher Console</span>
            <Arrow />
          </Link>
          <Link href="/classroom/display" className="cl-btn-ghost">
            Student display →
          </Link>
        </div>
      </section>

      {/* ══ ORBIT ═════════════════════════════════════════ */}
      <section className="cl-orbit-sec">
        <div className="cl-wrap cl-orbit-grid">
          <div className="cl-orbit-copy">
            <h2 className="cl-in" style={{ "--d": ".1s" } as React.CSSProperties}>
              Eight languages.<br />One voice.
            </h2>
            <p className="cl-in" style={{ "--d": ".2s" } as React.CSSProperties}>
              Your words leave the microphone in English and arrive at every student's
              screen in the language they grew up with — with no extra effort from you.
            </p>
            <div className="cl-lang-chips cl-in" style={{ "--d": ".3s" } as React.CSSProperties}>
              {languages.map(l => (
                <span key={l} className="cl-chip">{l}</span>
              ))}
            </div>
          </div>
          <LangOrbit />
        </div>
      </section>

      {/* ══ STATS ═════════════════════════════════════════ */}
      <div className="cl-wrap">
        <div className="cl-stats">
          {[
            { n: 8,    suffix: "",   label: "Supported languages"   },
            { n: 0,    suffix: "ms", label: "Added latency target"  },
            { n: 100,  suffix: "%",  label: "Browser-native, no app required" },
          ].map(s => (
            <div key={s.label} className="cl-stat">
              <div className="cl-stat-n">
                {s.n === 0 ? "<50" : <Count to={s.n} suffix={s.suffix} />}
              </div>
              <div className="cl-stat-l">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ ROLE CARDS ════════════════════════════════════ */}
      <section className="cl-roles-sec">
        <div className="cl-wrap">
          <div className="cl-roles-head">
            <h2 className="cl-in" style={{ "--d": ".1s" } as React.CSSProperties}>
              Choose your role<br />and step in.
            </h2>
          </div>
          <div className="cl-roles">

            {/* Teacher card */}
            <Link href="/classroom/teacher" className="cl-role cl-role-teacher" data-spot>
              <div className="cl-role-top">
                <div className="cl-role-ico">🎙</div>
                <h3>I am the Teacher</h3>
                <p>
                  Open the console, grant mic access, and teach exactly as you normally
                  would. VEdu transcribes and broadcasts your speech automatically.
                </p>
              </div>
              <div className="cl-role-foot">
                <span>Open Teacher Console</span>
                <Arrow />
              </div>
            </Link>

            {/* Display card */}
            <Link href="/classroom/display" className="cl-role cl-role-display" data-spot>
              <div className="cl-role-top">
                <div className="cl-role-ico">◉</div>
                <h3>Open Display Screen</h3>
                <p>
                  Project this onto the classroom screen or share it with students.
                  They select their own language and hear live audio pronunciation too.
                </p>
              </div>
              <div className="cl-role-foot">
                <span>Open Student Display</span>
                <Arrow />
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ═══════════════════════════════════ */}
      <section className="cl-how-sec">
        <div className="cl-wrap">
          <h2 className="cl-in" style={{ "--d": ".1s" } as React.CSSProperties}>
            Up and running in three steps.
          </h2>
          <div className="cl-steps">
            {steps.map((s, k) => (
              <div key={s.n} className="cl-step cl-in" style={{ "--d": `${.1 + k * .12}s` } as React.CSSProperties}>
                <div className="cl-step-n">{s.n}</div>
                <h3>{s.label}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>

          <div className="cl-notice cl-in" style={{ "--d": ".5s" } as React.CSSProperties}>
            <span className="cl-notice-icon">i</span>
            <span>
              Both the Teacher Console and the Display Screen must be open in the same browser
              on the same origin. A stable internet connection is required for real-time translation.
            </span>
          </div>
        </div>
      </section>

      {/* ══ CLOSING CTA ════════════════════════════════════ */}
      <section className="cl-cta-sec">
        <div className="cl-wrap">
          <div className="cl-cta-panel" data-spot>
            <h2>Ready to teach without barriers?</h2>
            <p>Open the Teacher Console on your device and the Display Screen on the projector — that's all it takes.</p>
            <div className="cl-cta-actions">
              <Link href="/classroom/teacher" className="cl-btn">
                <span>Teacher Console</span>
                <Arrow />
              </Link>
              <Link href="/classroom/display" className="cl-btn-ghost">
                Student display →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}