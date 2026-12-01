const BCP: Record<string, string> = {
  en: "en-IN", hi: "hi-IN", bn: "bn-IN", mr: "mr-IN",
  te: "te-IN", ta: "ta-IN", gu: "gu-IN", kn: "kn-IN",
};

let queue: Promise<void> = Promise.resolve();

function browserSpeak(text: string, lang: string): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = BCP[lang] || "en-IN";
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

async function playSarvam(text: string, lang: string): Promise<void> {
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, lang }),
    });
    const data = await res.json();
    if (!res.ok || !data.audio) throw new Error("tts failed");
    await new Promise<void>((resolve, reject) => {
      const audio = new Audio("data:audio/wav;base64," + data.audio);
      audio.onended = () => resolve();
      audio.onerror = () => reject(new Error("play failed"));
      audio.play().catch(reject);
    });
  } catch {
    await browserSpeak(text, lang);
  }
}

export function speak(text: string, lang: string): boolean {
  if (typeof window === "undefined" || !text.trim()) return false;
  queue = queue.then(() => playSarvam(text, lang));
  return true;
}

export function stopSpeaking() {
  queue = Promise.resolve();
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}