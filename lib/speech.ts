import type { LangCode } from "@/lib/languages";

interface RecognitionResult {
  isFinal: boolean;
  [index: number]: {
    transcript: string;
  };
}

interface RecognitionEvent {
  resultIndex: number;
  results: RecognitionResult[];
}

interface RecognitionErrorEvent {
  error: string;
}

interface RecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;

  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;

  start(): void;
  stop(): void;
  abort(): void;
}

interface RecognitionConstructor {
  new (): RecognitionInstance;
}

interface SpeechWindow extends Window {
  webkitSpeechRecognition?: RecognitionConstructor;
}

interface RecognitionOptions {
  lang: string;
  onFinal: (text: string) => void;
  onInterim: (text: string) => void;
  onError: (error: string) => void;
}

const LANGUAGE_LOCALES: Record<LangCode, string> = {
  en: "en-IN",
  hi: "hi-IN",
  bn: "bn-IN",
  mr: "mr-IN",
  te: "te-IN",
  ta: "ta-IN",
  gu: "gu-IN",
  kn: "kn-IN",
};

export function startRecognition({
  lang,
  onFinal,
  onInterim,
  onError,
}: RecognitionOptions): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const SpeechRecognition = (window as SpeechWindow)
    .webkitSpeechRecognition;

  if (!SpeechRecognition) {
    onError("Speech recognition is not supported in this browser. Please use Google Chrome.");
    return () => {};
  }

  const recognition = new SpeechRecognition();

  recognition.lang = lang;
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let stopped = false;
  let restartTimer: ReturnType<typeof setTimeout> | null = null;

  const start = () => {
    if (stopped) return;

    try {
      recognition.start();
    } catch {
      // Recognition may already be running.
    }
  };

  recognition.onresult = (event: RecognitionEvent) => {
    const interim: string[] = [];

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      const transcript = result[0]?.transcript?.trim();

      if (!transcript) continue;

      if (result.isFinal) {
        onFinal(transcript);
      } else {
        interim.push(transcript);
      }
    }

    onInterim(interim.join(" "));
  };

  recognition.onerror = (event: RecognitionErrorEvent) => {
    if (
      event.error === "not-allowed" ||
      event.error === "service-not-allowed"
    ) {
      stopped = true;
    }

    if (event.error !== "no-speech" && event.error !== "aborted") {
      onError(event.error);
    }
  };

  recognition.onend = () => {
    onInterim("");

    if (!stopped) {
      restartTimer = setTimeout(start, 500);
    }
  };

  start();

  return () => {
    stopped = true;

    if (restartTimer) {
      clearTimeout(restartTimer);
    }

    try {
      recognition.stop();
    } catch {
      // Recognition may already have stopped.
    }
  };
}

export function speak(
  text: string,
  langCode: LangCode
): boolean {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window) ||
    !text.trim()
  ) {
    return false;
  }

  const voices = window.speechSynthesis.getVoices();

  const locale = LANGUAGE_LOCALES[langCode];

  const voice =
    voices.find(
      (item) => item.lang.toLowerCase() === locale.toLowerCase()
    ) ||
    voices.find(
      (item) =>
        item.lang.toLowerCase().startsWith(`${langCode.toLowerCase()}-`)
    ) ||
    voices.find(
      (item) => item.lang.toLowerCase() === langCode.toLowerCase()
    );

  if (!voice) {
    return false;
  }

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.lang = locale;
  utterance.voice = voice;
  utterance.rate = 0.95;
  utterance.pitch = 1;
  utterance.volume = 1;

  // speechSynthesis queues utterances automatically.
  window.speechSynthesis.speak(utterance);

  return true;
}