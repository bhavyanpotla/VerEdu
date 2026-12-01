import { NextResponse } from "next/server";
import { getKeys, withKeys } from "@/lib/keyPool";

const MAP: Record<string, string> = {
  en: "en-IN", hi: "hi-IN", bn: "bn-IN", mr: "mr-IN",
  te: "te-IN", ta: "ta-IN", gu: "gu-IN", kn: "kn-IN",
};

async function tts(text: string, code: string, key: string) {
  for (const field of ["target_language_code", "language_code"]) {
    const res = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      signal: AbortSignal.timeout(30000),
      headers: { "api-subscription-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        [field]: code,
        speaker: "shubh",
        model: "bulbul:v3",
      }),
    });
    const data = await res.json();
    if (res.ok && data.audios?.length) return data.audios.join("") as string;
    if (res.status !== 400 && res.status !== 422) {
      throw new Error(data?.error?.message || "TTS error");
    }
  }
  throw new Error("TTS rejected the request");
}

export async function POST(req: Request) {
  try {
    const { text, lang } = await req.json();
    if (!text || !MAP[lang]) {
      return NextResponse.json({ error: "Invalid input" }, { status: 500 });
    }
    const audio = await withKeys(getKeys("SARVAM_KEYS", "SARVAM_API_KEY"), (k) =>
      tts(String(text).slice(0, 2000), MAP[lang], k)
    );
    return NextResponse.json({ audio });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "TTS failed" },
      { status: 500 }
    );
  }
}