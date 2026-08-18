export const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${Math.round(n)}`;
}

export function shells(n: number): string {
  return Math.round(n).toLocaleString("en-US");
}

export function timeLeft(ends: number): { label: string; urgent: boolean } {
  const ms = ends - Date.now();
  if (ms <= 0) return { label: "closed", urgent: false };
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  if (d > 0) return { label: `${d}d ${h}h`, urgent: false };
  if (h > 0) return { label: `${h}h ${m}m`, urgent: h < 12 };
  return { label: `${m}m left`, urgent: true };
}

export function countdownParts(ends: number): string[] {
  const ms = Math.max(0, ends - Date.now());
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.floor((ms % 60_000) / 1000);
  const p = (x: number) => String(x).padStart(2, "0");
  return [p(d), p(h), p(m), p(s)];
}

export const cents = (prob: number) => `${Math.round(prob)}¢`;

export function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
