import { dayState, monthCells } from "./calendar";
import { seal, unseal, newKey } from "./crypto";

describe("monthCells", () => {
  it("mayo de 2026 empieza en viernes (4 huecos) y se completa a semanas", () => {
    const c = monthCells(2026, 4);
    expect(c.slice(0, 4)).toEqual([null, null, null, null]);
    expect(c[4]).toBe("2026-05-01");
    expect(c.filter(Boolean).length).toBe(31);
    expect(c.length % 7).toBe(0);
  });
  it("febrero bisiesto tiene 29 días", () => {
    expect(monthCells(2028, 1).filter(Boolean).length).toBe(29);
  });
});

describe("dayState", () => {
  const start = "2026-05-02";
  const today = "2026-05-10";
  it("fuera de rango no cuenta", () => {
    expect(dayState("2026-05-01", start, [], today)).toBe("none");
    expect(dayState("2026-05-11", start, [], today)).toBe("none");
  });
  it("días pasados sin tropiezo son progreso", () => {
    expect(dayState("2026-05-05", start, [], today)).toBe("progress");
  });
  it("tropiezo marcado", () => {
    expect(dayState("2026-05-05", start, [{ date: "2026-05-05", status: "slip" }], today)).toBe("slip");
  });
  it("hoy está pendiente hasta marcarlo", () => {
    expect(dayState(today, start, [], today)).toBe("pending");
    expect(dayState(today, start, [{ date: today, status: "ok" }], today)).toBe("progress");
  });
});

describe("cifrado", () => {
  it("ida y vuelta", async () => {
    const key = await newKey();
    const data = { startDate: "2026-05-01", entries: [{ date: "2026-05-02", status: "ok", note: "bien" }] };
    expect(await unseal(key, await seal(key, data))).toEqual(data);
  });
  it("un dato alterado no se puede leer", async () => {
    const key = await newKey();
    const s = await seal(key, { a: 1 });
    s.ct[0] ^= 1;
    let failed = false;
    try { await unseal(key, s); } catch { failed = true; }
    expect(failed).toBe(true);
  });
  it("el texto cifrado no contiene el contenido original", async () => {
    const key = await newKey();
    const s = await seal(key, { note: "secreto-visible" });
    expect(new TextDecoder().decode(s.ct).includes("secreto-visible")).toBe(false);
  });
});
