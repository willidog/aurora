"use client";
import { useVault } from "@/lib/useVault";
import { weekdayOf, WEEK_ORDER } from "@/lib/routines";
import t from "@/i18n/es.json";

export default function MovePage() {
  const { state, today, patchDay } = useVault();
  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;

  const wd = weekdayOf(today);
  const day = t.move.days[wd];
  const moved = state.well[today]?.moved ?? false;

  return (
    <main className="shell">
      <h1>{t.move.title}</h1>
      <p className="muted">{t.move.intro}</p>

      <section className="card" aria-labelledby="today-routine">
        <h2 id="today-routine" style={{ fontSize: "1.2rem" }}>{day.title}</h2>
        <p className="muted">{t.move.todayTag}, {day.name.toLowerCase()} · {day.minutes} min</p>
        <ol className="blocks">
          {day.blocks.map((b) => (
            <li key={b.name}><strong>{b.name}</strong><span>{b.detail}</span></li>
          ))}
        </ol>
        <label className={moved ? "choice on" : "choice"}>
          <input type="checkbox" checked={moved} onChange={(e) => patchDay(today, { moved: e.target.checked })} />
          {t.move.done}
        </label>
      </section>

      <section className="card" aria-labelledby="week-title">
        <h2 id="week-title" style={{ fontSize: "1.1rem" }}>{t.move.week}</h2>
        <ul className="week">
          {WEEK_ORDER.map((i) => (
            <li key={i} aria-current={i === wd ? "date" : undefined} className={i === wd ? "now" : undefined}>
              <span>{t.move.days[i].name}</span>
              <span>{t.move.days[i].title}</span>
              <span className="muted">{t.move.days[i].minutes} min</span>
            </li>
          ))}
        </ul>
        <p className="muted">{t.move.progression}</p>
      </section>

      <section className="card">
        <h2 style={{ fontSize: "1.05rem" }}>{t.move.safetyTitle}</h2>
        <p>{t.move.safety}</p>
      </section>
    </main>
  );
}
