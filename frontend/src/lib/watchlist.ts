import { useSyncExternalStore } from 'react';

/**
 * My list, stored in this browser.
 *
 * Kept local on purpose. A server-side list would need a table, a route and a
 * migration, and backend/src/routes is not ours to extend for a convenience
 * feature. Local storage means the list works signed out, survives a reload,
 * and never puts another row of personal data on the server — which is the
 * right trade for "titles I might watch".
 */

const KEY = 'reelroom.list';

const read = (): string[] => {
  if (typeof localStorage === 'undefined') return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
};

let slugs: string[] = read();
const listeners = new Set<() => void>();

function write(next: string[]) {
  slugs = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing with storage disabled. The list stays in memory for
    // this page view rather than throwing under the user's click.
  }
  for (const listener of listeners) listener();
}

export function toggleInList(slug: string) {
  write(slugs.includes(slug) ? slugs.filter((s) => s !== slug) : [slug, ...slugs]);
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Another tab changing the list should update this one.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) { slugs = read(); onChange(); }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
}

const snapshot = () => slugs;
const serverSnapshot = () => EMPTY;
const EMPTY: string[] = [];

export function useWatchlist(): string[] {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
