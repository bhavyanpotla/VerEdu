import { NextResponse } from "next/server";
import { askSarvamJSON, LANG_NAMES } from "@/lib/sarvamChat";

export async function POST(req: Request) {
  try {
    const { topic, grade, language, question } = await req.json();
    if (!topic || !LANG_NAMES[language]) {
      return NextResponse.json({ error: "Invalid input" }, { status: 500 });
    }
    const lang = LANG_NAMES[language];
    const prompt = `You are a friendly school teacher. Teach the topic "${topic}" to a Grade ${grade} student.
Write EVERYTHING in ${lang}, in its native script (no transliteration). Use simple words suited to Grade ${grade}. Be factually correct. Keep technical terms accurate (add the English term in brackets if there is no common word).
${question ? `The student also asks: "${question}". Answer it in the explanation.` : ""}
Return ONLY this JSON:
{"explanation": "string (3-5 short paragraphs)", "keyPoints": ["string", "string", "string", "string"], "example": "string (one real-life example)"}`;
    const out = await askSarvamJSON(prompt);
    return NextResponse.json({
      explanation: String(out.explanation || ""),
      keyPoints: Array.isArray(out.keyPoints) ? out.keyPoints.map(String) : [],
      example: String(out.example || ""),
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Lesson failed" },
      { status: 500 }
    );
  }
}