"use client";

import React, { useState } from "react";

interface PdfPreviewProps {
  pageNumber: number;
  originalText: string;
  translatedText: string;
  sourceLabel: string;
  targetLabel: string;
  isTranslating?: boolean;
}

export default function PdfPreview({
  pageNumber,
  originalText,
  translatedText,
  sourceLabel,
  targetLabel,
  isTranslating = false,
}: PdfPreviewProps) {
  const [copiedSide, setCopiedSide] = useState<"original" | "translated" | null>(
    null
  );

  const handleCopy = async (text: string, side: "original" | "translated") => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSide(side);
      setTimeout(() => setCopiedSide(null), 1800);
    } catch {
      // Clipboard API fallback ignored if denied
    }
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden break-inside-avoid print:border-slate-300 print:shadow-none print:mb-6">
      <header className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 print:bg-white">
        <span className="text-sm font-semibold text-slate-800">
          Page {pageNumber}
        </span>
        {isTranslating && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 print:hidden">
            <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-600" />
            Translating...
          </span>
        )}
      </header>

      <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Original Column */}
        <section className="flex flex-col p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Original ({sourceLabel})
            </span>
            <button
              type="button"
              onClick={() => handleCopy(originalText, "original")}
              disabled={!originalText}
              className="rounded px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40 print:hidden"
            >
              {copiedSide === "original" ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
            {originalText.trim() ? (
              originalText
            ) : (
              <span className="italic text-slate-400">
                No text on this page.
              </span>
            )}
          </div>
        </section>

        {/* Translated Column */}
        <section className="flex flex-col bg-indigo-50/20 p-4 print:bg-white">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              Translation ({targetLabel})
            </span>
            <button
              type="button"
              onClick={() => handleCopy(translatedText, "translated")}
              disabled={!translatedText}
              className="rounded px-2 py-0.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100/70 disabled:opacity-40 print:hidden"
            >
              {copiedSide === "translated" ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-900">
            {translatedText.trim() ? (
              translatedText
            ) : isTranslating ? (
              <span className="italic text-slate-400">
                Translating page {pageNumber}...
              </span>
            ) : !originalText.trim() ? (
              <span className="italic text-slate-400">—</span>
            ) : (
              <span className="italic text-slate-400">
                Pending translation
              </span>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}