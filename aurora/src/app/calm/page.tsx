"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { formatClock, IN_S, OUT_S, phaseAt, TOTAL_S } from "@/lib/breathing";
import t from "@/i18n/es.json";

export default function CalmPage() {
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const startedAt = useRef(0);

  // La frase cambia cada día; se elige en el cliente para no desajustar la hidratación.
  useEffect(() => { setPhraseIdx(new Date().getDate() % t.calm.phrases.length); }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const s = (Date.now() - startedAt.current) / 1000;
      if (s >= TOTAL_S) { setRunning(false); setDone(true); setElapsed(0); } else setElapsed(s);
    }, 200);
    return () => clearInterval(id);
  }, [running]);

  const start = () => { startedAt.current = Date.now(); setElapsed(0); setDone(false); setRunning(true); };
  const stop = () => { setRunning(false); setElapsed(0); };

  const p = running ? phaseAt(elapsed) : null;
  const inhale = p && !p.done && p.phase === "in";
  const scale = !p ? 0.8 : inhale ? 1 : 0.6;
  const secs = p && !p.done && p.phase === "out" ? OUT_S : IN_S;
  const word = p && !p.done ? (p.phase === "in" ? t.calm.inhale : t.calm.exhale) : "";

  return (
    <main className="shell">
      <h1>{t.calm.title}</h1>
      <p>{t.calm.intro}</p>

      <div className="breath-wrap">
        <div className="breath" style={{ transform: `scale(${scale})`, transitionDuration: `${secs}s` }} aria-hidden="true">
          {word}
        </div>
      </div>
      <p className="sr-only" role="status">{word}</p>

      {running ? (
        <>
          <p className="muted" style={{ textAlign: "center" }}>{t.calm.left.replace("{t}", formatClock(TOTAL_S - elapsed))}</p>
          <button className="btn" type="button" onClick={stop}>{t.calm.stop}</button>
        </>
      ) : done ? (
        <section className="card" role="status">
          <h2 style={{ fontSize: "1.2rem" }}>{t.calm.doneTitle}</h2>
          <p>{t.calm.doneText}</p>
          <Link className="btn" href="/wellbeing" style={{ display: "inline-block", textDecoration: "none" }}>{t.calm.doneCta}</Link>
        </section>
      ) : (
        <button className="btn" type="button" onClick={start}>{t.calm.start}</button>
      )}

      <section className="card">
        <h2 style={{ fontSize: "1.05rem" }}>{t.calm.missionTitle}</h2>
        <p>{t.calm.mission}</p>
        <p className="muted">{t.calm.phrases[phraseIdx]}</p>
      </section>

      <section className="card">
        <h2 style={{ fontSize: "1.05rem" }}>{t.calm.helpTitle}</h2>
        <p>{t.calm.help}</p>
      </section>
    </main>
  );
}
