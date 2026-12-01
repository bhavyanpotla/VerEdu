// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const navigation = [
//   { name: "Home", href: "/" },
//   { name: "Translate", href: "/translate" },
//   { name: "Lesson", href: "/lesson" },
//   { name: "Quiz", href: "/quiz" },
//   { name: "Classroom", href: "/classroom" },
//   { name: "PDF", href: "/pdf" },
//   { name: "Dashboard", href: "/dashboard" },
// ];

// export default function Navbar() {
//   const pathname = usePathname();

//   return (
//     <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
//       <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
//         <Link href="/" className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
//             V
//           </div>

//           <div>
//             <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
//               V<span className="text-indigo-600">Edu</span>
//             </h1>
//             <p className="hidden text-[10px] font-medium tracking-wider text-slate-500 sm:block">
//               LEARN WITHOUT LANGUAGE BARRIERS
//             </p>
//           </div>
//         </Link>

//         <nav className="hidden items-center gap-1 lg:flex">
//           {navigation.map((item) => {
//             const active =
//               pathname === item.href ||
//               (item.href !== "/" && pathname.startsWith(item.href + "/"));

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
//                   active
//                     ? "bg-indigo-50 text-indigo-700"
//                     : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600"
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             );
//           })}
//         </nav>

//         <Link
//           href="/translate"
//           className="hidden rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:inline-flex"
//         >
//           Get Started →
//         </Link>

//         <div className="group relative lg:hidden">
//           <button
//             aria-label="Open navigation menu"
//             className="rounded-lg border border-slate-200 px-3 py-2 text-xl text-slate-700"
//           >
//             ☰
//           </button>

//           <div className="invisible absolute right-0 top-full mt-2 w-52 translate-y-2 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-xl transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
//             {navigation.map((item) => (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 className={`block rounded-lg px-4 py-3 text-sm font-medium transition hover:bg-indigo-50 hover:text-indigo-700 ${
//                   pathname === item.href
//                     ? "bg-indigo-50 text-indigo-700"
//                     : "text-slate-600"
//                 }`}
//               >
//                 {item.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { name: "Translate", href: "/translate" },
  { name: "Lesson",    href: "/lesson"    },
  { name: "Quiz",      href: "/quiz"      },
  { name: "Classroom", href: "/classroom" },
  { name: "PDF",       href: "/pdf"       },
  { name: "Dashboard", href: "/dashboard" },
];

export default function Navbar() {
  const pathname  = usePathname();
  const [open,    setOpen]    = useState(false);
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < 80);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&display=swap');

        .vn {
          --fg:   #f1f1ef;
          --dim:  #8b8b92;
          --a1:   #8ab4ff;
          --a2:   #c58af9;
          --ease: cubic-bezier(.76,0,.24,1);
          --out:  cubic-bezier(.16,1,.3,1);
          --line: rgba(255,255,255,.09);
          position: absolute;
          inset: 0 0 auto 0;
          z-index: 50;
          padding: 26px 0;
          font-family: "Figtree", "Noto Sans", system-ui, sans-serif;
          font-weight: 300;
          -webkit-font-smoothing: antialiased;
          opacity: 1;
          transform: translateY(0);
          transition: opacity .5s var(--ease), transform .5s var(--ease);
          pointer-events: auto;
        }
        .vn.vn-hidden {
          opacity: 0;
          transform: translateY(-18px);
          pointer-events: none;
        }
        .vn *, .vn *::before, .vn *::after { box-sizing: border-box; }
        /* !! important: override any parent .ve a rule so CTA text is always black */
        .vn a   { color: inherit !important; text-decoration: none !important; }
        .vn button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
        .vn :focus-visible { outline: 2px solid var(--a1); outline-offset: 4px; border-radius: 4px; }

        .vn-inner {
          width: min(1180px, calc(100% - 56px));
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        /* logo */
        .vn-logo {
          font-size: 19px !important;
          font-weight: 400 !important;
          letter-spacing: -.04em;
          color: var(--fg) !important;
          transition: opacity .3s;
        }
        .vn-logo:hover { opacity: .65; }

        /* desktop nav links */
        .vn-links {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .vn-link {
          position: relative;
          padding: 7px 14px;
          font-size: 13px;
          color: var(--dim) !important;
          transition: color .35s;
          border-radius: 4px;
          white-space: nowrap;
        }
        /* animated underline — sweeps left → right */
        .vn-link::after {
          content: "";
          position: absolute;
          left: 14px; right: 14px;
          bottom: 2px;
          height: 1px;
          background: linear-gradient(90deg, var(--a1), var(--a2));
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform .55s var(--ease);
          border-radius: 1px;
        }
        .vn-link:hover            { color: var(--fg) !important; }
        .vn-link:hover::after     { transform: scaleX(1); }
        .vn-link.vn-active        { color: var(--fg) !important; }
        .vn-link.vn-active::after { transform: scaleX(1); background: rgba(255,255,255,.3); }

        /* CTA pill */
        .vn-cta {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          display: inline-flex !important;
          align-items: center;
          gap: 12px;
          height: 42px;
          padding: 0 5px 0 20px;
          border-radius: 99px;
          background: var(--fg);
          /* explicit colours to beat any parent override */
          color: #000 !important;
          font-size: 13px !important;
          font-weight: 500 !important;
          white-space: nowrap;
          transition: transform .6s var(--out);
          text-fill-color: unset !important;
          -webkit-text-fill-color: unset !important;
        }
        .vn-cta > span:first-child {
          color: #000 !important;
          -webkit-text-fill-color: #000 !important;
          background: none !important;
          -webkit-background-clip: unset !important;
          background-clip: unset !important;
        }
        /* gradient flood from bottom on hover */
        .vn-cta::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(100deg, var(--a1), var(--a2));
          transform: translateY(101%);
          border-radius: 50% 50% 0 0 / 100% 100% 0 0;
          transition: transform .55s var(--out), border-radius .55s var(--out);
        }
        .vn-cta:hover::before { transform: none; border-radius: 0; }

        /* dual-arrow orb */
        .vn-arr {
          position: relative;
          display: grid;
          place-items: center;
          flex: none;
          width: 32px; height: 32px;
          border-radius: 50%;
          background: #000;
          color: var(--fg) !important;
          overflow: hidden;
        }
        .vn-arr svg {
          width: 11px; height: 11px;
          transition: transform .55s var(--out);
        }
        .vn-arr svg + svg {
          position: absolute;
          transform: translate(-220%, 220%);
        }
        .vn-cta:hover .vn-arr svg:first-child { transform: translate(220%,-220%); }
        .vn-cta:hover .vn-arr svg + svg       { transform: none; }

        /* mobile toggle */
        .vn-menu {
          display: none;
          place-items: center;
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 1px solid var(--line);
          color: var(--dim);
          transition: color .3s, border-color .3s;
        }
        .vn-menu:hover { color: var(--fg); border-color: rgba(255,255,255,.22); }
        .vn-menu svg { width: 15px; height: 15px; }

        /* mobile drawer */
        .vn-drawer {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 49;
          padding: 86px 0 28px;
          background: rgba(8,8,10,.97);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid var(--line);
          transform: translateY(-100%);
          opacity: 0;
          transition: transform .5s var(--out), opacity .4s;
          pointer-events: none;
          font-family: "Figtree","Noto Sans",system-ui,sans-serif;
          font-weight: 300;
          -webkit-font-smoothing: antialiased;
        }
        .vn-drawer.vn-open {
          transform: none;
          opacity: 1;
          pointer-events: auto;
        }
        .vn-drawer-inner {
          width: min(1180px, calc(100% - 56px));
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .vn-drawer a { text-decoration: none !important; }
        .vn-drawer-link {
          padding: 13px 16px;
          border-radius: 12px;
          font-size: 15px;
          color: var(--dim) !important;
          transition: color .3s, background .3s;
        }
        .vn-drawer-link:hover  { color: var(--fg) !important; background: rgba(255,255,255,.05); }
        .vn-drawer-link.vn-active { color: var(--fg) !important; background: rgba(255,255,255,.08); }
        .vn-drawer-cta {
          display: inline-flex !important;
          align-items: center;
          gap: 8px;
          margin-top: 14px;
          padding: 11px 20px;
          border-radius: 99px;
          background: var(--fg);
          color: #000 !important;
          -webkit-text-fill-color: #000 !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          width: fit-content;
          transition: opacity .3s;
        }
        .vn-drawer-cta:hover { opacity: .8; }

        @media (max-width: 860px) {
          .vn-links, .vn-cta { display: none !important; }
          .vn-menu { display: grid; }
        }
        @media (max-width: 520px) {
          .vn-inner        { width: calc(100% - 36px); }
          .vn-drawer-inner { width: calc(100% - 36px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .vn, .vn *, .vn *::before, .vn *::after {
            transition-duration: .01ms !important;
            animation-duration:  .01ms !important;
          }
        }
      `}</style>

      <header className={`vn${visible ? "" : " vn-hidden"}`}>
        <div className="vn-inner">
          <Link href="/" className="vn-logo">VEdu</Link>

          <nav className="vn-links" aria-label="Main navigation">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href + "/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`vn-link${active ? " vn-active" : ""}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <Link href="/translate" className="vn-cta">
            <span>Open VEdu</span>
            <span className="vn-arr" aria-hidden="true">
              <Glyph /><Glyph />
            </span>
          </Link>

          <button
            className="vn-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      <div className={`vn-drawer${open ? " vn-open" : ""}`} aria-hidden={!open}>
        <div className="vn-drawer-inner">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`vn-drawer-link${active ? " vn-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.name}
              </Link>
            );
          })}
          <Link href="/translate" className="vn-drawer-cta" onClick={() => setOpen(false)}>
            Open VEdu →
          </Link>
        </div>
      </div>
    </>
  );
}

function Glyph() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor"
         strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
         strokeWidth="1.4" strokeLinecap="round">
      <path d="M2 4h12M2 8h12M2 12h12" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor"
         strokeWidth="1.4" strokeLinecap="round">
      <path d="M3 3l10 10M13 3 3 13" />
    </svg>
  );
}