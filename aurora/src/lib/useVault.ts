"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { emptyState, loadState, saveState, type VaultState } from "./vault";
import { setField, toggleHabit, type DayWell } from "./wellbeing";
import { toDateKey } from "./dates";
import { computeStats, upsertEntry, type Entry, type Stats } from "./streak";

export function useVault() {
  const [state, setState] = useState<VaultState | null>(null);
  const [failed, setFailed] = useState(false);
  const ref = useRef<VaultState>(emptyState());
  const today = useMemo(() => toDateKey(new Date()), []);

  useEffect(() => {
    loadState()
      .then((s) => { ref.current = s; setState(s); })
      .catch(() => setFailed(true));
  }, []);

  const commit = useCallback(async (next: VaultState) => {
    ref.current = next;
    setState(next);
    try { await saveState(next); } catch { setFailed(true); }
  }, []);

  const start = useCallback((date: string) => commit({ ...ref.current, startDate: date }), [commit]);
  const saveEntry = useCallback(
    (e: Entry) => commit({ ...ref.current, entries: upsertEntry(ref.current.entries, e) }),
    [commit]
  );

  const patchDay = useCallback(
    (date: string, patch: Partial<DayWell>) => commit({ ...ref.current, well: setField(ref.current.well, date, patch) }),
    [commit]
  );
  const toggleHabitFor = useCallback(
    (date: string, id: string) => commit({ ...ref.current, well: toggleHabit(ref.current.well, date, id) }),
    [commit]
  );

  const stats: Stats | null = useMemo(() => {
    if (!state?.startDate) return null;
    try { return computeStats(state.startDate, state.entries, today); } catch { return null; }
  }, [state, today]);

  return { state, failed, today, stats, start, saveEntry, patchDay, toggleHabitFor };
}
