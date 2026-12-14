import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm";

const cfg = window.CARBONZ_CONFIG;

export const supabase = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
  auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

// Desktop hand-off request, kept across the magic-link / Google round trip.
const PENDING_KEY = "cz_desktop_pending";
const PENDING_TTL_MS = 15 * 60 * 1000;

const STATE_RE = /^[A-Za-z0-9._~-]{16,256}$/;
const CHALLENGE_RE = /^[A-Za-z0-9_-]{43}$/; // base64url SHA-256, no padding

/** Reads ?client=desktop&state&code_challenge&code_challenge_method=S256. Returns null, a request, or "invalid". */
export function readDesktopParams(search) {
  const p = new URLSearchParams(search);
  if (p.get("client") !== "desktop") return null;
  const state = p.get("state") || "";
  const challenge = p.get("code_challenge") || "";
  const method = p.get("code_challenge_method") || "";
  if (method !== "S256" || !STATE_RE.test(state) || !CHALLENGE_RE.test(challenge)) return "invalid";
  return { state, challenge };
}

export function savePending(req) {
  localStorage.setItem(PENDING_KEY, JSON.stringify({ ...req, exp: Date.now() + PENDING_TTL_MS }));
}

export function loadPending() {
  try {
    const v = JSON.parse(localStorage.getItem(PENDING_KEY) || "null");
    if (!v || v.exp < Date.now()) { localStorage.removeItem(PENDING_KEY); return null; }
    return v;
  } catch { localStorage.removeItem(PENDING_KEY); return null; }
}

export function clearPending() { localStorage.removeItem(PENDING_KEY); }

/** Builds the fixed app callback. The target is never read from the URL. */
export function desktopCallbackUrl(code, state) {
  const u = new URL(cfg.desktopCallback);
  u.searchParams.set("code", code);
  u.searchParams.set("state", state);
  return u.toString();
}
