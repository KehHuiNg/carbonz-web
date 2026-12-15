import { supabase, readDesktopParams, savePending, loadPending, clearPending, desktopCallbackUrl } from "/assets/auth.js";

const cfg = window.CARBONZ_CONFIG;
const $ = (id) => document.getElementById(id);
const views = ["view-signin", "view-sent", "view-desktop", "view-opening"];
function show(id) { views.forEach((v) => { $(v).hidden = v !== id; }); }
function fail(el, msg) { el.textContent = msg; el.hidden = false; }

const redirectTo = `${location.origin}/signin/`;

// 1. Desktop request in the URL? Validate and remember it, then tidy the address bar.
const fromUrl = readDesktopParams(location.search);
if (fromUrl === "invalid") {
  clearPending();
  fail($("error"), "This sign-in link from the app isn't valid. Go back to CarbonZ and click Sign in again.");
} else if (fromUrl) {
  savePending(fromUrl);
}
const plan = new URLSearchParams(location.search).get("plan");
if (plan && ["pro", "business"].includes(plan)) sessionStorage.setItem("cz_plan_intent", plan);
if (fromUrl || plan) history.replaceState(null, "", "/signin/");

const pending = loadPending();
if (pending) {
  $("desktop-note").hidden = false;
  $("eyebrow").textContent = "Sign in to the CarbonZ app";
}

if (cfg.googleEnabled) { $("google").hidden = false; $("google-divider").hidden = false; }

// 2. Sign-in options.
$("google").addEventListener("click", async () => {
  const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
  if (error) fail($("error"), "Google sign-in didn't start. Try again or use your email.");
});

$("email-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("error").hidden = true;
  const email = $("email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail($("error"), "Enter a valid email address.");
  $("email-submit").disabled = true;
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo, shouldCreateUser: true } });
  $("email-submit").disabled = false;
  if (error) {
    const msg = error.status === 429 ? "Too many links requested. Wait a minute and try again." : "We couldn't send the link. Check the address and try again.";
    return fail($("error"), msg);
  }
  $("sent-to").textContent = email;
  show("view-sent");
});
$("back").addEventListener("click", () => show("view-signin"));

// 3. Signed in: either hand off to the app or go to the account page.
async function onSignedIn(session) {
  const req = loadPending();
  if (!req) { location.replace("/account/"); return; }
  $("desktop-email").textContent = session.user.email || "your account";
  show("view-desktop");
}

$("desktop-continue").addEventListener("click", async () => {
  const req = loadPending();
  $("desktop-error").hidden = true;
  if (!req) return fail($("desktop-error"), "This request from the app has expired. Go back to CarbonZ and click Sign in again.");
  $("desktop-continue").disabled = true;
  const { data, error } = await supabase.functions.invoke("desktop-authorize", {
    body: { state: req.state, code_challenge: req.challenge, code_challenge_method: "S256" },
  });
  $("desktop-continue").disabled = false;
  if (error || !data?.code) return fail($("desktop-error"), "We couldn't connect the app. Go back to CarbonZ and click Sign in again.");
  clearPending();
  const url = desktopCallbackUrl(data.code, req.state);
  $("open-link").href = url;
  show("view-opening");
  location.href = url;
});

$("desktop-switch").addEventListener("click", async () => {
  await supabase.auth.signOut({ scope: "local" });
  show("view-signin");
});

const { data: { session } } = await supabase.auth.getSession();
if (session) onSignedIn(session);
supabase.auth.onAuthStateChange((event, s) => { if (event === "SIGNED_IN" && s) onSignedIn(s); });
