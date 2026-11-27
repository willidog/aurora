"use client";
import Mascot from "@/components/Mascot";
import Medal from "@/components/Medal";
import { useVault } from "@/lib/useVault";
import { computeAchievements, tochiStage } from "@/lib/achievements";
import t from "@/i18n/es.json";

export default function AchievementsPage() {
  const { state, stats } = useVault();

  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;
  if (!state.startDate || !stats) return <main className="shell"><h1>{t.achievements.title}</h1><p className="card">{t.achievements.empty}</p></main>;

  const list = computeAchievements(stats, state.entries);
  const stage = tochiStage(stats.total);
  const earnedCount = list.filter((a) => a.earned).length;
  const items = t.achievements.items as Record<string, { name: string; desc: string }>;

  return (
    <main className="shell">
      <h1>{t.achievements.title}</h1>

      <section className="card tochi-card">
        <Mascot label={t.mascotAlt} size={120} stage={stage} />
        <div>
          <h2 style={{ fontSize: "1.1rem" }}>{t.stages[stage]}</h2>
          <p className="muted">{t.achievements.stageHint}</p>
        </div>
      </section>

      <p className="muted" role="status">{t.achievements.count.replace("{n}", String(earnedCount)).replace("{t}", String(list.length))}</p>

      <ul className="medals">
        {list.map((a) => (
          <li key={a.id} className={a.earned ? "medal earned" : "medal"}>
            <Medal glyph={a.glyph} earned={a.earned} />
            <h3 style={{ fontSize: "1rem" }}>{items[a.id].name}</h3>
            <p className="muted">{items[a.id].desc}</p>
            <p className="medal-state">
              {a.earned ? t.achievements.earned : t.achievements.progress.replace("{v}", String(a.value)).replace("{g}", String(a.goal))}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
