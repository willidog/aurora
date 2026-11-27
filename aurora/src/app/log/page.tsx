"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useVault } from "@/lib/useVault";
import { validateEntryDate, type EntryStatus } from "@/lib/streak";
import t from "@/i18n/es.json";

export default function LogPage() {
  const { state, today, saveEntry } = useVault();
  const [date, setDate] = useState(today);
  const [status, setStatus] = useState<EntryStatus>("ok");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  // Al cambiar de fecha, cargamos lo que ya había guardado ese día.
  useEffect(() => {
    const e = state?.entries.find((x) => x.date === date);
    setStatus(e?.status ?? "ok");
    setNote(e?.note ?? "");
    setMsg(null);
  }, [date, state]);

  if (!state) return <main className="shell"><p className="muted" role="status">{t.dash.loading}</p></main>;

  if (!state.startDate) {
    return (
      <main className="shell">
        <section className="card">
          <p>{t.log.needStart}</p>
          <Link className="btn" href="/" style={{ display: "inline-block", textDecoration: "none" }}>{t.nav.home}</Link>
        </section>
      </main>
    );
  }

  const startDate = state.startDate;

  async function onSave() {
    const check = validateEntryDate(date, startDate, today);
    if (!check.ok) {
      const text = check.reason === "future" ? t.log.errors.future : check.reason === "before-start" ? t.log.errors.beforeStart : t.log.errors.invalid;
      setMsg({ kind: "error", text });
      return;
    }
    await saveEntry({ date, status, note: note.trim() || undefined });
    setMsg({ kind: "ok", text: status === "ok" ? t.log.savedOk : t.log.savedSlip });
  }

  return (
    <main className="shell">
      <h1>{t.log.title}</h1>
      <section className="card">
        <label className="field">
          {t.log.dateLabel}
          <input type="date" value={date} min={startDate} max={today} onChange={(e) => setDate(e.target.value)} />
        </label>

        <fieldset className="choices">
          <legend>{t.log.statusLabel}</legend>
          <label className={status === "ok" ? "choice on" : "choice"}>
            <input type="radio" name="status" checked={status === "ok"} onChange={() => setStatus("ok")} />
            {t.log.okOpt}
          </label>
          <label className={status === "slip" ? "choice on" : "choice"}>
            <input type="radio" name="status" checked={status === "slip"} onChange={() => setStatus("slip")} />
            {t.log.slipOpt}
          </label>
        </fieldset>

        <label className="field">
          {t.log.noteLabel}
          <textarea rows={4} maxLength={1000} value={note} placeholder={t.log.notePlaceholder} onChange={(e) => setNote(e.target.value)} />
        </label>

        <button className="btn" type="button" onClick={onSave}>{t.log.save}</button>
        {msg && <p role={msg.kind === "error" ? "alert" : "status"} className={msg.kind === "error" ? "msg err" : "msg"}>{msg.text}</p>}
      </section>
    </main>
  );
}
