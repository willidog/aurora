import { addDays, diffDays, isValidDateKey } from "./dates";

export type EntryStatus = "ok" | "slip";
export type Entry = { date: string; status: EntryStatus; note?: string };

export const MILESTONES = [7, 30, 100] as const;

export type Stats = {
  /** Días de la racha actual (desde el último tropiezo). */
  current: number;
  /** Racha más larga de todas. */
  best: number;
  /** Días de progreso en total: reiniciar nunca los borra. */
  total: number;
  /** Cuántos tropiezos hay registrados (solo informativo, nunca se muestra como castigo). */
  slips: number;
  /** Hitos ya alcanzados con la racha actual. */
  reached: number[];
  /** Próximo hito y días que faltan; null si ya pasó el último. */
  next: { milestone: number; daysLeft: number } | null;
};

export type DateCheck = { ok: true } | { ok: false; reason: "invalid" | "future" | "before-start" };

/** Valida la fecha de un registro: formato correcto, no futura y no anterior al inicio. */
export function validateEntryDate(date: string, startDate: string, today: string): DateCheck {
  if (!isValidDateKey(date)) return { ok: false, reason: "invalid" };
  if (diffDays(today, date) > 0) return { ok: false, reason: "future" };
  if (diffDays(startDate, date) < 0) return { ok: false, reason: "before-start" };
  return { ok: true };
}

/**
 * Calcula las estadísticas.
 * Reglas:
 *  - Cada día cuenta como progreso salvo que se marque un tropiezo ("slip").
 *  - El día de hoy se suma cuando se marca "ok"; hasta entonces cuentan los días hasta ayer.
 *  - Tras un tropiezo, la racha vuelve a 0 y vuelve a contar desde el día siguiente.
 *  - El total de días de progreso no se pierde al reiniciar.
 */
export function computeStats(startDate: string, entries: Entry[], today: string): Stats {
  if (!isValidDateKey(startDate) || !isValidDateKey(today)) throw new Error("Fecha no válida");
  if (diffDays(today, startDate) > 0) throw new Error("La fecha de inicio no puede ser futura");

  const inRange = (d: string) => diffDays(startDate, d) >= 0 && diffDays(d, today) >= 0;

  const slipDates = Array.from(
    new Set(entries.filter((e) => e.status === "slip" && isValidDateKey(e.date) && inRange(e.date)).map((e) => e.date))
  ).sort();

  const lengths: number[] = [];
  let segStart = startDate;
  for (const s of slipDates) {
    lengths.push(Math.max(0, diffDays(segStart, s)));
    segStart = addDays(s, 1);
  }

  const todayIsOk = entries.some((e) => e.date === today && e.status === "ok");
  const current = diffDays(today, segStart) > 0 ? 0 : diffDays(segStart, today) + (todayIsOk ? 1 : 0);

  const best = Math.max(current, ...lengths, 0);
  const total = lengths.reduce((a, b) => a + b, 0) + current;
  const reached = MILESTONES.filter((m) => current >= m);
  const nextM = MILESTONES.find((m) => current < m);

  return {
    current,
    best,
    total,
    slips: slipDates.length,
    reached,
    next: nextM ? { milestone: nextM, daysLeft: nextM - current } : null,
  };
}

/** Añade o reemplaza el registro de un día (un solo registro por fecha). */
export function upsertEntry(entries: Entry[], entry: Entry): Entry[] {
  return [...entries.filter((e) => e.date !== entry.date), entry].sort((a, b) => a.date.localeCompare(b.date));
}
