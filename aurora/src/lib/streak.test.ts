import { addDays, diffDays, isValidDateKey, toDateKey } from "./dates";
import { computeStats, upsertEntry, validateEntryDate, type Entry } from "./streak";

const slip = (date: string): Entry => ({ date, status: "slip" });
const ok = (date: string): Entry => ({ date, status: "ok" });

describe("dates", () => {
  it("valida formatos", () => {
    expect(isValidDateKey("2026-02-28")).toBe(true);
    expect(isValidDateKey("2026-02-30")).toBe(false);
    expect(isValidDateKey("26-1-1")).toBe(false);
  });
  it("suma y resta días cruzando mes, año y bisiestos", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(diffDays("2026-03-01", "2026-03-31")).toBe(30);
  });
  it("no se descuadra con el cambio de hora", () => {
    expect(diffDays("2026-03-28", "2026-03-30")).toBe(2);
  });
  it("toDateKey usa la hora local", () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe("2026-01-05");
  });
});

describe("computeStats", () => {
  it("el día de inicio cuenta 0 hasta marcarlo", () => {
    expect(computeStats("2026-05-01", [], "2026-05-01").current).toBe(0);
    expect(computeStats("2026-05-01", [ok("2026-05-01")], "2026-05-01").current).toBe(1);
  });
  it("cuenta los días completados hasta ayer", () => {
    expect(computeStats("2026-05-01", [], "2026-05-08").current).toBe(7);
  });
  it("hoy marcado suma un día más", () => {
    expect(computeStats("2026-05-01", [ok("2026-05-08")], "2026-05-08").current).toBe(8);
  });
  it("un tropiezo reinicia la racha pero conserva el total", () => {
    const s = computeStats("2026-05-01", [slip("2026-05-05")], "2026-05-10");
    expect(s.current).toBe(4); // días 6, 7, 8 y 9
    expect(s.best).toBe(4);
    expect(s.total).toBe(4 + 4); // días 1-4 antes del tropiezo + 4 después
    expect(s.slips).toBe(1);
  });
  it("tropiezo hoy deja la racha en 0", () => {
    const s = computeStats("2026-05-01", [slip("2026-05-08")], "2026-05-08");
    expect(s.current).toBe(0);
    expect(s.total).toBe(7);
  });
  it("tropiezo ayer y hoy marcado da 1", () => {
    expect(computeStats("2026-05-01", [slip("2026-05-07"), ok("2026-05-08")], "2026-05-08").current).toBe(1);
  });
  it("la mejor racha sobrevive a reinicios", () => {
    const s = computeStats("2026-01-01", [slip("2026-01-21"), slip("2026-01-24")], "2026-01-26");
    expect(s.best).toBe(20);
    expect(s.current).toBe(1);
  });
  it("ignora duplicados y tropiezos fuera de rango", () => {
    const s = computeStats("2026-05-05", [slip("2026-05-01"), slip("2026-05-07"), slip("2026-05-07"), slip("2026-06-01")], "2026-05-10");
    expect(s.slips).toBe(1);
  });
  it("calcula hitos alcanzados y el siguiente", () => {
    const s = computeStats("2026-01-01", [], "2026-01-31");
    expect(s.current).toBe(30);
    expect(s.reached).toEqual([7, 30]);
    expect(s.next).toEqual({ milestone: 100, daysLeft: 70 });
  });
  it("sin siguiente hito después de 100", () => {
    expect(computeStats("2026-01-01", [], "2026-05-01").next).toBeNull();
  });
  it("rechaza fecha de inicio futura", () => {
    expect(() => computeStats("2026-06-01", [], "2026-05-01")).toThrow();
  });
});

describe("validateEntryDate", () => {
  const start = "2026-05-01";
  const today = "2026-05-10";
  it("acepta hoy y días pasados", () => {
    expect(validateEntryDate("2026-05-10", start, today)).toEqual({ ok: true });
    expect(validateEntryDate("2026-05-03", start, today)).toEqual({ ok: true });
  });
  it("rechaza futuro, formato raro y antes del inicio", () => {
    expect(validateEntryDate("2026-05-11", start, today)).toEqual({ ok: false, reason: "future" });
    expect(validateEntryDate("hoy", start, today)).toEqual({ ok: false, reason: "invalid" });
    expect(validateEntryDate("2026-04-30", start, today)).toEqual({ ok: false, reason: "before-start" });
  });
});

describe("upsertEntry", () => {
  it("reemplaza el registro del mismo día y ordena", () => {
    const list = upsertEntry([ok("2026-05-02"), ok("2026-05-01")], slip("2026-05-02"));
    expect(list.map((e) => e.date)).toEqual(["2026-05-01", "2026-05-02"]);
    expect(list[1].status).toBe("slip");
  });
});
