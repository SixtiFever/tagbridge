# Tagapp bridge (web)

HTTPS landing page for shared debate links. Chat apps only make `https://` URLs tappable; this app shows a **Open in app** control that navigates to the native `tagapp://` deep link.

## Stack

- React 19 + TypeScript
- Vite
- Static SPA (no backend, no database)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
```

Output is in `dist/`. Preview production build:

```bash
npm run preview
```

## Deploy on Vercel

1. Push this repo to GitHub/GitLab/Bitbucket (or use the Vercel CLI).
2. In Vercel: **New Project** → import the repo. Root directory: this folder (`tagbridge` if the repo contains only this app).
3. Framework preset: **Vite** (or “Other” with `npm run build` and output `dist`).
4. `vercel.json` includes a SPA rewrite so routes like `/d/:id` load `index.html` and client-side routing works.

No environment variables are required for v1.

## Example URLs

After deployment, replace `<deployed-domain>` with your host (e.g. `tagapp-bridge.vercel.app`):

- `https://<deployed-domain>/d/<exampleTaglineId>`
- `https://<deployed-domain>/d/<exampleTaglineId>?takeId=<exampleTakeId>`

Deep link format (must match the native app):

- `tagapp://debate/<TAGLINE_ID>` (with optional `?takeId=<TAKE_ID>`)

## Acceptance

On a phone, opening the HTTPS URL shows the page; tapping **Open in app** attempts to open the app via `tagapp://` (the app must be installed and register the scheme).
