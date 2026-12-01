const cooldown = new Map<string, number>();

export function getKeys(...envNames: string[]): string[] {
  const all = envNames
    .flatMap((n) => (process.env[n] || "").split(","))
    .map((k) => k.trim())
    .filter(Boolean);
  return Array.from(new Set(all));
}

export async function withKeys<T>(
  keys: string[],
  fn: (key: string) => Promise<T>
): Promise<T> {
  const now = Date.now();
  const ready = keys.filter((k) => (cooldown.get(k) || 0) <= now);
  const resting = keys.filter((k) => (cooldown.get(k) || 0) > now);
  let last: unknown = new Error("No API keys configured");
  for (const k of [...ready, ...resting]) {
    try {
      return await fn(k);
    } catch (e) {
      cooldown.set(k, Date.now() + 60_000);
      last = e;
    }
  }
  throw last;
}