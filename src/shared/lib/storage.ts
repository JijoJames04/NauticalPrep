/** Safe browser storage: every call is wrapped, and an in-memory fallback keeps the app working when storage is blocked. */
const PREFIX = 'np.';
const memory = new Map<string, string>();

function ls(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

export function load<T>(key: string): T | null {
  let raw: string | null | undefined;
  try {
    raw = ls()?.getItem(PREFIX + key);
  } catch {
    raw = undefined;
  }
  raw = raw ?? memory.get(PREFIX + key) ?? null;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function save(key: string, value: unknown): boolean {
  const raw = JSON.stringify(value);
  memory.set(PREFIX + key, raw);
  try {
    ls()?.setItem(PREFIX + key, raw);
    return true;
  } catch {
    return false;
  }
}

export function remove(key: string): void {
  memory.delete(PREFIX + key);
  try {
    ls()?.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

export function keys(prefix: string): string[] {
  const out = new Set<string>();
  for (const k of memory.keys()) if (k.startsWith(PREFIX + prefix)) out.add(k.slice(PREFIX.length));
  try {
    const s = ls();
    if (s) for (let i = 0; i < s.length; i++) {
      const k = s.key(i);
      if (k && k.startsWith(PREFIX + prefix)) out.add(k.slice(PREFIX.length));
    }
  } catch {
    /* ignore */
  }
  return [...out];
}
