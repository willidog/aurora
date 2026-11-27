// Fechas como texto "YYYY-MM-DD" (hora local del usuario).
// Así evitamos errores de zona horaria y de horario de verano al contar días.

const KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isValidDateKey(s: string): boolean {
  const m = KEY.exec(s);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function toUtcDays(key: string): number {
  if (!isValidDateKey(key)) throw new Error(`Fecha no válida: ${key}`);
  const [y, m, d] = key.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / 86_400_000;
}

/** Días entre dos fechas (b - a). Negativo si b es anterior a a. */
export function diffDays(a: string, b: string): number {
  return toUtcDays(b) - toUtcDays(a);
}

export function addDays(key: string, n: number): string {
  const dt = new Date((toUtcDays(key) + n) * 86_400_000);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
