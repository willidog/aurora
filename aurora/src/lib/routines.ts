/** Día de la semana de una fecha "YYYY-MM-DD": 0 = domingo ... 6 = sábado. */
export function weekdayOf(dateKey: string): number {
  return new Date(`${dateKey}T00:00:00Z`).getUTCDay();
}
/** Orden de la semana para mostrar (lunes primero), como índices de getUTCDay. */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;
