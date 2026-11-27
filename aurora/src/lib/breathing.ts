export const IN_S = 4;
export const OUT_S = 6;
export const TOTAL_S = 120;

export type BreathPhase = { done: true } | { done: false; phase: "in" | "out"; remaining: number; cycle: number };

/** Fase de la respiración guiada (inhala 4 s, exhala 6 s) tras `elapsed` segundos. */
export function phaseAt(elapsed: number): BreathPhase {
  if (elapsed >= TOTAL_S) return { done: true };
  const cycleLen = IN_S + OUT_S;
  const t = Math.max(0, elapsed) % cycleLen;
  const phase = t < IN_S ? "in" : "out";
  const remaining = Math.ceil(phase === "in" ? IN_S - t : cycleLen - t);
  return { done: false, phase, remaining, cycle: Math.floor(Math.max(0, elapsed) / cycleLen) + 1 };
}

export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
