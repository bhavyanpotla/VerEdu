// "use client";

// import { useEffect, useState } from "react";
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
//   LineChart, Line, ResponsiveContainer,
// } from "recharts";
// import { getEvents } from "@/lib/tracker";

// type Ev = {
//   type: string;
//   language: string;
//   topic?: string;
//   score?: number;
//   total?: number;
//   ts: number;
// };

// const NAMES: Record<string, string> = {
//   en: "English", hi: "Hindi", bn: "Bengali", mr: "Marathi",
//   te: "Telugu", ta: "Tamil", gu: "Gujarati", kn: "Kannada",
// };

// function Stat({ label, value }: { label: string; value: string | number }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <p className="text-sm text-slate-500">{label}</p>
//       <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
//     </div>
//   );
// }

// export default function DashboardPage() {
//   const [events, setEvents] = useState<Ev[]>([]);
//   const [ready, setReady] = useState(false);

//   useEffect(() => {
//     setEvents(getEvents() as Ev[]);
//     setReady(true);
//   }, []);

//   const count = (t: string) => events.filter((e) => e.type === t).length;
//   const quizzes = events.filter((e) => e.type === "quiz" && e.total);
//   const avg = quizzes.length
//     ? Math.round(
//         (quizzes.reduce((s, e) => s + ((e.score || 0) / (e.total || 1)) * 100, 0) /
//           quizzes.length)
//       )
//     : 0;

//   const perLang = Object.keys(NAMES)
//     .map((code) => ({
//       name: NAMES[code],
//       activity: events.filter((e) => e.language === code).length,
//     }))
//     .filter((d) => d.activity > 0);

//   const scoreLine = quizzes.map((e, i) => ({
//     name: `Quiz ${i + 1}`,
//     percent: Math.round(((e.score || 0) / (e.total || 1)) * 100),
//   }));

//   function clearData() {
//     try {
//       localStorage.removeItem("vedu_events");
//     } catch {}
//     setEvents([]);
//   }

//   if (!ready) return <div className="p-10 text-slate-500">Loading...</div>;

//   return (
//     <div className="mx-auto max-w-6xl px-4 py-10">
//       <div className="mb-8 flex items-center justify-between">
//         <h1 className="text-3xl font-bold">Learning Dashboard</h1>
//         <button
//           onClick={clearData}
//           className="rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
//         >
//           Clear data
//         </button>
//       </div>

//       {events.length === 0 ? (
//         <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
//           No activity yet. Try Translate, Lesson or Quiz, then come back here.
//         </div>
//       ) : (
//         <>
//           <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
//             <Stat label="Translations" value={count("translate")} />
//             <Stat label="Lessons" value={count("lesson")} />
//             <Stat label="Quizzes" value={count("quiz")} />
//             <Stat label="Classroom" value={count("classroom") + count("pdf")} />
//             <Stat label="Avg quiz score" value={`${avg}%`} />
//           </div>

//           <div className="mt-8 grid gap-6 md:grid-cols-2">
//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <h2 className="mb-4 font-semibold">Activity per language</h2>
//               <div className="h-64">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={perLang}>
//                     <CartesianGrid strokeDasharray="3 3" />
//                     <XAxis dataKey="name" />
//                     <YAxis allowDecimals={false} />
//                     <Tooltip />
//                     <Bar dataKey="activity" fill="#4f46e5" radius={[6, 6, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </div>

//             <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//               <h2 className="mb-4 font-semibold">Quiz scores over time</h2>
//               {scoreLine.length === 0 ? (
//                 <p className="text-sm text-slate-500">Take a quiz to see scores here.</p>
//               ) : (
//                 <div className="h-64">
//                   <ResponsiveContainer width="100%" height="100%">
//                     <LineChart data={scoreLine}>
//                       <CartesianGrid strokeDasharray="3 3" />
//                       <XAxis dataKey="name" />
//                       <YAxis domain={[0, 100]} />
//                       <Tooltip />
//                       <Line type="monotone" dataKey="percent" stroke="#4f46e5" strokeWidth={3} />
//                     </LineChart>
//                   </ResponsiveContainer>
//                 </div>
//               )}
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getEvents } from "@/lib/tracker";

type Ev = {
  type: string;
  language: string;
  topic?: string;
  score?: number;
  total?: number;
  ts: number;
};

const NAMES: Record<string, string> = {
  en: "English", hi: "Hindi", bn: "Bengali", mr: "Marathi",
  te: "Telugu", ta: "Tamil", gu: "Gujarati", kn: "Kannada",
};
const NATIVE: Record<string, string> = {
  en: "En", hi: "हिं", bn: "বা", mr: "मरा", te: "తె", ta: "த", gu: "ગુ", kn: "ಕ",
};
const LC: Record<string, string> = {
  en: "#e5e7eb", hi: "#8ab4ff", bn: "#c58af9", mr: "#67e8f9",
  te: "#4ade80", ta: "#fbbf24", gu: "#f9a8d4", kn: "#86efac",
};
const TYPES: Record<string, { label: string; color: string; xp: number; icon: string }> = {
  translate: { label: "Translations", color: "#8ab4ff", xp: 10, icon: "🌐" },
  lesson: { label: "Lessons", color: "#4ade80", xp: 20, icon: "📖" },
  quiz: { label: "Quizzes", color: "#fbbf24", xp: 15, icon: "🎯" },
  classroom: { label: "Classroom", color: "#c58af9", xp: 5, icon: "🏫" },
  pdf: { label: "PDFs", color: "#f9a8d4", xp: 25, icon: "📄" },
};
const TITLES = ["Curious", "Explorer", "Scholar", "Linguist", "Polyglot", "Sage", "Legend"];
const DAY = 864e5;
const EASE = "cubic-bezier(.16,1,.3,1)";

/* ── helpers ── */
const dayKey = (t: number | Date) => {
  const d = typeof t === "number" ? new Date(t) : t;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const rgba = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const hourLabel = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const ago = (t: number) => {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  const d = Math.floor(s / 86400);
  return d < 30 ? `${d}d ago` : new Date(t).toLocaleDateString();
};
const pctOf = (e: Ev) => Math.round(((e.score || 0) / (e.total || 1)) * 100);
const xpOf = (e: Ev) =>
  (TYPES[e.type]?.xp ?? 5) + (e.type === "quiz" && e.total ? Math.round(pctOf(e) / 10) : 0);

function makeSample(now: number): Ev[] {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const langs = ["hi", "hi", "hi", "ta", "ta", "bn", "mr", "te", "gu", "kn", "en"];
  const types = ["translate", "translate", "translate", "lesson", "lesson", "quiz", "quiz", "classroom", "pdf"];
  const topics = ["Photosynthesis", "Fractions", "Water cycle", "Solar system", "Grammar basics", "Indian history", "Algebra intro", "Ecosystems"];
  const out: Ev[] = [];
  for (let d = 59; d >= 0; d--) {
    if (rnd() < (d % 7 === 6 ? 0.55 : 0.22)) continue;
    const n = 1 + Math.floor(rnd() * 5);
    for (let k = 0; k < n; k++) {
      const type = types[Math.floor(rnd() * types.length)];
      const dt = new Date(now - d * DAY);
      dt.setHours(rnd() < 0.55 ? 18 + Math.floor(rnd() * 5) : 7 + Math.floor(rnd() * 4), Math.floor(rnd() * 60));
      if (dt.getTime() > now) continue;
      const ev: Ev = { type, language: langs[Math.floor(rnd() * langs.length)], topic: topics[Math.floor(rnd() * topics.length)], ts: dt.getTime() };
      if (type === "quiz") {
        ev.total = 10;
        ev.score = Math.max(3, Math.min(10, Math.round(5 + ((60 - d) / 60) * 3.5 + rnd() * 2.5)));
      }
      out.push(ev);
    }
  }
  return out.sort((a, b) => a.ts - b.ts);
}

/* ── animated number ── */
function useCountUp(target: number, dur = 900) {
  const [v, setV] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target); from.current = target; return;
    }
    const s = performance.now(), a = from.current;
    let raf = 0;
    const f = (now: number) => {
      const k = Math.min(1, (now - s) / dur);
      const val = a + (target - a) * (1 - Math.pow(1 - k, 3));
      setV(val); from.current = val;
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [target, dur]);
  return v;
}
function Num({ value, suffix = "" }: { value: number; suffix?: string }) {
  return <>{Math.round(useCountUp(value))}{suffix}</>;
}

function Ring({ pct, size = 120, stroke = 10, color, children }: { pct: number; size?: number; stroke?: number; color: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.max(0, Math.min(1, pct)))}
          style={{ transition: `stroke-dashoffset 1.3s ${EASE}`, filter: `drop-shadow(0 0 6px ${rgba(color, 0.5)})` }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

function Panel({ title, sub, right, children, className = "", delay = 0 }: { title: string; sub?: string; right?: React.ReactNode; children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <section className={`vd-up rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur ${className}`} style={{ ["--d" as any]: `${delay}s` }}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-medium tracking-tight text-slate-100">{title}</h2>
          {sub && <p className="mt-0.5 text-xs text-slate-500">{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

export default function DashboardPage() {
  const [events, setEvents] = useState<Ev[]>([]);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [demo, setDemo] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => { setNow(Date.now()); }, []);

  const [range, setRange] = useState<"7d" | "30d" | "all">("30d");
  const [lang, setLang] = useState<string | null>(null);
  const [type, setType] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [hLang, setHLang] = useState<string | null>(null);
  const [hHour, setHHour] = useState<number | null>(null);
  const [hDay, setHDay] = useState<{ key: string; n: number } | null>(null);
  const [hQ, setHQ] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    setEvents(getEvents() as Ev[]);
    setReady(true);
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const all = useMemo(() => (demo ? makeSample(now) : events).slice().sort((a, b) => a.ts - b.ts), [demo, events, now]);

  /* ── filtered views (each visual ignores the filter it controls) ── */
  const cutoff = range === "7d" ? now - 7 * DAY : range === "30d" ? now - 30 * DAY : 0;
  const base = useMemo(() => all.filter((e) => e.ts >= cutoff), [all, cutoff]);
  const pass = (e: Ev, l: string | null, t: string | null, d: string | null) =>
    (!l || e.language === l) && (!t || e.type === t) && (!d || dayKey(e.ts) === d);
  const view = useMemo(() => base.filter((e) => pass(e, lang, type, day)), [base, lang, type, day]);
  const langView = useMemo(() => base.filter((e) => pass(e, null, type, day)), [base, type, day]);
  const typeView = useMemo(() => base.filter((e) => pass(e, lang, null, day)), [base, lang, day]);
  const heatSrc = useMemo(() => all.filter((e) => pass(e, lang, type, null)), [all, lang, type]);

  /* ── level / xp / streak (lifetime) ── */
  const xp = useMemo(() => all.reduce((s, e) => s + xpOf(e), 0), [all]);
  const lvl = Math.floor(Math.sqrt(xp / 40)) + 1;
  const lvlStart = 40 * (lvl - 1) ** 2, lvlEnd = 40 * lvl ** 2;
  const lvlPct = (xp - lvlStart) / (lvlEnd - lvlStart);

  const { streak, best } = useMemo(() => {
    const days = new Set(all.map((e) => dayKey(e.ts)));
    let cur = 0;
    let t = now;
    if (!days.has(dayKey(t))) t -= DAY;
    while (days.has(dayKey(t))) { cur++; t -= DAY; }
    const sorted = Array.from(days).sort();
    let b = 0, run = 0, prev = 0;
    sorted.forEach((k) => {
      const [y, m, d] = k.split("-").map(Number);
      const ts = new Date(y, m - 1, d).getTime();
      run = prev && Math.round((ts - prev) / DAY) === 1 ? run + 1 : 1;
      prev = ts; b = Math.max(b, run);
    });
    return { streak: cur, best: b };
  }, [all, now]);

  /* ── per-visual data ── */
  const quizzes = useMemo(() => view.filter((e) => e.type === "quiz" && e.total), [view]);
  const avg = quizzes.length ? Math.round(quizzes.reduce((s, e) => s + pctOf(e), 0) / quizzes.length) : 0;
  const typeCount = (t: string) => typeView.filter((e) => e.type === t).length;
  const typeTotal = typeView.length || 1;

  const langCounts = useMemo(() => Object.keys(NAMES).map((c) => ({ code: c, n: langView.filter((e) => e.language === c).length })), [langView]);
  const langMax = Math.max(1, ...langCounts.map((l) => l.n));
  const langSum = langCounts.reduce((s, l) => s + l.n, 0) || 1;

  const hours = useMemo(() => {
    const h = new Array(24).fill(0);
    view.forEach((e) => h[new Date(e.ts).getHours()]++);
    return h as number[];
  }, [view]);
  const hourMax = Math.max(1, ...hours);

  const heat = useMemo(() => {
    const m = new Map<string, number>();
    heatSrc.forEach((e) => m.set(dayKey(e.ts), (m.get(dayKey(e.ts)) || 0) + 1));
    const today = new Date(now);
    const start = new Date(today);
    start.setDate(today.getDate() - today.getDay() - 19 * 7);
    const cells: { key: string; n: number; future: boolean; i: number }[] = [];
    for (let i = 0; i < 140; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      cells.push({ key: dayKey(d), n: m.get(dayKey(d)) || 0, future: d.getTime() > now, i });
    }
    return { cells, max: Math.max(1, ...Array.from(m.values())) };
  }, [heatSrc, now]);

  const accent = lang ? LC[lang] : "#8ab4ff";

  /* ── insights + achievements ── */
  const insights = useMemo(() => {
    const out: { icon: string; text: string }[] = [];
    const top = [...langCounts].sort((a, b) => b.n - a.n)[0];
    if (top && top.n > 0 && !lang) out.push({ icon: "🗣️", text: `${NAMES[top.code]} is your most-used language — ${Math.round((top.n / langSum) * 100)}% of activity.` });
    const ph = hours.indexOf(Math.max(...hours));
    if (view.length > 2) out.push({ icon: ph >= 21 || ph < 4 ? "🦉" : ph < 12 ? "🌅" : "🌆", text: `You learn most around ${hourLabel(ph)}.` });
    const dow = new Array(7).fill(0);
    view.forEach((e) => dow[new Date(e.ts).getDay()]++);
    if (view.length > 4) out.push({ icon: "📅", text: `${["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][dow.indexOf(Math.max(...dow))]} are your busiest day.` });
    if (quizzes.length >= 4) {
      const h = Math.floor(quizzes.length / 2);
      const a = (arr: Ev[]) => arr.reduce((s, e) => s + pctOf(e), 0) / arr.length;
      const diff = Math.round(a(quizzes.slice(-h)) - a(quizzes.slice(0, h)));
      out.push({ icon: diff >= 0 ? "📈" : "📉", text: diff >= 0 ? `Quiz scores are up ${diff} points compared with your earlier quizzes.` : `Quiz scores dipped ${Math.abs(diff)} points lately — a quick revision lesson could help.` });
    }
    return out.length ? out : [{ icon: "✨", text: "Keep learning — more activity unlocks personal insights." }];
  }, [langCounts, langSum, hours, view, quizzes, lang]);

  const badges = useMemo(() => {
    const langsUsed = new Set(all.filter((e) => e.language !== "en").map((e) => e.language)).size;
    const lessons = all.filter((e) => e.type === "lesson").length;
    const qs = all.filter((e) => e.type === "quiz" && e.total);
    const qAvg = qs.length ? qs.reduce((s, e) => s + pctOf(e), 0) / qs.length : 0;
    const hr = (e: Ev) => new Date(e.ts).getHours();
    return [
      { icon: "🌱", name: "First steps", hint: "Do anything once", ok: all.length > 0 },
      { icon: "🔥", name: "On fire", hint: `3-day streak (best ${best})`, ok: best >= 3 },
      { icon: "🌍", name: "Polyglot", hint: `3 languages (${langsUsed})`, ok: langsUsed >= 3 },
      { icon: "💯", name: "Perfectionist", hint: "Score 100% on a quiz", ok: qs.some((e) => pctOf(e) === 100) },
      { icon: "🧠", name: "Sharp mind", hint: "80%+ average, 3+ quizzes", ok: qs.length >= 3 && qAvg >= 80 },
      { icon: "📚", name: "Bookworm", hint: `5 lessons (${lessons})`, ok: lessons >= 5 },
      { icon: "🦉", name: "Night owl", hint: "Learn after 10 PM", ok: all.some((e) => hr(e) >= 22 || hr(e) < 4) },
      { icon: "🌅", name: "Early bird", hint: "Learn 4–7 AM", ok: all.some((e) => hr(e) >= 4 && hr(e) < 8) },
    ];
  }, [all, best]);

  /* ── quiz trend geometry ── */
  const qPts = useMemo(() => {
    const W = 600, H = 220, pl = 34, pr = 14, pt = 16, pb = 26;
    const list = quizzes.slice(-40);
    return list.map((e, i) => ({
      x: pl + (list.length === 1 ? (W - pl - pr) / 2 : (i * (W - pl - pr)) / (list.length - 1)),
      y: pt + (1 - pctOf(e) / 100) * (H - pt - pb),
      p: pctOf(e), e,
    }));
  }, [quizzes]);
  const qPath = qPts.map((p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const c = (qPts[i - 1].x + p.x) / 2;
    return `C${c},${qPts[i - 1].y} ${c},${p.y} ${p.x},${p.y}`;
  }).join(" ");
  const qArea = qPts.length > 1 ? `${qPath} L${qPts[qPts.length - 1].x},194 L${qPts[0].x},194 Z` : "";
  const hq = hQ !== null ? qPts[hQ] : qPts[qPts.length - 1];

  /* ── actions ── */
  const toggle = <T,>(cur: T | null, v: T, set: (x: T | null) => void) => set(cur === v ? null : v);
  const activeFilters = [lang && { k: "lang", label: NAMES[lang], clear: () => setLang(null) }, type && { k: "type", label: TYPES[type].label, clear: () => setType(null) }, day && { k: "day", label: new Date(day + "T00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" }), clear: () => setDay(null) }].filter(Boolean) as { k: string; label: string; clear: () => void }[];
  const resetAll = () => { setLang(null); setType(null); setDay(null); };

  const exportJson = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(all, null, 2)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = "learning-activity.json";
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  };
  const clearData = () => {
    if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 3000); return; }
    try { localStorage.removeItem("vedu_events"); } catch {}
    setEvents([]); setConfirm(false); resetAll();
  };

  if (!ready) return <div className="grid min-h-[60vh] place-items-center bg-[#05050a] text-slate-500">Loading…</div>;

  const empty = all.length === 0;
  const R_IN = 46, R_LEN = 88;

  return (
    <div className="vd relative min-h-screen overflow-x-clip bg-[#05050a] text-slate-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&display=swap');
        .vd{font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
        .vd-up{animation:vd-up .8s ${EASE} both;animation-delay:var(--d,0s)}
        @keyframes vd-up{from{opacity:0;transform:translateY(18px)}}
        .vd-cell{animation:vd-pop .5s ${EASE} both;animation-delay:calc(var(--i)*5ms)}
        @keyframes vd-pop{from{opacity:0;transform:scale(.2)}}
        @keyframes vd-flame{0%,100%{transform:scale(1) rotate(-3deg)}50%{transform:scale(1.15) rotate(3deg)}}
        @keyframes vd-glow{50%{opacity:.5;transform:scale(1.08)}}
        @keyframes vd-float{50%{transform:translateY(-8px)}}
        .vd-flame{display:inline-block;animation:vd-flame 1.6s ease-in-out infinite}
        .vd-orb{animation:vd-glow 4s ease-in-out infinite}
        .vd-aurora{position:absolute;inset:0;pointer-events:none;background:
          radial-gradient(ellipse 50% 35% at 15% 0%,${rgba(accent, 0.16)},transparent 70%),
          radial-gradient(ellipse 40% 30% at 90% 20%,rgba(197,138,249,.1),transparent 70%);transition:background 1.2s}
        .vd-scroll::-webkit-scrollbar{height:6px}.vd-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:9px}
        @media (prefers-reduced-motion:reduce){.vd *{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <div className="vd-aurora" />

      <div className="relative mx-auto max-w-6xl px-4 py-10">
        {/* header */}
        <header className="vd-up mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[.18em] text-slate-500">Your progress</p>
            <h1 className="text-3xl font-light tracking-tight sm:text-4xl">Learning Dashboard</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1">
              {(["7d", "30d", "all"] as const).map((r) => (
                <button key={r} onClick={() => setRange(r)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${range === r ? "bg-white text-black" : "text-slate-400 hover:text-white"}`}>
                  {r === "all" ? "All time" : r === "7d" ? "7 days" : "30 days"}
                </button>
              ))}
            </div>
            {!empty && (
              <>
                <button onClick={exportJson} className="rounded-full border border-white/10 px-3.5 py-2 text-xs text-slate-300 hover:bg-white/5">Export</button>
                {!demo && (
                  <button onClick={clearData} className={`rounded-full border px-3.5 py-2 text-xs transition ${confirm ? "border-red-400 bg-red-500/20 text-red-200" : "border-red-400/25 text-red-300 hover:bg-red-500/10"}`}>
                    {confirm ? "Click again to confirm" : "Clear data"}
                  </button>
                )}
              </>
            )}
          </div>
        </header>

        {demo && (
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-2.5 text-xs text-amber-200">
            <span>Showing sample data — nothing is saved.</span>
            <button onClick={() => { setDemo(false); resetAll(); }} className="font-semibold underline-offset-2 hover:underline">Exit preview</button>
          </div>
        )}

        {empty ? (
          <div className="vd-up grid place-items-center rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-20 text-center">
            <div className="relative mb-6 grid h-28 w-28 place-items-center" style={{ animation: "vd-float 5s ease-in-out infinite" }}>
              <div className="vd-orb absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle,${rgba("#8ab4ff", 0.4)},transparent 70%)` }} />
              <span className="relative text-5xl">🏀</span>
            </div>
            <h2 className="text-xl font-light">Nothing here yet</h2>
            <p className="mt-2 max-w-sm text-sm text-slate-400">Try Translate, Lesson, Quiz or Classroom, then come back — your streaks, levels and charts will light up.</p>
            <button onClick={() => setDemo(true)} className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:scale-[1.03]">Preview with sample data</button>
          </div>
        ) : (
          <>
            {/* active filters */}
            {activeFilters.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">Filtering by</span>
                {activeFilters.map((f) => (
                  <button key={f.k} onClick={f.clear} className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200 hover:border-red-300/40">
                    {f.label}<span className="text-slate-500 group-hover:text-red-300">×</span>
                  </button>
                ))}
                <button onClick={resetAll} className="text-xs text-slate-500 underline-offset-2 hover:text-slate-300 hover:underline">Reset</button>
              </div>
            )}

            {/* heatmap + language bloom */}
            <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
              <Panel title="Consistency map" sub="Last 20 weeks · click a day to focus on it" delay={0.05}
                right={<div className="hidden items-center gap-1 text-[10px] text-slate-500 sm:flex">Less{[0.08, 0.3, 0.55, 0.8, 1].map((a) => <i key={a} className="h-2.5 w-2.5 rounded-[3px]" style={{ background: rgba(accent, a) }} />)}More</div>}>
                <div className="vd-scroll overflow-x-auto pb-1">
                  <div className="grid w-max gap-[4px]" style={{ gridTemplateRows: "repeat(7,16px)", gridAutoFlow: "column" }} onMouseLeave={() => setHDay(null)}>
                    {heat.cells.map((c) =>
                      c.future ? <i key={c.key} className="h-4 w-4" /> : (
                        <button key={c.key} aria-label={`${c.key}: ${c.n} activities`}
                          onMouseEnter={() => setHDay({ key: c.key, n: c.n })} onClick={() => toggle(day, c.key, setDay)}
                          className="vd-cell h-4 w-4 rounded-[4px] transition-transform duration-200 hover:scale-150"
                          style={{
                            ["--i" as any]: c.i,
                            background: c.n === 0 ? "rgba(255,255,255,.06)" : rgba(accent, 0.25 + 0.75 * (c.n / heat.max)),
                            outline: day === c.key ? "2px solid #fff" : "none", outlineOffset: 1,
                          }} />
                      )
                    )}
                  </div>
                </div>
                <p className="mt-3 h-4 text-xs text-slate-400">
                  {hDay ? `${new Date(hDay.key + "T00:00").toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })} — ${hDay.n} ${hDay.n === 1 ? "activity" : "activities"}` : `${heat.cells.filter((c) => c.n > 0).length} active days in the last 20 weeks`}
                </p>
              </Panel>

              <Panel title="Language bloom" sub="Hover to inspect · click to filter" delay={0.12}>
                <svg viewBox="-150 -150 300 300" className="mx-auto w-full max-w-[300px]" onMouseLeave={() => setHLang(null)}>
                  <circle r={R_IN - 10} fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" />
                  {langCounts.map((l, i) => {
                    const a = (i / langCounts.length) * 360, h = (l.n / langMax) * R_LEN;
                    const dim = (hLang && hLang !== l.code) || (lang && lang !== l.code);
                    return (
                      <g key={l.code} transform={`rotate(${a})`} style={{ cursor: "pointer" }}
                        onMouseEnter={() => setHLang(l.code)} onClick={() => toggle(lang, l.code, setLang)}>
                        <line y1={-R_IN} y2={-(R_IN + R_LEN)} stroke="transparent" strokeWidth={30} />
                        <line y1={-R_IN} y2={-(R_IN + R_LEN)} stroke="rgba(255,255,255,.05)" strokeWidth={16} strokeLinecap="round" />
                        <line y1={-R_IN} y2={-(R_IN + R_LEN)} stroke={LC[l.code]} strokeWidth={16} strokeLinecap="round"
                          strokeDasharray={`${on ? Math.max(h, 0.1) : 0.1} 999`}
                          style={{ transition: `stroke-dasharray 1.1s ${EASE}, opacity .3s`, opacity: dim ? 0.25 : 1, filter: !dim && l.n ? `drop-shadow(0 0 5px ${rgba(LC[l.code], 0.55)})` : "none" }} />
                        <text y={-(R_IN + R_LEN + 12)} textAnchor="middle" fontSize="10" fill={LC[l.code]} opacity={dim ? 0.3 : 0.9}
                          transform={`rotate(${-a} 0 ${-(R_IN + R_LEN + 12)})`}>{NATIVE[l.code]}</text>
                      </g>
                    );
                  })}
                  {(() => {
                    const c = hLang ?? lang;
                    const row = c ? langCounts.find((l) => l.code === c)! : null;
                    return (
                      <g textAnchor="middle" style={{ pointerEvents: "none" }}>
                        <text y={row ? -2 : 4} fontSize="22" fontWeight="300" fill="#f1f1ef">{row ? row.n : langSum === 1 && !langCounts.some((l) => l.n) ? 0 : langSum}</text>
                        <text y={14} fontSize="8.5" fill={row ? LC[row.code] : "#8b8b92"}>{row ? `${NAMES[row.code]} · ${Math.round((row.n / langSum) * 100)}%` : "activities"}</text>
                      </g>
                    );
                  })()}
                </svg>
              </Panel>
            </div>

            {/* hero row */}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <Panel title="Level" sub={`${xp.toLocaleString()} XP total`} delay={0.2}>
                <div className="flex items-center gap-5">
                  <Ring pct={on ? lvlPct : 0} size={112} color="#8ab4ff">
                    <div><p className="text-3xl font-light leading-none"><Num value={lvl} /></p><p className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">level</p></div>
                  </Ring>
                  <div className="min-w-0">
                    <p className="text-lg font-light">{TITLES[Math.min(TITLES.length - 1, lvl - 1)]}</p>
                    <p className="mt-1 text-xs text-slate-500">{Math.max(0, lvlEnd - xp)} XP to level {lvl + 1}</p>
                  </div>
                </div>
              </Panel>

              <Panel title="Streak" sub="Days in a row" delay={0.26}>
                <div className="flex items-center gap-5">
                  <div className="text-5xl"><span className={streak > 0 ? "vd-flame" : "opacity-30"}>🔥</span></div>
                  <div>
                    <p className="text-4xl font-light leading-none"><Num value={streak} /><span className="ml-1 text-base text-slate-500">days</span></p>
                    <p className="mt-2 text-xs text-slate-500">Best streak: {best} {best === 1 ? "day" : "days"}</p>
                  </div>
                </div>
              </Panel>

              <Panel title="Quiz accuracy" sub={quizzes.length ? `${quizzes.length} quizzes in view` : "No quizzes in view"} delay={0.32}>
                <div className="flex items-center gap-5">
                  <Ring pct={on ? avg / 100 : 0} size={112} color={avg >= 80 ? "#4ade80" : avg >= 50 ? "#fbbf24" : "#f87171"}>
                    <p className="text-2xl font-light"><Num value={avg} suffix="%" /></p>
                  </Ring>
                  <p className="text-xs leading-relaxed text-slate-500">{avg >= 80 ? "Mastery zone — brilliant work." : avg >= 50 ? "Solid progress. Review a lesson to climb higher." : quizzes.length ? "Keep practising — it gets easier." : "Take a quiz to see your score."}</p>
                </div>
              </Panel>
            </div>

            {/* activity types (click to filter) */}
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">
              {Object.entries(TYPES).map(([k, t], i) => {
                const n = typeCount(k), active = type === k;
                return (
                  <button key={k} onClick={() => toggle(type, k, setType)}
                    className={`vd-up group relative overflow-hidden rounded-2xl border p-4 text-left transition duration-300 hover:-translate-y-1 ${active ? "border-white/40 bg-white/[0.08]" : "border-white/10 bg-white/[0.03] hover:border-white/25"} ${type && !active ? "opacity-50" : ""}`}
                    style={{ ["--d" as any]: `${0.38 + i * 0.05}s` }}>
                    <span className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl transition group-hover:opacity-60" style={{ background: t.color }} />
                    <p className="text-lg">{t.icon}</p>
                    <p className="mt-2 text-3xl font-light"><Num value={n} /></p>
                    <p className="text-xs text-slate-500">{t.label}</p>
                    <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full" style={{ width: on ? `${(n / typeTotal) * 100}%` : 0, background: t.color, transition: `width 1s ${EASE}` }} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* quiz trend + clock */}
            <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
              <Panel title="Mastery curve" sub="Scrub across your quizzes" delay={0.5}>
                {qPts.length === 0 ? (
                  <p className="grid h-52 place-items-center text-sm text-slate-500">Take a quiz to see your curve here.</p>
                ) : (
                  <>
                    <p className="mb-2 h-5 text-xs text-slate-400">
                      <span className="font-semibold" style={{ color: hq.p >= 80 ? "#4ade80" : hq.p >= 50 ? "#fbbf24" : "#f87171" }}>{hq.p}%</span>
                      {" · "}{hq.e.topic || "Quiz"} · {NAMES[hq.e.language] ?? hq.e.language} · {ago(hq.e.ts)}
                    </p>
                    <svg viewBox="0 0 600 220" className="w-full"
                      onMouseLeave={() => setHQ(null)}
                      onMouseMove={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        const x = ((e.clientX - r.left) / r.width) * 600;
                        let bi = 0, bd = 1e9;
                        qPts.forEach((p, i) => { const d = Math.abs(p.x - x); if (d < bd) { bd = d; bi = i; } });
                        setHQ(bi);
                      }}>
                      <defs>
                        <linearGradient id="qa" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#fbbf24" stopOpacity=".35" /><stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {[0, 50, 100].map((v) => {
                        const y = 16 + (1 - v / 100) * 178;
                        return <g key={v}><line x1="34" x2="586" y1={y} y2={y} stroke="rgba(255,255,255,.07)" /><text x="26" y={y + 3} textAnchor="end" fontSize="9" fill="#6b6b73">{v}</text></g>;
                      })}
                      <line x1="34" x2="586" y1={16 + 0.2 * 178} y2={16 + 0.2 * 178} stroke="#4ade80" strokeOpacity=".5" strokeDasharray="4 4" />
                      <text x="586" y={16 + 0.2 * 178 - 4} textAnchor="end" fontSize="9" fill="#4ade80" opacity=".7">mastery 80%</text>
                      {qArea && <path d={qArea} fill="url(#qa)" style={{ opacity: on ? 1 : 0, transition: "opacity 1.2s .5s" }} />}
                      <path d={qPath} fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" pathLength={1}
                        strokeDasharray={1} strokeDashoffset={on ? 0 : 1} style={{ transition: `stroke-dashoffset 1.6s ${EASE}`, filter: "drop-shadow(0 0 6px rgba(251,191,36,.5))" }} />
                      {qPts.map((p, i) => (
                        <circle key={i} cx={p.x} cy={p.y} r={hQ === i || (hQ === null && i === qPts.length - 1) ? 6 : 3} fill="#05050a" stroke="#fbbf24" strokeWidth="2" style={{ transition: "r .2s" }} />
                      ))}
                      {hQ !== null && <line x1={hq.x} x2={hq.x} y1="16" y2="194" stroke="rgba(255,255,255,.25)" strokeDasharray="3 3" />}
                    </svg>
                  </>
                )}
              </Panel>

              <Panel title="Learning clock" sub="When you learn · hover a bar" delay={0.5}>
                <svg viewBox="-110 -110 220 220" className="mx-auto w-full max-w-[260px]" onMouseLeave={() => setHHour(null)}>
                  <circle r="34" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.08)" />
                  {hours.map((n, h) => {
                    const len = (n / hourMax) * 54, a = (h / 24) * 360, hot = hHour === h;
                    return (
                      <g key={h} transform={`rotate(${a})`} onMouseEnter={() => setHHour(h)}>
                        <line y1={-40} y2={-96} stroke="transparent" strokeWidth={10} />
                        <line y1={-40} y2={-(40 + Math.max(len, 1.5))} strokeLinecap="round" strokeWidth={6}
                          stroke={hot ? "#fff" : accent} strokeOpacity={n ? 0.35 + 0.65 * (n / hourMax) : 0.12}
                          style={{ transition: `all .9s ${EASE}`, strokeDasharray: undefined }} />
                      </g>
                    );
                  })}
                  {[0, 6, 12, 18].map((h) => {
                    const a = ((h / 24) * 360 - 90) * (Math.PI / 180);
                    return <text key={h} x={Math.cos(a) * 104} y={Math.sin(a) * 104 + 3} textAnchor="middle" fontSize="8" fill="#6b6b73">{hourLabel(h)}</text>;
                  })}
                  <g textAnchor="middle" style={{ pointerEvents: "none" }}>
                    <text y="2" fontSize="15" fontWeight="300" fill="#f1f1ef">{hHour !== null ? hours[hHour] : Math.max(...hours) > 0 ? hourLabel(hours.indexOf(Math.max(...hours))) : "—"}</text>
                    <text y="14" fontSize="7.5" fill="#8b8b92">{hHour !== null ? hourLabel(hHour) : "peak hour"}</text>
                  </g>
                </svg>
              </Panel>
            </div>

            {/* insights + badges */}
            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.35fr]">
              <Panel title="Insights" sub="Spotted in your data" delay={0.55}>
                <ul className="space-y-2.5">
                  {insights.map((x, i) => (
                    <li key={i} className="vd-up flex gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3 text-sm leading-snug text-slate-300" style={{ ["--d" as any]: `${0.6 + i * 0.1}s` }}>
                      <span className="text-lg">{x.icon}</span><span>{x.text}</span>
                    </li>
                  ))}
                </ul>
              </Panel>

              <Panel title="Achievements" sub={`${badges.filter((b) => b.ok).length} of ${badges.length} unlocked`} delay={0.6}>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {badges.map((b, i) => (
                    <div key={b.name} title={b.hint} className="vd-up rounded-2xl border p-3 text-center transition hover:-translate-y-1"
                      style={{ ["--d" as any]: `${0.65 + i * 0.04}s`, borderColor: b.ok ? "rgba(251,191,36,.35)" : "rgba(255,255,255,.08)", background: b.ok ? "rgba(251,191,36,.07)" : "rgba(255,255,255,.02)", boxShadow: b.ok ? "0 0 24px rgba(251,191,36,.12)" : "none" }}>
                      <p className={`text-2xl ${b.ok ? "" : "opacity-25 grayscale"}`}>{b.icon}</p>
                      <p className={`mt-1 text-xs font-medium ${b.ok ? "text-slate-100" : "text-slate-500"}`}>{b.name}</p>
                      <p className="mt-0.5 text-[10px] leading-tight text-slate-500">{b.hint}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>

            {/* timeline */}
            <Panel title="Activity feed" sub={`${view.length} ${view.length === 1 ? "event" : "events"} match your filters`} className="mt-4" delay={0.65}>
              {view.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">No activity matches these filters. <button onClick={resetAll} className="text-slate-300 underline">Reset</button></p>
              ) : (
                <ol className="relative space-y-1 border-l border-white/10 pl-5">
                  {[...view].reverse().slice(0, more ? 40 : 10).map((e, i) => {
                    const t = TYPES[e.type];
                    return (
                      <li key={`${e.ts}-${i}`} className="vd-up group relative flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl px-3 py-2 transition hover:bg-white/[0.04]" style={{ ["--d" as any]: `${Math.min(i, 10) * 0.04}s` }}>
                        <span className="absolute -left-[26px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full ring-4 ring-[#05050a]" style={{ background: t?.color ?? "#888" }} />
                        <span className="text-sm text-slate-200">{t?.label.replace(/s$/, "") ?? e.type}</span>
                        {e.topic && <span className="max-w-[16rem] truncate text-sm text-slate-500">{e.topic}</span>}
                        <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background: rgba(LC[e.language] ?? "#888888", 0.15), color: LC[e.language] ?? "#aaa" }}>{NAMES[e.language] ?? e.language}</span>
                        {e.type === "quiz" && e.total ? <span className="rounded-full bg-amber-300/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">{e.score}/{e.total}</span> : null}
                        <span className="ml-auto text-xs text-slate-600">{ago(e.ts)}</span>
                      </li>
                    );
                  })}
                </ol>
              )}
              {view.length > 10 && (
                <button onClick={() => setMore((m) => !m)} className="mx-auto mt-3 block text-xs text-slate-400 hover:text-white">{more ? "Show less" : "Show more"}</button>
              )}
            </Panel>
          </>
        )}
      </div>
    </div>
  );
}
