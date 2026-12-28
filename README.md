# Najwa Sabila Satari — Product Manager Portfolio

Personal portfolio website for **Najwa Sabila Satari**, Associate Product Manager.

## Tech Stack

- React 19 & TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Vercel Analytics

## Key Features

- **Interactive Case Studies** — Slide-over dossiers with `?case=<id>` deep links, real SARIMA thesis forecast plots, and the Ayako Ethnic Bag blueprint.
- **Experience Ledger** — Tabbed Work, Leadership, and Education history with expandable highlights and role photo strips.
- **Moments Gallery** — Curated portrait and landscape photos from Detikcom, Bank Indonesia, national awards, and campus milestones.
- **Certificate Vault** — Filterable archive of 18 verified certificates with a fullscreen keyboard-navigable lightbox.
- **CV & Share Ready** — In-browser CV viewing and PDF download, plus OpenGraph/Twitter preview cards.

## Structure

```text
.
├── portfolio/
│   ├── public/
│   │   ├── media/
│   │   │   ├── case-studies/    # SARIMA charts & Ayako blueprint
│   │   │   ├── certificates/    # 18 certificate previews + BNSP PDF
│   │   │   └── photos/          # Portraits & event photography
│   │   ├── Najwa-Sabila-Satari-CV.pdf
│   │   ├── favicon.svg
│   │   └── og-image.jpg
│   └── src/
│       ├── components/          # UI sections, drawer, lightbox & interactive labs
│       └── data/
│           └── portfolioData.ts # Single source of truth for site content
├── assets/                      # Original source photos & certificates
├── Jr Product Manager - Najwa Sabila Satari.md
└── Jr Product Manager - Najwa Sabila Satari.pdf
```

## Local Development

```bash
cd portfolio
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment

Deployed on **Vercel**:

1. Import this repository in Vercel.
2. Set **Root Directory** to `portfolio` (build command: `npm run build`, output directory: `dist`).
3. Enable **Analytics** in the Vercel project dashboard.
