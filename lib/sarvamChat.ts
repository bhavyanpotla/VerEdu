import { getKeys, withKeys } from "@/lib/keyPool";

export const LANG_NAMES: Record<string, string> = {
  en: "English", hi: "Hindi", bn: "Bengali", mr: "Marathi",
  te: "Telugu", ta: "Tamil", gu: "Gujarati", kn: "Kannada",
};

function extractJSON(text: string): any {
  text = text.replace(/<think>[\s\S]*?<\/think>/g, "");
  const s = text.indexOf("{");
  const e = text.lastIndexOf("}");
  if (s === -1 || e <= s) throw new Error("No JSON in reply");
  return JSON.parse(text.slice(s, e + 1));
}

async function sarvamJSON(prompt: string, key: string) {
  const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
    method: "POST",
    signal: AbortSignal.timeout(40000),
    headers: { "api-subscription-key": key, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "sarvam-105b",
      messages: [
        { role: "system", content: "Reply with valid JSON only. No markdown, no code fences." },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || "Sarvam error");
  return extractJSON(data.choices?.[0]?.message?.content || "");
}

async function geminiJSON(prompt: string, key: string) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${key}`,
    {
      method: "POST",
      signal: AbortSignal.timeout(40000),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || "Gemini error");
  return extractJSON(data.candidates?.[0]?.content?.parts?.[0]?.text || "");
}

export async function askSarvamJSON(prompt: string): Promise<any> {
  const sarvam = getKeys("SARVAM_KEYS", "SARVAM_API_KEY");
  const gemini = getKeys("GEMINI_KEYS", "GEMINI_API_KEY");
  try {
    return await withKeys(sarvam, (k) => sarvamJSON(prompt, k));
  } catch {
    return await withKeys(gemini, (k) => geminiJSON(prompt, k));
  }
}