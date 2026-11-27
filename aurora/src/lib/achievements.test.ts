import { computeAchievements, tochiStage } from "./achievements";
import { computeStats, type Entry } from "./streak";

const get = (list: ReturnType<typeof computeAchievements>, id: string) => list.find((a) => a.id === id)!;

describe("tochiStage", () => {
  it("evoluciona en 7, 30 y 100 días de progreso", () => {
    expect(tochiStage(0)).toBe(0);
    expect(tochiStage(6)).toBe(0);
    expect(tochiStage(7)).toBe(1);
    expect(tochiStage(29)).toBe(1);
    expect(tochiStage(30)).toBe(2);
    expect(tochiStage(100)).toBe(3);
    expect(tochiStage(400)).toBe(3);
  });
  it("un tropiezo no hace retroceder a Tochi", () => {
    const sin = computeStats("2026-01-01", [], "2026-02-01");
    const con = computeStats("2026-01-01", [{ date: "2026-01-31", status: "slip" }], "2026-02-01");
    expect(tochiStage(con.total)).toBe(tochiStage(sin.total) as 0 | 1 | 2 | 3);
  });
});

describe("computeAchievements", () => {
  it("empieza sin logros", () => {
    const l = computeAchievements(computeStats("2026-05-01", [], "2026-05-01"), []);
    expect(l.some((a) => a.earned)).toBe(false);
  });
  it("las medallas de racha usan la mejor racha y se conservan tras un tropiezo", () => {
    const entries: Entry[] = [{ date: "2026-01-11", status: "slip" }];
    const l = computeAchievements(computeStats("2026-01-01", entries, "2026-01-13"), entries);
    expect(get(l, "streak-7").earned).toBe(true); // 10 días antes del tropiezo
    expect(get(l, "streak-30").earned).toBe(false);
    expect(get(l, "streak-30").value).toBe(10);
  });
  it("'volver a empezar' exige un tropiezo y 3 días después", () => {
    const entries: Entry[] = [{ date: "2026-01-05", status: "slip" }];
    expect(get(computeAchievements(computeStats("2026-01-01", entries, "2026-01-09"), entries), "comeback").earned).toBe(true);
    expect(get(computeAchievements(computeStats("2026-01-01", [], "2026-01-08"), []), "comeback").earned).toBe(false);
  });
  it("cuenta notas escritas", () => {
    const entries: Entry[] = Array.from({ length: 5 }, (_, i) => ({ date: `2026-01-0${i + 1}`, status: "ok" as const, note: "hola" }));
    expect(get(computeAchievements(computeStats("2026-01-01", entries, "2026-01-06"), entries), "notes-5").earned).toBe(true);
  });
});
