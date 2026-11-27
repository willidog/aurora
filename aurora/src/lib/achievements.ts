import type { Entry, Stats } from "./streak";

export type Achievement = {
  id: string;
  glyph: string;
  earned: boolean;
  value: number; // avance actual (ya limitado a la meta)
  goal: number;
};

/** Días de progreso en total que hacen falta para cada etapa de Tochi. */
export const TOCHI_STAGES = [0, 7, 30, 100] as const;
export type TochiStage = 0 | 1 | 2 | 3;

/**
 * La etapa de Tochi depende del TOTAL de días de progreso, que nunca baja:
 * un tropiezo no le quita nada a Tochi.
 */
export function tochiStage(total: number): TochiStage {
  let stage: TochiStage = 0;
  TOCHI_STAGES.forEach((min, i) => { if (total >= min) stage = i as TochiStage; });
  return stage;
}

function make(id: string, glyph: string, value: number, goal: number): Achievement {
  return { id, glyph, earned: value >= goal, value: Math.min(value, goal), goal };
}

/**
 * Los logros salen de los datos, así que no se pierden al reiniciar:
 * las medallas de racha usan la MEJOR racha, no la actual.
 */
export function computeAchievements(stats: Stats, entries: Entry[]): Achievement[] {
  const notes = entries.filter((e) => e.note && e.note.trim().length > 0).length;
  return [
    make("first-day", "1", stats.total, 1),
    make("streak-7", "7", stats.best, 7),
    make("streak-30", "30", stats.best, 30),
    make("streak-100", "100", stats.best, 100),
    make("comeback", "↻", stats.slips >= 1 ? stats.current : 0, 3),
    make("notes-5", "✎", notes, 5),
  ];
}
