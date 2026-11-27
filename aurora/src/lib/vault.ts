// Guardado local: todo queda en este dispositivo (IndexedDB), cifrado. Nada sale a ningún servidor.
import { newKey, seal, unseal, type Sealed } from "./crypto";
import type { Entry } from "./streak";
import type { WellMap } from "./wellbeing";

export type VaultState = { startDate: string | null; entries: Entry[]; well: WellMap };

export const emptyState = (): VaultState => ({ startDate: null, entries: [], well: {} });

const DB_NAME = "aurora";
const STORE = "kv";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbGet<T>(db: IDBDatabase, key: string): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const r = db.transaction(STORE).objectStore(STORE).get(key);
    r.onsuccess = () => resolve(r.result as T | undefined);
    r.onerror = () => reject(r.error);
  });
}

function idbPut(db: IDBDatabase, key: string, value: unknown): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getKey(db: IDBDatabase): Promise<CryptoKey> {
  let key = await idbGet<CryptoKey>(db, "key");
  if (!key) {
    key = await newKey();
    await idbPut(db, "key", key);
  }
  return key;
}

export async function loadState(): Promise<VaultState> {
  const db = await openDb();
  const sealed = await idbGet<Sealed>(db, "state");
  if (!sealed) return emptyState();
  const saved = await unseal<Partial<VaultState>>(await getKey(db), sealed);
  return { ...emptyState(), ...saved }; // datos de versiones anteriores no traen `well`
}

export async function saveState(state: VaultState): Promise<void> {
  const db = await openDb();
  await idbPut(db, "state", await seal(await getKey(db), state));
}

/** Borra todo (se conecta a "Borrar mis datos" en Ajustes, etapa 6). */
export function wipeAll(): Promise<void> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.deleteDatabase(DB_NAME);
    r.onsuccess = () => resolve();
    r.onerror = () => reject(r.error);
    r.onblocked = () => resolve();
  });
}
