// "use client";

// import React, { useRef, useState } from "react";
// import { LANGUAGES, LangCode } from "@/lib/languages";
// import { trackEvent } from "@/lib/tracker";
// import { chunkText, extractPages } from "@/lib/pdfText";
// import PdfPreview from "@/components/PdfPreview";

// interface PageResult {
//   pageNumber: number;
//   original: string;
//   translated: string;
//   isTranslating: boolean;
// }

// const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
// const MAX_CONCURRENCY = 2;

// export default function PdfTranslatorPage() {
//   const [file, setFile] = useState<File | null>(null);
//   const [sourceLang, setSourceLang] = useState<LangCode>("en");
//   const [targetLang, setTargetLang] = useState<LangCode>("hi");

//   const [pages, setPages] = useState<PageResult[]>([]);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [progressCurrent, setProgressCurrent] = useState(0);
//   const [progressTotal, setProgressTotal] = useState(0);

//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const [scannedWarning, setScannedWarning] = useState<string | null>(null);
//   const [copiedAll, setCopiedAll] = useState(false);

//   const runIdRef = useRef(0);

//   const getLangDisplay = (code: LangCode) => {
//     const found = LANGUAGES.find((l) => l.code === code);
//     return found ? `${found.name} (${found.native})` : code;
//   };

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setErrorMsg(null);
//     setScannedWarning(null);
//     setPages([]);
//     setProgressCurrent(0);
//     setProgressTotal(0);

//     const selected = e.target.files?.[0];
//     if (!selected) {
//       setFile(null);
//       return;
//     }

//     const isPdfMime = selected.type === "application/pdf";
//     const isPdfExt = selected.name.toLowerCase().endsWith(".pdf");
//     if (!isPdfMime && !isPdfExt) {
//       setFile(null);
//       setErrorMsg("Please select a valid PDF file (.pdf).");
//       return;
//     }

//     if (selected.size > MAX_FILE_SIZE_BYTES) {
//       setFile(null);
//       setErrorMsg("File exceeds the 10 MB limit. Please upload a smaller PDF.");
//       return;
//     }

//     setFile(selected);
//   };

//   const translateChunkWithRetry = async (
//     text: string,
//     from: LangCode,
//     to: LangCode
//   ): Promise<string> => {
//     const requestTranslation = async (): Promise<string> => {
//       const res = await fetch("/api/translate", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ text, from, to }),
//       });
//       const data = await res.json();
//       if (!res.ok) {
//         throw new Error(data?.error || "Translation failed.");
//       }
//       return data.translated ?? "";
//     };

//     try {
//       return await requestTranslation();
//     } catch {
//       // Retry once on failure
//       return await requestTranslation();
//     }
//   };

//   const handleTranslate = async () => {
//     if (!file) {
//       setErrorMsg("Please upload a PDF file first.");
//       return;
//     }

//     const currentRunId = ++runIdRef.current;
//     setIsProcessing(true);
//     setErrorMsg(null);
//     setScannedWarning(null);
//     setPages([]);
//     setProgressCurrent(0);
//     setProgressTotal(0);

//     try {
//       const extracted = await extractPages(file);
//       if (runIdRef.current !== currentRunId) return;

//       const hasAnyText = extracted.some((p) => p.trim().length > 0);
//       if (extracted.length === 0 || !hasAnyText) {
//         setScannedWarning(
//           "This looks like a scanned PDF; text can't be extracted."
//         );
//         setIsProcessing(false);
//         return;
//       }

//       const initialPages: PageResult[] = extracted.map((text, idx) => ({
//         pageNumber: idx + 1,
//         original: text,
//         translated: "",
//         isTranslating: text.trim().length > 0,
//       }));

//       setPages(initialPages);
//       setProgressTotal(extracted.length);

//       let completedPages = 0;

//       for (let i = 0; i < extracted.length; i++) {
//         if (runIdRef.current !== currentRunId) return;

//         const pageText = extracted[i];

//         if (!pageText.trim()) {
//           completedPages += 1;
//           setProgressCurrent(completedPages);
//           continue;
//         }

//         if (sourceLang === targetLang) {
//           setPages((prev) =>
//             prev.map((p, idx) =>
//               idx === i
//                 ? { ...p, translated: pageText, isTranslating: false }
//                 : p
//             )
//           );
//           completedPages += 1;
//           setProgressCurrent(completedPages);
//           continue;
//         }

//         const chunks = chunkText(pageText, 1500);
//         const translatedChunks: string[] = new Array(chunks.length).fill("");
//         let nextChunkIdx = 0;

//         const worker = async () => {
//           while (nextChunkIdx < chunks.length) {
//             if (runIdRef.current !== currentRunId) return;
//             const currentIdx = nextChunkIdx++;
//             const translatedPiece = await translateChunkWithRetry(
//               chunks[currentIdx],
//               sourceLang,
//               targetLang
//             );
//             translatedChunks[currentIdx] = translatedPiece;
//           }
//         };

//         const workers = Array.from(
//           { length: Math.min(MAX_CONCURRENCY, chunks.length) },
//           () => worker()
//         );
//         await Promise.all(workers);

//         if (runIdRef.current !== currentRunId) return;

//         const fullPageTranslation = translatedChunks.join("\n\n");
//         setPages((prev) =>
//           prev.map((p, idx) =>
//             idx === i
//               ? {
//                   ...p,
//                   translated: fullPageTranslation,
//                   isTranslating: false,
//                 }
//               : p
//           )
//         );

//         completedPages += 1;
//         setProgressCurrent(completedPages);
//       }

//       if (runIdRef.current === currentRunId) {
//         trackEvent({
//           type: "pdf",
//           language: targetLang,
//           topic: file.name,
//           total: extracted.length,
//           ts: Date.now(),
//         });
//       }
//     } catch (err) {
//       if (runIdRef.current === currentRunId) {
//         setErrorMsg(
//           err instanceof Error
//             ? err.message
//             : "An unexpected error occurred while processing the PDF."
//         );
//         setPages((prev) => prev.map((p) => ({ ...p, isTranslating: false })));
//       }
//     } finally {
//       if (runIdRef.current === currentRunId) {
//         setIsProcessing(false);
//       }
//     }
//   };

//   const buildCombinedTranslation = () => {
//     return pages
//       .map(
//         (p) =>
//           `--- Page ${p.pageNumber} ---\n${
//             p.translated.trim() || "(No text on this page)"
//           }`
//       )
//       .join("\n\n");
//   };

//   const handleCopyAll = async () => {
//     const combined = buildCombinedTranslation();
//     if (!combined) return;
//     try {
//       await navigator.clipboard.writeText(combined);
//       setCopiedAll(true);
//       setTimeout(() => setCopiedAll(false), 2000);
//     } catch {
//       setErrorMsg("Unable to copy to clipboard. Please copy manually.");
//     }
//   };

//   const handleDownloadTxt = () => {
//     const combined = buildCombinedTranslation();
//     if (!combined) return;

//     const baseName = file
//       ? file.name.replace(/\.pdf$/i, "")
//       : "translated-document";
//     const blob = new Blob([combined], { type: "text/plain;charset=utf-8" });
//     const url = URL.createObjectURL(blob);

//     const link = document.createElement("a");
//     link.href = url;
//     link.download = `${baseName}_${targetLang}.txt`;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//     URL.revokeObjectURL(url);
//   };

//   const handlePrint = () => {
//     window.print();
//   };

//   const hasTranslations = pages.some((p) => p.translated.trim().length > 0);
//   const progressPercent =
//     progressTotal > 0 ? Math.round((progressCurrent / progressTotal) * 100) : 0;

//   return (
//     <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
//       {/* Header */}
//       <div className="mb-6 print:hidden">
//         <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//           PDF Document Translator
//         </h1>
//         <p className="mt-1 text-sm text-slate-600">
//           Upload a textbook chapter, worksheet, or notes PDF (up to 10 MB) to
//           read it side-by-side in your mother tongue.
//         </p>
//       </div>

//       {/* Controls Card */}
//       <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">
//         <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
//           {/* File Picker */}
//           <div className="md:col-span-5">
//             <label
//               htmlFor="pdf-upload"
//               className="mb-1.5 block text-sm font-medium text-slate-700"
//             >
//               PDF File (max 10 MB)
//             </label>
//             <input
//               id="pdf-upload"
//               type="file"
//               accept="application/pdf,.pdf"
//               onChange={handleFileChange}
//               disabled={isProcessing}
//               className="block w-full rounded-lg border border-slate-300 bg-slate-50 text-sm text-slate-700 file:mr-3 file:rounded-l-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white hover:file:bg-indigo-700 disabled:opacity-50"
//             />
//           </div>

//           {/* Source Language */}
//           <div className="md:col-span-2">
//             <label
//               htmlFor="source-lang"
//               className="mb-1.5 block text-sm font-medium text-slate-700"
//             >
//               From
//             </label>
//             <select
//               id="source-lang"
//               value={sourceLang}
//               onChange={(e) => setSourceLang(e.target.value as LangCode)}
//               disabled={isProcessing}
//               className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
//             >
//               {LANGUAGES.map((lang) => (
//                 <option key={lang.code} value={lang.code}>
//                   {lang.name} ({lang.native})
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Target Language */}
//           <div className="md:col-span-3">
//             <label
//               htmlFor="target-lang"
//               className="mb-1.5 block text-sm font-medium text-slate-700"
//             >
//               Translate To
//             </label>
//             <select
//               id="target-lang"
//               value={targetLang}
//               onChange={(e) => setTargetLang(e.target.value as LangCode)}
//               disabled={isProcessing}
//               className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
//             >
//               {LANGUAGES.map((lang) => (
//                 <option key={lang.code} value={lang.code}>
//                   {lang.name} ({lang.native})
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Translate Button */}
//           <div className="md:col-span-2">
//             <button
//               type="button"
//               onClick={handleTranslate}
//               disabled={!file || isProcessing}
//               className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
//             >
//               {isProcessing ? "Translating..." : "Translate"}
//             </button>
//           </div>
//         </div>

//         {/* Selected File Metadata */}
//         {file && (
//           <p className="mt-3 text-xs text-slate-500">
//             Selected: <span className="font-medium text-slate-700">{file.name}</span>{" "}
//             ({(file.size / (1024 * 1024)).toFixed(2)} MB)
//           </p>
//         )}

//         {/* Progress Bar */}
//         {progressTotal > 0 && (
//           <div className="mt-4">
//             <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-700">
//               <span>
//                 {isProcessing
//                   ? `Translating: page ${Math.min(
//                       progressCurrent + 1,
//                       progressTotal
//                     )} of ${progressTotal}`
//                   : `Completed: page ${progressCurrent} of ${progressTotal}`}
//               </span>
//               <span>{progressPercent}%</span>
//             </div>
//             <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
//               <div
//                 className="h-full rounded-full bg-indigo-600 transition-all duration-300"
//                 style={{ width: `${progressPercent}%` }}
//               />
//             </div>
//           </div>
//         )}
//       </section>

//       {/* Error Message */}
//       {errorMsg && (
//         <div
//           role="alert"
//           className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 print:hidden"
//         >
//           {errorMsg}
//         </div>
//       )}

//       {/* Scanned PDF Warning */}
//       {scannedWarning && (
//         <div
//           role="status"
//           className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900 print:hidden"
//         >
//           {scannedWarning}
//         </div>
//       )}

//       {/* Export / Action Toolbar */}
//       {pages.length > 0 && (
//         <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm print:hidden">
//           <div className="text-sm font-medium text-slate-700">
//             {pages.length} {pages.length === 1 ? "page" : "pages"} extracted
//           </div>
//           <div className="flex flex-wrap items-center gap-2">
//             <button
//               type="button"
//               onClick={handleCopyAll}
//               disabled={!hasTranslations}
//               className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
//             >
//               {copiedAll ? "Copied All!" : "Copy all"}
//             </button>
//             <button
//               type="button"
//               onClick={handleDownloadTxt}
//               disabled={!hasTranslations}
//               className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
//             >
//               Download .txt
//             </button>
//             <button
//               type="button"
//               onClick={handlePrint}
//               disabled={!hasTranslations}
//               className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
//             >
//               Print / Save as PDF
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Print Header */}
//       {pages.length > 0 && file && (
//         <div className="hidden print:mb-4 print:block">
//           <h2 className="text-lg font-bold text-slate-900">{file.name}</h2>
//           <p className="text-xs text-slate-600">
//             {getLangDisplay(sourceLang)} → {getLangDisplay(targetLang)}
//           </p>
//         </div>
//       )}

//       {/* Side-by-Side Page Cards */}
//       {pages.length > 0 && (
//         <div className="space-y-6">
//           {pages.map((page) => (
//             <PdfPreview
//               key={page.pageNumber}
//               pageNumber={page.pageNumber}
//               originalText={page.original}
//               translatedText={page.translated}
//               sourceLabel={getLangDisplay(sourceLang)}
//               targetLabel={getLangDisplay(targetLang)}
//               isTranslating={page.isTranslating}
//             />
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { LANGUAGES, LangCode } from "@/lib/languages";
import { trackEvent } from "@/lib/tracker";
import { chunkText, extractPages } from "@/lib/pdfText";
import PdfPreview from "@/components/PdfPreview";

type PageStatus = "queued" | "translating" | "done" | "empty" | "error";
type Phase = "idle" | "reading" | "translating";

interface PageResult {
  pageNumber: number;
  original: string;
  translated: string;
  status: PageStatus;
  error?: string;
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_CONCURRENCY = 3; // parallel requests, shared across ALL pages
const CHUNK_SIZE = 1500;
const MAX_ATTEMPTS = 3;
const LANG_STORE_KEY = "pdf-translator:langs";

const wordCount = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const fmtTime = (s: number) =>
  s < 60 ? `${Math.max(1, Math.round(s))}s` : `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const BADGE: Record<PageStatus, [string, string]> = {
  queued: ["Queued", "bg-slate-100 text-slate-600"],
  translating: ["Translating…", "bg-indigo-50 text-indigo-700"],
  done: ["Translated", "bg-emerald-50 text-emerald-700"],
  empty: ["No text", "bg-slate-100 text-slate-500"],
  error: ["Failed", "bg-red-50 text-red-700"],
};

/** one chunk, retried with backoff on network errors / 429 / 5xx */
async function translateChunk(
  text: string,
  from: LangCode,
  to: LangCode,
  signal: AbortSignal
): Promise<string> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, from, to }),
        signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data?.error || `Translation failed (${res.status}).`);
        (err as any).retryable = res.status === 429 || res.status >= 500;
        throw err;
      }
      if (typeof data.translated !== "string") throw new Error("Invalid response from translator.");
      return data.translated;
    } catch (e) {
      if ((e as any)?.name === "AbortError") throw e;
      lastErr = e;
      if ((e as any)?.retryable === false) break;
      if (attempt < MAX_ATTEMPTS - 1) await sleep(700 * 2 ** attempt);
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error("Translation failed.");
}

export default function PdfTranslatorPage() {
  const [file, setFile] = useState<File | null>(null);
  const [sourceLang, setSourceLang] = useState<LangCode>("en");
  const [targetLang, setTargetLang] = useState<LangCode>("hi");
  const [pages, setPages] = useState<PageResult[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [scannedWarning, setScannedWarning] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedPage, setCopiedPage] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [, setTick] = useState(0);

  const runIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const startRef = useRef(0);
  const busy = phase !== "idle";

  /* ── remember language choice ── */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(LANG_STORE_KEY) || "null");
      const ok = (c: unknown) => LANGUAGES.some((l) => l.code === c);
      if (saved && ok(saved.s) && ok(saved.t)) {
        setSourceLang(saved.s);
        setTargetLang(saved.t);
      }
    } catch {}
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORE_KEY, JSON.stringify({ s: sourceLang, t: targetLang }));
    } catch {}
  }, [sourceLang, targetLang]);

  /* ── elapsed-time ticker, unload guard, unmount cleanup ── */
  useEffect(() => {
    if (!busy) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      clearInterval(id);
      window.removeEventListener("beforeunload", warn);
    };
  }, [busy]);
  useEffect(() => () => abortRef.current?.abort(), []);

  const getLangDisplay = (code: LangCode) => {
    const found = LANGUAGES.find((l) => l.code === code);
    return found ? `${found.name} (${found.native})` : code;
  };

  const patchPage = (i: number, patch: Partial<PageResult>) =>
    setPages((prev) => prev.map((p, idx) => (idx === i ? { ...p, ...patch } : p)));

  /* ── file selection ── */
  const resetResults = () => {
    setErrorMsg(null);
    setScannedWarning(null);
    setPages([]);
  };

  const acceptFile = (selected: File | null | undefined) => {
    if (busy) return;
    resetResults();
    if (!selected) {
      setFile(null);
      return;
    }
    const isPdf =
      selected.type === "application/pdf" || selected.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setFile(null);
      setErrorMsg("Please select a valid PDF file (.pdf).");
      return;
    }
    if (selected.size > MAX_FILE_SIZE_BYTES) {
      setFile(null);
      setErrorMsg("File exceeds the 10 MB limit. Please upload a smaller PDF.");
      return;
    }
    setFile(selected);
  };

  /* ── translation engine: ONE shared worker pool across all pages ── */
  const runJob = async (texts: string[], indices: number[], runId: number, signal: AbortSignal) => {
    const stale = () => runIdRef.current !== runId || signal.aborted;
    const chunksOf = new Map<number, string[]>();
    const out = new Map<number, string[]>();
    const left = new Map<number, number>();
    const failed = new Map<number, string>();
    const started = new Set<number>();
    const tasks: { page: number; chunk: number }[] = [];

    for (const i of indices) {
      const t = texts[i];
      if (!t.trim()) {
        patchPage(i, { status: "empty", translated: "", error: undefined });
        continue;
      }
      if (sourceLang === targetLang) {
        patchPage(i, { status: "done", translated: t, error: undefined });
        continue;
      }
      const chunks = chunkText(t, CHUNK_SIZE);
      if (chunks.length === 0) {
        patchPage(i, { status: "done", translated: t, error: undefined });
        continue;
      }
      chunksOf.set(i, chunks);
      out.set(i, new Array(chunks.length).fill(""));
      left.set(i, chunks.length);
      patchPage(i, { status: "queued", translated: "", error: undefined });
      chunks.forEach((_, c) => tasks.push({ page: i, chunk: c }));
    }

    const finalize = (page: number) => {
      const joined = out.get(page)!.filter(Boolean).join("\n\n");
      const err = failed.get(page);
      patchPage(
        page,
        err
          ? { status: "error", translated: joined, error: err }
          : { status: "done", translated: joined, error: undefined }
      );
    };

    let next = 0;
    const worker = async () => {
      while (next < tasks.length) {
        if (stale()) return;
        const { page, chunk } = tasks[next++];
        if (!started.has(page)) {
          started.add(page);
          patchPage(page, { status: "translating" });
        }
        try {
          out.get(page)![chunk] = await translateChunk(
            chunksOf.get(page)![chunk],
            sourceLang,
            targetLang,
            signal
          );
        } catch (e) {
          if (stale()) return;
          failed.set(page, e instanceof Error ? e.message : "Translation failed.");
        }
        const remaining = (left.get(page) ?? 1) - 1;
        left.set(page, remaining);
        if (remaining === 0 && !stale()) finalize(page);
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(MAX_CONCURRENCY, tasks.length) }, () => worker())
    );
    return { failedCount: failed.size, stale: stale() };
  };

  const handleTranslate = async () => {
    if (!file) {
      setErrorMsg("Please upload a PDF file first.");
      return;
    }
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const runId = ++runIdRef.current;
    startRef.current = Date.now();
    resetResults();
    setPhase("reading");

    try {
      const extracted = await extractPages(file);
      if (runIdRef.current !== runId) return;

      if (extracted.length === 0 || !extracted.some((p) => p.trim().length > 0)) {
        setScannedWarning("This looks like a scanned PDF; text can't be extracted.");
        return;
      }

      setPages(
        extracted.map((text, idx) => ({
          pageNumber: idx + 1,
          original: text,
          translated: "",
          status: text.trim() ? "queued" : "empty",
        }))
      );
      setPhase("translating");

      const res = await runJob(
        extracted,
        extracted.map((_, i) => i),
        runId,
        ctrl.signal
      );
      if (!res.stale && res.failedCount === 0) {
        try {
          trackEvent({
            type: "pdf",
            language: targetLang,
            topic: file.name,
            total: extracted.length,
            ts: Date.now(),
          });
        } catch {}
      }
    } catch (err) {
      if (runIdRef.current === runId) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while processing the PDF."
        );
        setPages((prev) =>
          prev.map((p) =>
            p.status === "queued" || p.status === "translating"
              ? { ...p, status: "error", error: "Stopped by an error." }
              : p
          )
        );
      }
    } finally {
      if (runIdRef.current === runId) setPhase("idle");
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
    runIdRef.current++;
    setPhase("idle");
    setPages((prev) =>
      prev.map((p) =>
        p.status === "queued" || p.status === "translating"
          ? { ...p, status: "error", error: "Cancelled" }
          : p
      )
    );
  };

  const retryPages = async (indices: number[]) => {
    if (busy || indices.length === 0) return;
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const runId = ++runIdRef.current;
    startRef.current = Date.now();
    setErrorMsg(null);
    setPhase("translating");
    try {
      await runJob(
        pages.map((p) => p.original),
        indices,
        runId,
        ctrl.signal
      );
    } finally {
      if (runIdRef.current === runId) setPhase("idle");
    }
  };

  const handleClear = () => {
    abortRef.current?.abort();
    runIdRef.current++;
    setPhase("idle");
    setFile(null);
    resetResults();
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  };

  /* ── export ── */
  const buildCombinedTranslation = () =>
    pages
      .map(
        (p) =>
          `--- Page ${p.pageNumber} ---\n${
            p.translated.trim() ||
            (p.status === "error" ? "(Translation failed for this page)" : "(No text on this page)")
          }`
      )
      .join("\n\n");

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      setErrorMsg("Unable to copy to clipboard. Please copy manually.");
      return false;
    }
  };

  const handleCopyAll = async () => {
    if (await copyText(buildCombinedTranslation())) {
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    }
  };

  const handleCopyPage = async (p: PageResult) => {
    if (await copyText(p.translated)) {
      setCopiedPage(p.pageNumber);
      setTimeout(() => setCopiedPage((c) => (c === p.pageNumber ? null : c)), 1800);
    }
  };

  const handleDownloadTxt = () => {
    const combined = buildCombinedTranslation();
    if (!combined) return;
    const baseName = file ? file.name.replace(/\.pdf$/i, "") : "translated-document";
    const url = URL.createObjectURL(new Blob([combined], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${baseName}_${targetLang}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const jumpToPage = (n: number) =>
    document.getElementById(`pdf-page-${n}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  /* ── derived values ── */
  const hasTranslations = pages.some((p) => p.translated.trim().length > 0);
  const total = pages.length;
  const finished = pages.filter((p) => p.status === "done" || p.status === "empty" || p.status === "error").length;
  const failedIdx = pages.flatMap((p, i) => (p.status === "error" ? [i] : []));
  const progressPercent = total > 0 ? Math.round((finished / total) * 100) : 0;
  const totalWords = useMemo(() => pages.reduce((n, p) => n + wordCount(p.original), 0), [pages]);
  const elapsed = busy ? (Date.now() - startRef.current) / 1000 : 0;
  const eta = phase === "translating" && finished > 0 && finished < total ? (elapsed / finished) * (total - finished) : null;

  const selectCls =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
      {/* Header */}
      <div className="mb-6 print:hidden">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          PDF Document Translator
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Upload a textbook chapter, worksheet, or notes PDF (up to 10 MB) to read it side-by-side
          in your mother tongue.
        </p>
      </div>

      {/* Controls Card */}
      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">
        {/* Drop zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!busy) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            acceptFile(e.dataTransfer.files?.[0]);
          }}
        >
          <input
            id="pdf-upload"
            type="file"
            accept="application/pdf,.pdf"
            className="peer sr-only"
            disabled={busy}
            onChange={(e) => {
              acceptFile(e.target.files?.[0]);
              e.target.value = ""; // allow re-selecting the same file
            }}
          />
          <label
            htmlFor="pdf-upload"
            className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed px-4 py-7 text-center transition peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-60 ${
              dragging
                ? "border-indigo-500 bg-indigo-50"
                : "border-slate-300 bg-slate-50 hover:border-indigo-400 hover:bg-indigo-50/40"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5zM14 3v5h5M12 17v-6M9.5 13.5 12 11l2.5 2.5" />
            </svg>
            {file ? (
              <>
                <span className="text-sm font-semibold text-slate-800">{file.name}</span>
                <span className="text-xs text-slate-500">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB · click or drop to replace
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-slate-800">
                  Drop your PDF here, or click to browse
                </span>
                <span className="text-xs text-slate-500">PDF only · max 10 MB</span>
              </>
            )}
          </label>
        </div>

        {/* Language + action row */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr_auto] md:items-end">
          <div>
            <label htmlFor="source-lang" className="mb-1.5 block text-sm font-medium text-slate-700">
              From
            </label>
            <select
              id="source-lang"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value as LangCode)}
              disabled={busy}
              className={selectCls}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.native})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={swapLanguages}
            disabled={busy}
            aria-label="Swap languages"
            title="Swap languages"
            className="grid h-[42px] w-[42px] place-items-center self-end justify-self-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 hover:text-indigo-600 disabled:opacity-40"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />
            </svg>
          </button>

          <div>
            <label htmlFor="target-lang" className="mb-1.5 block text-sm font-medium text-slate-700">
              Translate To
            </label>
            <select
              id="target-lang"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value as LangCode)}
              disabled={busy}
              className={selectCls}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.native})
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            {busy ? (
              <button
                type="button"
                onClick={handleCancel}
                className="w-full rounded-lg border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 md:w-auto"
              >
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={handleTranslate}
                disabled={!file}
                className="w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300 md:w-auto"
              >
                Translate
              </button>
            )}
            {(file || pages.length > 0) && !busy && (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {sourceLang === targetLang && (
          <p className="mt-2 text-xs text-amber-700">
            Source and target language are the same, so the text will be copied without translating.
          </p>
        )}

        {/* Progress */}
        {phase === "reading" && (
          <div className="mt-4" role="status" aria-live="polite">
            <p className="mb-1.5 text-xs font-medium text-slate-700">Reading PDF…</p>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full w-1/3 animate-pulse rounded-full bg-indigo-400" />
            </div>
          </div>
        )}
        {total > 0 && phase !== "reading" && (
          <div className="mt-4">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 text-xs font-medium text-slate-700" aria-live="polite">
              <span>
                {busy
                  ? `Translating: ${finished} of ${total} pages done`
                  : failedIdx.length > 0
                  ? `Finished with ${failedIdx.length} failed ${failedIdx.length === 1 ? "page" : "pages"}`
                  : `Completed: ${finished} of ${total} pages`}
                {busy && eta !== null && (
                  <span className="ml-2 font-normal text-slate-500">· about {fmtTime(eta)} left</span>
                )}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPercent}
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  !busy && failedIdx.length > 0 ? "bg-amber-500" : "bg-indigo-600"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Error Message */}
      {errorMsg && (
        <div
          role="alert"
          className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 print:hidden"
        >
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            aria-label="Dismiss error"
            className="text-red-700 hover:text-red-900"
          >
            ×
          </button>
        </div>
      )}

      {/* Scanned PDF Warning */}
      {scannedWarning && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900 print:hidden"
        >
          {scannedWarning}
          <span className="mt-1 block text-xs font-normal">
            Tip: run the file through an OCR tool first, then upload the searchable PDF.
          </span>
        </div>
      )}

      {/* Sticky export toolbar + page navigator */}
      {pages.length > 0 && (
        <div className="sticky top-16 z-20 mb-4 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-medium text-slate-700">
              {pages.length} {pages.length === 1 ? "page" : "pages"} · {totalWords.toLocaleString()} words
              {busy && <span className="ml-2 text-xs font-normal text-slate-500">{fmtTime(elapsed)} elapsed</span>}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {failedIdx.length > 0 && !busy && (
                <button
                  type="button"
                  onClick={() => retryPages(failedIdx)}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                >
                  Retry {failedIdx.length} failed
                </button>
              )}
              <button
                type="button"
                onClick={handleCopyAll}
                disabled={!hasTranslations}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                {copiedAll ? "Copied All!" : "Copy all"}
              </button>
              <button
                type="button"
                onClick={handleDownloadTxt}
                disabled={!hasTranslations}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                Download .txt
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                disabled={!hasTranslations}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
              >
                Print / Save as PDF
              </button>
            </div>
          </div>

          {pages.length > 1 && (
            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5" aria-label="Jump to page">
              {pages.map((p) => {
                const dot =
                  p.status === "done"
                    ? "bg-emerald-500"
                    : p.status === "error"
                    ? "bg-red-500"
                    : p.status === "empty"
                    ? "bg-slate-300"
                    : p.status === "translating"
                    ? "animate-pulse bg-indigo-500"
                    : "bg-slate-300";
                return (
                  <button
                    key={p.pageNumber}
                    type="button"
                    onClick={() => jumpToPage(p.pageNumber)}
                    title={`Page ${p.pageNumber} · ${BADGE[p.status][0]}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                    {p.pageNumber}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Print Header */}
      {pages.length > 0 && file && (
        <div className="hidden print:mb-4 print:block">
          <h2 className="text-lg font-bold text-slate-900">{file.name}</h2>
          <p className="text-xs text-slate-600">
            {getLangDisplay(sourceLang)} → {getLangDisplay(targetLang)}
          </p>
        </div>
      )}

      {/* Side-by-Side Page Cards */}
      {pages.length > 0 && (
        <div className="space-y-6">
          {pages.map((page, i) => {
            const [label, cls] = BADGE[page.status];
            return (
              <div key={page.pageNumber} id={`pdf-page-${page.pageNumber}`} className="scroll-mt-40">
                <div className="mb-1.5 flex items-center justify-end gap-2 print:hidden">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${cls}`}>{label}</span>
                  {page.translated.trim() && (
                    <button
                      type="button"
                      onClick={() => handleCopyPage(page)}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copiedPage === page.pageNumber ? "Copied!" : "Copy page"}
                    </button>
                  )}
                  {page.status === "error" && (
                    <button
                      type="button"
                      onClick={() => retryPages([i])}
                      disabled={busy}
                      className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-40"
                    >
                      Retry page
                    </button>
                  )}
                </div>

                <PdfPreview
                  pageNumber={page.pageNumber}
                  originalText={page.original}
                  translatedText={page.translated}
                  sourceLabel={getLangDisplay(sourceLang)}
                  targetLabel={getLangDisplay(targetLang)}
                  isTranslating={page.status === "queued" || page.status === "translating"}
                />

                {page.status === "error" && page.error && (
                  <p className="mt-1.5 text-xs text-red-700 print:hidden">{page.error}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}