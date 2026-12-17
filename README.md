# Fariel's Personal Portfolio

Editorial-style personal portfolio for **Muhammad Fariel Zaky Faheza** — Flutter & Web Developer, Informatics student at UPN "Veteran" Yogyakarta.

## Design System
- **Themes:** Warm **Paper** (`#F1ECE2`, default) + **Black** (`#060606`) gallery toggle via `next-themes`
- **Accent:** Botanical Sage (`#36692C` / `#4A803D` on Paper, `#7CB369` on Black)
- **Typography:** Self-hosted `Instrument Serif`, `Instrument Sans`, and `Geist Mono` (`next/font/local`)
- **Tokens:** Three-layer architecture in `design-system/tokens.json`, `design-system/tokens.css`, and `design-system/MASTER.md`
- **Languages:** English (`/en`) & Bahasa Indonesia (`/id`) via `next-intl`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (automatically routes to `/en`, switchable to `/id`).

## Where to Edit Real Content
- **Projects, Experience, Skills, Certifications, Links:** `src/data/portfolio.ts`
- **UI Copy (EN & ID):** `messages/en.json` and `messages/id.json`
- **Portrait Photo:** `public/images/fariel-portrait.jpg`
- **Résumé PDF:** `public/resume/Fariel-Zaky-Resume.pdf`
- **Contact Email Delivery:** Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` when deploying. Locally without a key, validated submissions log cleanly in your terminal.
