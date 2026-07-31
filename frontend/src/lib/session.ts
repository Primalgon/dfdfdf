import { useSyncExternalStore } from 'react';
import { api } from './api';

/**
 * Who is signed in, shared across the app.
 *
 * This is a read-through cache over GET /api/auth/me and nothing more. It
 * deliberately stores no token: the session lives in a `__Host-` httpOnly
 * cookie the browser attaches on its own, and the CSRF half is read from a
 * second cookie by lib/api.ts. There is nothing here for a script to steal,
 * which is the entire reason the backend was built that way.
 *
 * Do not add password handling, token refresh, or expiry logic here. All three
 * already exist in backend/src/middleware/auth.ts, and a second implementation
 * in the client is how the two drift apart.
 */

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  role: string;
  email_verified: boolean;
}

export interface SessionState {
  /** 'unknown' until the first /me lands; components render a skeleton until then. */
  status: 'unknown' | 'ready';
  user: SessionUser | null;
}

let state: SessionState = { status: 'unknown', user: null };
const listeners = new Set<() => void>();

function set(next: SessionState) {
  state = next;
  for (const listener of listeners) listener();
}

let inflight: Promise<void> | null = null;

/** Ask the server who we are. Concurrent callers share one request. */
export function refreshSession(): Promise<void> {
  if (inflight) return inflight;
  inflight = api.auth.me()
    .then((res) => set({ status: 'ready', user: res.authenticated && res.user ? res.user : null }))
    // A failed /me means "not signed in as far as this page is concerned".
    // Anything stronger would lock a member out of the site over a dropped
    // request.
    .catch(() => set({ status: 'ready', user: null }))
    .finally(() => { inflight = null; });
  return inflight;
}

/** Called by the login page so the header updates without a second round trip. */
export function setSessionUser(user: SessionUser | null) {
  set({ status: 'ready', user });
}

/**
 * Sign out. The server revokes the session row and clears both cookies; we
 * clear local state either way, because a client that still believes it is
 * signed in after the user asked to leave is the worse failure.
 */
export async function signOut(): Promise<void> {
  try {
    await api.auth.logout();
  } finally {
    set({ status: 'ready', user: null });
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (state.status === 'unknown') queueMicrotask(() => { void refreshSession(); });
  return () => { listeners.delete(onChange); };
}

const snapshot = () => state;

export function useSession(): SessionState {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}
