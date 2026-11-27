"use client";
import { useState } from "react";
import Link from "next/link";
import Mascot from "./Mascot";
import { useVault } from "@/lib/useVault";
import { tochiStage } from "@/lib/achievements";
import { weekdayOf } from "@/lib/routines";
import t from "@/i18n/es.json";

export default function Dashboard() {
  const { state, failed, today, stats, start } = useVault();
  const [date, setDate] = useState(today);

  if (failed && !state) return <main className="shell"><p className="card" role="alert">{t.dash.error}</p></main>;
  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;

  return (
    <main className="shell">
      <section className="hero">
        <Mascot label={t.mascotAlt} stage={stats ? tochiStage(stats.total) : 0} />
        <h1>{t.greeting}</h1>
        {stats && <p className="muted">{t.stages[tochiStage(stats.total)]}</p>}
      </section>

      {!state.startDate || !stats ? (
        <section className="card" aria-labelledby="start-title">
          <h2 id="start-title" style={{ fontSize: "1.2rem" }}>{t.dash.startTitle}</h2>
          <p className="muted">{t.streakEmpty}</p>
          <label className="field">
            {t.dash.startDate}
            <input type="date" value={date} max={today} onChange={(e) => setDate(e.target.value)} />
          </label>
          <button className="btn" type="button" disabled={!date || date > today} onClick={() => start(date)}>
            {t.dash.startBtn}
          </button>
        </section>
      ) : (
        <>
          <section className="card" aria-labelledby="streak-title">
            <h2 id="streak-title" style={{ fontSize: "1rem" }}>{t.streakLabel}</h2>
            <p className="streak-num">{stats.current}</p>
            <p className="muted">
              {stats.next
                ? t.dash.next.replace("{n}", String(stats.next.daysLeft)).replace("{m}", String(stats.next.milestone))
                : t.dash.milestoneAll}
            </p>
            <dl className="stats">
              <div><dt>{t.dash.total}</dt><dd>{stats.total}</dd></div>
              <div><dt>{t.dash.best}</dt><dd>{stats.best}</dd></div>
            </dl>
          </section>

          <section className="card" aria-labelledby="mission-title">
            <h2 id="mission-title" style={{ fontSize: "1.2rem" }}>{t.missionTitle}</h2>
            <p>{t.move.days[weekdayOf(today)].title}, {t.move.days[weekdayOf(today)].minutes} min</p>
            <Link href="/move">{t.dash.seeRoutine}</Link>
          </section>

          <Link className="btn" href="/log" style={{ textAlign: "center", textDecoration: "none" }}>
            {t.dash.logCta}
          </Link>
        </>
      )}

      <Link className="btn urge" href="/calm">{t.urgeButton}</Link>
    </main>
  );
}
