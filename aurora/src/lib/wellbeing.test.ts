import { lastDays, moodSeries, setField, toggleHabit, weekAverage } from "./wellbeing";
import { formatClock, phaseAt } from "./breathing";
import { weekdayOf, WEEK_ORDER } from "./routines";

describe("setField", () => {
  it("limita ánimo y energía a 1-5 y el sueño a 0-14 en pasos de 0,5", () => {
    const w = setField({}, "2026-05-01", { mood: 9, energy: 0, sleep: 7.3 });
    expect(w["2026-05-01"]).toEqual({ mood: 5, energy: 1, sleep: 7.5 });
    expect(setField({}, "2026-05-01", { sleep: 40 })["2026-05-01"].sleep).toBe(14);
  });
  it("conserva lo ya guardado ese día", () => {
    const a = setField({}, "2026-05-01", { mood: 4 });
    expect(setField(a, "2026-05-01", { energy: 3 })["2026-05-01"]).toEqual({ mood: 4, energy: 3 });
  });
  it("no modifica el objeto original", () => {
    const a = setField({}, "2026-05-01", { mood: 4 });
    setField(a, "2026-05-01", { mood: 2 });
    expect(a["2026-05-01"].mood).toBe(4);
  });
});

describe("toggleHabit", () => {
  it("marca y desmarca", () => {
    const on = toggleHabit({}, "2026-05-01", "water");
    expect(on["2026-05-01"].habits).toEqual(["water"]);
    expect(toggleHabit(on, "2026-05-01", "water")["2026-05-01"].habits).toEqual([]);
  });
});

describe("serie de ánimo", () => {
  it("da 7 días terminando hoy", () => {
    const d = lastDays("2026-05-10", 7);
    expect(d[0]).toBe("2026-05-04");
    expect(d[6]).toBe("2026-05-10");
  });
  it("usa null donde no hay dato", () => {
    const s = moodSeries({ "2026-05-10": { mood: 4 } }, "2026-05-10");
    expect(s[6]).toBe(4);
    expect(s[0]).toBeNull();
  });
  it("el promedio exige al menos 3 días con dato", () => {
    expect(weekAverage([4, null, 5, null, null, null, null])).toBeNull();
    expect(weekAverage([4, 5, 3, null, null, null, null])).toBe(4);
  });
});

describe("respiración guiada", () => {
  it("alterna inhala 4 s y exhala 6 s", () => {
    expect(phaseAt(0)).toEqual({ done: false, phase: "in", remaining: 4, cycle: 1 });
    expect(phaseAt(3.9)).toEqual({ done: false, phase: "in", remaining: 1, cycle: 1 });
    expect(phaseAt(4)).toEqual({ done: false, phase: "out", remaining: 6, cycle: 1 });
    expect(phaseAt(10)).toEqual({ done: false, phase: "in", remaining: 4, cycle: 2 });
  });
  it("termina a los 2 minutos", () => {
    expect(phaseAt(119.9).done).toBe(false);
    expect(phaseAt(120)).toEqual({ done: true });
  });
  it("formatea el reloj", () => {
    expect(formatClock(120)).toBe("2:00");
    expect(formatClock(94.2)).toBe("1:35");
  });
});

describe("rutinas", () => {
  it("calcula el día de la semana", () => {
    expect(weekdayOf("2026-05-04")).toBe(1); // lunes
    expect(weekdayOf("2026-05-10")).toBe(0); // domingo
  });
  it("la semana empieza en lunes y tiene 7 días", () => {
    expect(WEEK_ORDER.length).toBe(7);
    expect(WEEK_ORDER[0]).toBe(1);
  });
});
