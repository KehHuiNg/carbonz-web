# carbon-z.app: sign-in, account and download

A static site (no build step) plus a Supabase backend. It provides:

- `/signin/`: email magic link and, optionally, Google. It also handles the desktop app hand-off.
- `/account/`: email, plan, "Sign out of this browser" and "Sign out everywhere".
- `/download/`: early-access email list until the first notarized build exists. To turn it into a direct download, set `DOWNLOAD_URL` in `download/index.html`.
- `/`: a small holding homepage with "Download for Mac" and "Sign in".

## Desktop hand-off (contract with the CarbonZ app)

1. The app opens `https://www.carbon-z.app/signin/?client=desktop&state=STATE&code_challenge=CHALLENGE&code_challenge_method=S256`
   - `state`: 16 to 256 characters from `[A-Za-z0-9._~-]`.
   - `code_challenge`: base64url(SHA-256(verifier)), 43 characters.
2. The user signs in. The page says "You're signing in to the CarbonZ app on this computer", and the user clicks **Open CarbonZ**.
3. The page calls `desktop-authorize`, then redirects to the fixed URL `carbonz://auth/callback?code=CODE&state=STATE`. The redirect target is never taken from the URL.
4. The app checks `state`, then calls:
   ```
   POST https://<project-ref>.supabase.co/functions/v1/desktop-exchange
   {"code": "...", "code_verifier": "..."}
   ```
   It gets back `{access_token, refresh_token, expires_in, token_type, user: {id, email, plan, org_id}}`. Every failure returns `400 {"error":"invalid_grant"}`.
5. Codes are single use and expire after 5 minutes. They are stored only as SHA-256 hashes. A wrong verifier also uses up the code.
6. `plan` (free, pro or business) and `org_id` are in `app_metadata`, so they are in the JWT and users can't edit them. New users start on `free`.

## Setup

1. **Supabase project.** Apply `supabase/migrations/*.sql`. Deploy both functions in `supabase/functions` (`desktop-exchange` runs with JWT verification off; see `config.toml`). Apply the auth settings in `config.toml`, including refresh-token rotation and the redirect URLs.
2. **Config.** Put the project URL and anon key in `docs/assets/config.js`. The anon key is meant to be public.
3. **Email.** Supabase's built-in email sender only allows a few emails an hour. Before launch, add a custom SMTP sender (for example Resend) under Auth, then SMTP Settings.
4. **Google (optional).** Create an OAuth client in Google Cloud with the redirect URI `https://<project-ref>.supabase.co/auth/v1/callback` and add it under Auth, then Providers, then Google. Then set `googleEnabled: true` in `config.js`.
5. **Hosting.** Serve the `docs/` folder as-is (GitHub Pages: branch main, folder /docs). It's set up for GitHub Pages: the `CNAME` file holds `www.carbon-z.app`, and `.nojekyll` is included.
6. **DNS for carbon-z.app** (at your registrar), for GitHub Pages:
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `CNAME` for `www`: `<github-user>.github.io`
   - Then turn on "Enforce HTTPS" in the repository's Pages settings. Every `.app` domain must use HTTPS.

## Tests

`supabase/functions/_shared/pkce.ts` passes the RFC 7636 S256 test vector. Run `node --experimental-strip-types` on a small script, or `deno test`.

## Marketing site (web/)

The marketing pages are a Vite + React app in `web/`, ported from the old Lovable site.
`web/public/` holds the static sign-in, account and download pages, which are copied as-is.

    cd web && npm install && npm run build   # writes ../docs, then commit docs/

`npm run build` empties `docs/` and rebuilds it, so edit files in `web/`, never in `docs/`.

### Wording (30 December 2026)

The site follows the plain words guide in the app repository (`docs/plain-words.md`). Each feature carries a label for how far along it is ("In the test build", "Being built", "Coming soon"): change it in `web/src/components/home/Features.tsx` when that changes. `web/public/carbonz-social.png` is a 1200 by 630 picture of the homepage without its header: take it again when the headline changes.

### Taken down on 29 December 2026

The site now describes only what the app does: find, protect and prove, for Claude Code on a Mac. The business, developer and pricing pages, and the parts about key swap, traps, clean-up and company policy, are in the history at `bc959c1`. Bring a page back only when the app does what it says.

### Preview (web/preview/)

The homepage with the free check form added, waiting for approval and for its privacy policy, storage and texted codes. `npx vite build -c vite.preview.config.ts` in `web/` writes `dist-preview/`. It never writes to `docs/`, so it is never published. The form sends nothing.
