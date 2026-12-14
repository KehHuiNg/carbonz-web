// desktop-authorize: called by carbon-z.app/signin for a signed-in user.
// Stores a one-time code (hashed) tied to the app's PKCE challenge and returns it for the carbonz:// redirect.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { CHALLENGE_RE, STATE_RE, corsHeaders, json, newCode, sha256Hex } from "../_shared/pkce.ts";

const url = Deno.env.get("SUPABASE_URL")!;
const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

Deno.serve(async (req) => {
  const cors = corsHeaders(req.headers.get("Origin"));
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405, cors);

  // Who is asking? Verify the caller's own access token.
  const authHeader = req.headers.get("Authorization") ?? "";
  const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false } });
  const { data: { user }, error: userError } = await userClient.auth.getUser();
  if (userError || !user) return json({ error: "unauthorized" }, 401, cors);

  let body: { state?: unknown; code_challenge?: unknown; code_challenge_method?: unknown };
  try { body = await req.json(); } catch { return json({ error: "invalid_request" }, 400, cors); }
  const state = typeof body.state === "string" ? body.state : "";
  const challenge = typeof body.code_challenge === "string" ? body.code_challenge : "";
  if (body.code_challenge_method !== "S256" || !STATE_RE.test(state) || !CHALLENGE_RE.test(challenge)) {
    return json({ error: "invalid_request" }, 400, cors);
  }

  const code = newCode();
  const { error } = await admin.from("desktop_auth_codes").insert({
    code_hash: await sha256Hex(code),
    user_id: user.id,
    code_challenge: challenge,
    state,
  });
  if (error) return json({ error: "server_error" }, 500, cors);

  // Opportunistic cleanup of old codes; failures don't matter.
  admin.rpc("purge_desktop_codes").then(() => {}, () => {});

  return json({ code, expires_in: 300 }, 200, cors);
});
