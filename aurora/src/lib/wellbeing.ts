import { addDays } from "./dates";

export type DayWell = { mood?: number; energy?: number; sleep?: number; habits?: string[]; moved?: boolean };
export type WellMap = Record<string, DayWell>;

/** Metas pequeñas de cada día. Los textos viven en i18n (well.habitNames). */
export const HABITS = ["water", "breathe", "read"] as const;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Guarda campos de un día, limitando los valores a rangos razonables. */
export function setField(well: WellMap, date: string, patch: Partial<DayWell>): WellMap {
  const next: DayWell = { ...(well[date] ?? {}), ...patch };
  if (next.mood !== undefined) next.mood = clamp(Math.round(next.mood), 1, 5);
  if (next.energy !== undefined) next.energy = clamp(Math.round(next.energy), 1, 5);
  if (next.sleep !== undefined) next.sleep = Number.isNaN(next.sleep) ? undefined : clamp(Math.round(next.sleep * 2) / 2, 0, 14);
  return { ...well, [date]: next };
}

export function toggleHabit(well: WellMap, date: string, id: string): WellMap {
  const cur = well[date]?.habits ?? [];
  const habits = cur.includes(id) ? cur.filter((h) => h !== id) : [...cur, id];
  return setField(well, date, { habits });
}

/** Últimos n días, del más antiguo al de hoy. */
export function lastDays(today: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => addDays(today, i - (n - 1)));
}

export function moodSeries(well: WellMap, today: string, n = 7): (number | null)[] {
  return lastDays(today, n).map((d) => well[d]?.mood ?? null);
}

/** Promedio solo si hay al menos 3 días con dato (para no obsesionarse con un solo día). */
export function weekAverage(series: (number | null)[]): number | null {
  const v = series.filter((x): x is number => x !== null);
  if (v.length < 3) return null;
  return Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10;
}
