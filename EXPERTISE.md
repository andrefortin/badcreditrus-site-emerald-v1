# EXPERTISE.md — badcreditrus-site-emerald-v1

Durable lessons and project-specific knowledge for the Bad Credit R Us emerald site.

## Architecture

- **Stack:** Vite 8 + React 19 + vanilla CSS (no framework)
- **Font:** Outfit (Google Fonts, imported in index.css)
- **Theme:** Dark emerald — `#0d1411` background, `#f0eadc` text, green accents
- **Structure:** Single-page app, all sections in `src/App.jsx`
- **Assets:** `src/assets/` (vite.svg, react.svg, hero.png)

## Site Sections (App.jsx)

1. **Hero** — BCR brand, value props, proof badges, stats/metrics
2. **Trust Rail** — 3 benefit cards (clarity, privacy, high-stakes)
3. **Spotlight** — Designed-for-trust visual + copy section
4. **Process** — 3-step journey (evaluate → approve → pay on results)
5. **Story** — 3 image panels (private intake, guided support, future-ready)
6. **Coverage** — 4 item types reviewed (collections, charge-offs, late payments, inquiries)
7. **Statement** — Standards-based approach card (FCRA-aligned disclaimer)
8. **Testimonials** — 2 client quotes (Monique L., Jared P.)
9. **Contact** — Static form (name, email, phone, message) + support email
10. **FAQ** — 4 expandable questions (details/summary elements)
11. **Disclaimer** — FCRA compliance footer

## Build & Deploy

```bash
npm run build    # vite build → dist/
npm run dev      # local dev server
npx vercel --prod --yes  # deploy to Vercel
```

## Key Decisions

- No CSS framework — keeps bundle minimal, full design control
- Pexels images via CDN — no local image hosting, fast loads
- Static contact form — form submission not wired (no backend)
- Outfit font — premium geometric sans-serif, matches "emerald trust" positioning
- Pay-on-results billing model — no setup fee, no monthly retainer (key differentiator)

## Compliance Notes

- Disclaimer required: "Neither you nor any credit repair organization has the right to remove accurate, current, and verifiable information from a credit report."
- No score guarantees — copy explicitly avoids promising specific outcomes
- FCRA-aligned language throughout — "inaccurate, outdated, duplicated, or unverifiable"
