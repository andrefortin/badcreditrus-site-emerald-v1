# AGENTS.md — badcreditrus-site-emerald-v1

Agent protocol for the Bad Credit R Us emerald-edition site.

## Project Identity

- **Project:** badcreditrus-site-emerald-v1 (Vite + React)
- **Brand:** Bad Credit R Us
- **Edition:** Emerald trust edition
- **Domain:** badcreditrus.com
- **Client:** Calvin K Coates (owner), Andre Fortin (operator)
- **Support email:** support@badcreditrus.com
- **State of incorporation:** North Carolina (2026)

## Mandatory Protocols

1. **Skill Discovery Protocol:** When faced with a novel capability request, first use `find-skills` to verify capability existence.
2. **Image Generation Protocol:** When image generation is required, output the detailed prompt for external generation — do not hallucinate images.
3. **Version Control Protocol:** All significant structural changes must be committed to Git and documented.

## Project Rules

- Keep the site single-page (SPA) — all sections in App.jsx
- Images sourced from Pexels (free stock) — use direct CDN URLs
- Contact form is static/demo — no backend wired yet
- CSS is single-file in index.css — no Tailwind, no CSS modules
- Font: Outfit (Google Fonts) — emerald dark theme (#0d1411 background)
- Build: `vite build` → output to `dist/`
- Deployment target: Vercel

## Known Gotchas

- Vite 8 + React 19 — use `@vitejs/plugin-react` (Oxc), not the SWC plugin
- Vercel deploy: use `npx vercel --prod --yes`; CLI v53 deprecated `--name` and `--scope`
- `dist/` is the build output directory — Vercel auto-detects Vite projects
