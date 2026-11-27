import { diffDays } from "./dates";
import type { Entry } from "./streak";

export type DayState = "progress" | "slip" | "pending" | "none";

/** Celdas de un mes con semana que empieza en lunes; null = hueco. month0: 0 = enero. */
export function monthCells(year: number, month0: number): (string | null)[] {
  const lead = (new Date(Date.UTC(year, month0, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
  const mm = String(month0 + 1).padStart(2, "0");
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = 1; d <= days; d++) cells.push(`${year}-${mm}-${String(d).padStart(2, "0")}`);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

/** Estado de un día según las mismas reglas que computeStats. */
export function dayState(date: string, startDate: string, entries: Entry[], today: string): DayState {
  if (diffDays(startDate, date) < 0 || diffDays(today, date) > 0) return "none";
  const entry = entries.find((e) => e.date === date);
  if (entry?.status === "slip") return "slip";
  if (date === today) return entry?.status === "ok" ? "progress" : "pending";
  return "progress";
}
