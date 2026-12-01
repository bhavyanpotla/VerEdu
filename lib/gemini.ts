import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("Warning: GEMINI_API_KEY is not set in environment variables.");
}

const genAI = new GoogleGenerativeAI(apiKey || "");

// Using Gemini 2.5 Flash as the current fast model
const MODEL_NAME = "gemini-flash-latest";

export interface CallGeminiOptions {
  json?: boolean;
}

/**
 * Strips markdown JSON code fences if present before parsing.
 */
function stripCodeFences(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

/**
 * Calls Google Gemini API.
 * If `json` is true, requests `application/json`, strips any markdown fences,
 * and parses/validates the JSON string, retrying once on parse failure.
 */
export async function callGemini<T = string>(
  prompt: string,
  options: CallGeminiOptions = {}
): Promise<T> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Server configuration error: Missing GEMINI_API_KEY");
  }

  const { json = false } = options;

  const model = genAI.getGenerativeModel({
    model: MODEL_NAME,
    generationConfig: json
      ? {
          responseMimeType: "application/json",
          temperature: 0.4,
        }
      : {
          temperature: 0.3,
        },
  });

  const maxAttempts = json ? 2 : 1;
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      const response = result.response;
      const rawText = response.text();

      if (!rawText || !rawText.trim()) {
        throw new Error("Empty response received from Gemini API");
      }

      if (!json) {
        return rawText.trim() as unknown as T;
      }

      const cleaned = stripCodeFences(rawText);
      const parsed = JSON.parse(cleaned) as T;
      return parsed;
    } catch (error) {
      lastError = error;
      if (attempt < maxAttempts) {
        console.warn(
          `Gemini JSON parse/call failed on attempt ${attempt}, retrying...`,
          error
        );
      }
    }
  }

  throw new Error(
    lastError instanceof Error
      ? lastError.message
      : "Failed to generate valid response from Gemini"
  );
}