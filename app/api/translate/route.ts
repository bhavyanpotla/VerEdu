import { NextResponse } from "next/server";
import { getKeys, withKeys } from "@/lib/keyPool";
import { LANG_NAMES } from "@/lib/sarvamChat";

const MAP: Record<string, string> = {
  en: "en-IN", hi: "hi-IN", bn: "bn-IN", mr: "mr-IN",
  te: "te-IN", ta: "ta-IN", gu: "gu-IN", kn: "kn-IN",
};

async function sarvamTranslate(text: string, from: string, to: string, key: string) {
  const res = await fetch("https://api.sarvam.ai/translate", {
    method: "POST",
    signal: AbortSignal.timeout(25000),
    headers: { "api-subscription-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({
      input: text,
      source_language_code: MAP[from],
      target_language_code: MAP[to],
      model: "sarvam-translate:v1",
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.translated_text) throw new Error(data?.error?.message || "Sarvam error");
  return data.translated_text as string;
}

async function geminiTranslate(text: string, from: string, to: string, key: string) {
  const prompt = `Translate from ${LANG_NAMES[from]} to ${LANG_NAMES[to]}. Use the native script of ${LANG_NAMES[to]}. Return ONLY the translation, nothing else.\n\n${text}`;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${key}`,
    {
      method: "POST",
      signal: AbortSignal.timeout(25000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    }
  );
  const data = await res.json();
  const out = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!res.ok || !out) throw new Error(data?.error?.message || "Gemini error");
  return out.trim() as string;
}

const cache = new Map<string, string>();

export async function POST(req: Request) {
  try {
    const { text, from, to } = await req.json();
    if (!text || !MAP[from] || !MAP[to]) {
      return NextResponse.json({ error: "Invalid input" }, { status: 500 });
    }
    if (from === to) return NextResponse.json({ translated: text });

    const ck = `${from}|${to}|${text}`;
    const hit = cache.get(ck);
    if (hit) return NextResponse.json({ translated: hit });

    let translated: string;
    try {
      translated = await withKeys(getKeys("SARVAM_KEYS", "SARVAM_API_KEY"), (k) =>
        sarvamTranslate(text, from, to, k)
      );
    } catch {
      translated = await withKeys(getKeys("GEMINI_KEYS", "GEMINI_API_KEY"), (k) =>
        geminiTranslate(text, from, to, k)
      );
    }
    cache.set(ck, translated);
    return NextResponse.json({ translated });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Translation failed" },
      { status: 500 }
    );
  }
}