import type { LangCode } from "@/lib/languages";

export type EventType =
  | "translate"
  | "lesson"
  | "quiz"
  | "classroom"
  | "pdf";

export interface TrackerEvent {
  type: EventType;
  language: LangCode;
  topic?: string;
  score?: number;
  total?: number;
  ts: number;
}

const STORAGE_KEY = "vedu_events";

export function getEvents(): TrackerEvent[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed as TrackerEvent[] : [];
  } catch {
    return [];
  }
}

export function trackEvent(event: TrackerEvent): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const events = getEvents();

    events.push({
      ...event,
      ts: event.ts || Date.now(),
    });

    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));

    window.dispatchEvent(new Event("vedu-events-updated"));
  } catch (error) {
    console.error("Unable to save activity:", error);
  }
}