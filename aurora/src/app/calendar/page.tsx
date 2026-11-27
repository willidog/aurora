"use client";
import { useMemo, useState } from "react";
import { useVault } from "@/lib/useVault";
import { dayState, monthCells, type DayState } from "@/lib/calendar";
import t from "@/i18n/es.json";

const SYMBOL: Record<DayState, string> = { progress: "✓", slip: "✕", pending: "•", none: "" };
const fmtMonth = new Intl.DateTimeFormat("es", { month: "long", year: "numeric", timeZone: "UTC" });
const fmtDay = new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const asUtc = (key: string) => new Date(`${key}T00:00:00Z`);

export default function CalendarPage() {
  const { state, today } = useVault();
  const [ty, tm] = today.split("-").map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 });
  const [selected, setSelected] = useState<string | null>(null);
  const cells = useMemo(() => monthCells(view.y, view.m), [view]);

  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;
  if (!state.startDate) return <main className="shell"><p className="card">{t.calendar.empty}</p></main>;
  const startDate = state.startDate;

  const move = (delta: number) => {
    const d = new Date(Date.UTC(view.y, view.m + delta, 1));
    setView({ y: d.getUTCFullYear(), m: d.getUTCMonth() });
    setSelected(null);
  };

  const label = (s: DayState) =>
    s === "progress" ? t.calendar.legendOk : s === "slip" ? t.calendar.legendSlip : s === "pending" ? t.calendar.legendToday : "";
  const entry = selected ? state.entries.find((e) => e.date === selected) : undefined;
  const selState = selected ? dayState(selected, startDate, state.entries, today) : "none";

  return (
    <main className="shell">
      <h1>{t.calendar.title}</h1>
      <section className="card">
        <div className="cal-head">
          <button className="btn small" type="button" onClick={() => move(-1)} aria-label={t.calendar.prev}>‹</button>
          <h2 style={{ fontSize: "1.1rem", textTransform: "capitalize" }} aria-live="polite">
            {fmtMonth.format(new Date(Date.UTC(view.y, view.m, 1)))}
          </h2>
          <button className="btn small" type="button" onClick={() => move(1)} aria-label={t.calendar.next}>›</button>
        </div>

        <div className="cal-grid" role="grid" aria-label={t.calendar.title}>
          {t.calendar.weekdays.map((w) => <div key={w} className="cal-wd" aria-hidden="true">{w}</div>)}
          {cells.map((c, i) => {
            if (!c) return <div key={i} />;
            const s = dayState(c, startDate, state.entries, today);
            const day = Number(c.slice(8));
            return (
              <button
                key={c}
                type="button"
                className={`cal-day ${s}${c === today ? " is-today" : ""}${c === selected ? " sel" : ""}`}
                disabled={s === "none"}
                onClick={() => setSelected(c)}
                aria-label={`${fmtDay.format(asUtc(c))}${label(s) ? ", " + label(s) : ""}`}
                aria-pressed={c === selected}
              >
                <span>{day}</span>
                <span aria-hidden="true">{SYMBOL[s]}</span>
              </button>
            );
          })}
        </div>

        <ul className="legend">
          <li><span className="dot progress">✓</span> {t.calendar.legendOk}</li>
          <li><span className="dot slip">✕</span> {t.calendar.legendSlip}</li>
          <li><span className="dot pending">•</span> {t.calendar.legendToday}</li>
        </ul>
      </section>

      {selected && (
        <section className="card" aria-live="polite">
          <h2 style={{ fontSize: "1.05rem", textTransform: "capitalize" }}>{fmtDay.format(asUtc(selected))}</h2>
          <p className="muted">{label(selState)}</p>
          <p>{entry?.note ?? t.calendar.noNote}</p>
        </section>
      )}
    </main>
  );
}
