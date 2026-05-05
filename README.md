# JM Multiservices — ROI & Cost of Inaction Calculator

A client-side ROI calculator for AI automation audits and car dealership inventory analysis. Built with React + Vite + Tailwind CSS. No backend required.

---

## Local Setup

**Requirements:** Node.js 18+

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

---

## Modes

Switch modes via URL parameter — no code change needed:

```
http://localhost:5173/?mode=general
http://localhost:5173/?mode=dealership
```

To change the default mode, edit `src/lib/modeConfig.js`:

```js
export const APP_MODE = 'General'; // or 'Dealership'
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and set your booking URL:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Default |
|---|---|---|
| `VITE_BOOKING_URL` | CTA button destination | `https://jmmsaudits.netlify.app` |

---

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Set build settings:
   - **Framework:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Add environment variables in the Vercel dashboard (see above)
5. Deploy

The `vercel.json` rewrite rule is already in place for SPA routing.

---

## Project Structure

```
src/
├── pages/
│   └── ROICalculator.jsx      # Main page + all calculation logic
├── components/
│   └── roi/
│       ├── InputSidebar.jsx   # User inputs + quick stats
│       ├── BleedingDashboard.jsx  # Main COI bleed display
│       ├── RevenueChart.jsx   # Bar chart (Recharts)
│       ├── ProjectionCards.jsx
│       ├── CumulativeCOIChart.jsx
│       ├── CTASection.jsx     # Call to action + booking link
│       └── Footer.jsx
└── lib/
    └── modeConfig.js          # All mode/theme config lives here
```

---

## Built By

**JM Multiservices LLC** — Specialized AI & Automation Audits  
[jmmsaudits.netlify.app](https://jmmsaudits.netlify.app)
