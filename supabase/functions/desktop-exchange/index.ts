// desktop-exchange: called by the CarbonZ app (not a browser) with {code, code_verifier}.
// Consumes the one-time code, checks PKCE, and returns a fresh Supabase session for that user.
// Every failure returns the same generic error. Codes, verifiers and tokens are never logged.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { VERIFIER_RE, challengeFor, json, sha256Hex, timingSafeEqual } from "../_shared/pkce.ts";

const url = Deno.env.get("SUPABASE_URL")!;
const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

const invalid = () => json({ error: "invalid_grant" }, 400);

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  let body: { code?: unknown; code_verifier?: unknown };
  try { body = await req.json(); } catch { return invalid(); }
  const code = typeof body.code === "string" ? body.code : "";
  const verifier = typeof body.code_verifier === "string" ? body.code_verifier : "";
  if (!/^[A-Za-z0-9_-]{43}$/.test(code) || !VERIFIER_RE.test(verifier)) return invalid();

  // Single use: the update succeeds once, only while unexpired. A wrong verifier still burns the code.
  const { data, error } = await admin.rpc("consume_desktop_code", { p_code_hash: await sha256Hex(code) });
  const row = Array.isArray(data) ? data[0] : null;
  if (error || !row) return invalid();
  if (!timingSafeEqual(await challengeFor(verifier), row.code_challenge)) return invalid();

  // Mint a session for this user: a server-side magic link, verified immediately. No email is sent.
  const { data: userData, error: userErr } = await admin.auth.admin.getUserById(row.user_id);
  const email = userData?.user?.email;
  if (userErr || !email) return invalid();
  const { data: link, error: linkErr } = await admin.auth.admin.generateLink({ type: "magiclink", email });
  const tokenHash = link?.properties?.hashed_token;
  if (linkErr || !tokenHash) return invalid();

  const anon = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: verified, error: verifyErr } = await anon.auth.verifyOtp({ token_hash: tokenHash, type: "magiclink" });
  const s = verified?.session;
  if (verifyErr || !s) return invalid();

  return json({
    access_token: s.access_token,
    refresh_token: s.refresh_token,
    expires_in: s.expires_in,
    token_type: "bearer",
    user: { id: s.user.id, email: s.user.email, plan: s.user.app_metadata?.plan ?? "free", org_id: s.user.app_metadata?.org_id ?? null },
  }, 200);
});
