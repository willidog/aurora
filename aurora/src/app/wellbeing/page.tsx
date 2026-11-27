"use client";
import { useVault } from "@/lib/useVault";
import { HABITS, moodSeries, lastDays, weekAverage } from "@/lib/wellbeing";
import { weekdayOf } from "@/lib/routines";
import t from "@/i18n/es.json";

const LETTERS = ["D", "L", "M", "X", "J", "V", "S"];

function Scale({ name, legend, labels, value, onChange }: {
  name: string; legend: string; labels: string[]; value?: number; onChange: (v: number) => void;
}) {
  return (
    <fieldset className="scale">
      <legend>{legend}</legend>
      <div className="scale-row">
        {labels.map((l, i) => (
          <div key={l} className="scale-opt">
            <input type="radio" id={`${name}-${i}`} name={name} checked={value === i + 1} onChange={() => onChange(i + 1)} />
            <label htmlFor={`${name}-${i}`}>{l}</label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export default function WellbeingPage() {
  const { state, today, patchDay, toggleHabitFor } = useVault();
  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;

  const day = state.well[today] ?? {};
  const series = moodSeries(state.well, today);
  const days = lastDays(today, 7);
  const avg = weekAverage(series);
  const summary = days.map((d, i) => `${LETTERS[weekdayOf(d)]}: ${series[i] ?? t.well.noData}`).join(", ");

  return (
    <main className="shell">
      <h1>{t.well.title}</h1>
      <p className="muted">{t.well.intro}</p>

      <section className="card">
        <Scale name="mood" legend={t.well.moodLegend} labels={t.well.moodScale} value={day.mood} onChange={(v) => patchDay(today, { mood: v })} />
        <Scale name="energy" legend={t.well.energyLegend} labels={t.well.energyScale} value={day.energy} onChange={(v) => patchDay(today, { energy: v })} />
        <label className="field">
          {t.well.sleepLabel}
          <input type="number" inputMode="decimal" min={0} max={14} step={0.5} value={day.sleep ?? ""}
            onChange={(e) => patchDay(today, { sleep: e.target.value === "" ? undefined : Number(e.target.value) })} />
        </label>
      </section>

      <section className="card">
        <h2 style={{ fontSize: "1.1rem" }}>{t.well.habitsTitle}</h2>
        <div className="habits">
          {HABITS.map((id) => {
            const on = day.habits?.includes(id) ?? false;
            return (
              <label key={id} className={on ? "choice on" : "choice"}>
                <input type="checkbox" checked={on} onChange={() => toggleHabitFor(today, id)} />
                {t.well.habitNames[id]}
              </label>
            );
          })}
        </div>
      </section>

      <section className="card">
        <h2 style={{ fontSize: "1.1rem" }}>{t.well.chartTitle}</h2>
        <div className="bars" role="img" aria-label={`${t.well.chartTitle}. ${summary}`}>
          {series.map((m, i) => (
            <div key={days[i]} className={m === null ? "bar empty" : "bar"}>
              <i style={m === null ? undefined : { height: `${m * 18}px` }} />
              <small aria-hidden="true">{LETTERS[weekdayOf(days[i])]}</small>
            </div>
          ))}
        </div>
        <p className="muted">{avg !== null ? t.well.avg.replace("{a}", String(avg)) : t.well.chartHint}</p>
      </section>
    </main>
  );
}
