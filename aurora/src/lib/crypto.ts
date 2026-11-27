// Cifrado AES-GCM de 256 bits con Web Crypto. La clave no se puede extraer del navegador.
export type Sealed = { iv: Uint8Array; ct: Uint8Array };

const enc = new TextEncoder();
const dec = new TextDecoder();

export function newKey(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

export async function seal(key: CryptoKey, value: unknown): Promise<Sealed> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const buf = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv as BufferSource }, key, enc.encode(JSON.stringify(value)));
  return { iv, ct: new Uint8Array(buf) };
}

export async function unseal<T>(key: CryptoKey, sealed: Sealed): Promise<T> {
  const buf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: sealed.iv as BufferSource }, key, sealed.ct as BufferSource);
  return JSON.parse(dec.decode(buf)) as T;
}
