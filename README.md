# Trellic — Landing Page

A warm, community-focused landing page for Trellic built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## Prerequisites

- [Node.js](https://nodejs.org/) **v18 or higher** (check with `node -v`)
- npm (comes with Node.js) or yarn

If you don't have Node.js installed, download it from https://nodejs.org/ — pick the **LTS** version.

---

## Installation (Step by Step)

### 1. Unzip this project

Unzip `trellic.zip` to wherever you keep projects:

```bash
unzip trellic.zip
cd trellic
```

### 2. Install dependencies

```bash
npm install
```

This downloads Next.js, React, Tailwind, Framer Motion, and all other packages. Takes 1–2 minutes.

### 3. Start the dev server

```bash
npm run dev
```

You'll see output like:

```
▲ Next.js 14.x.x
- Local:   http://localhost:3000
```

### 4. Open in your browser

Go to **http://localhost:3000** — you should see the full Trellic landing page.

---

## Project Structure

```
trellic/
├── src/
│   ├── app/
│   │   ├── layout.tsx          ← root layout (fonts, metadata)
│   │   ├── page.tsx            ← main page (assembles sections)
│   │   └── globals.css         ← design tokens + Tailwind
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      ← sticky nav with mobile hamburger
│   │   │   └── Footer.tsx
│   │   ├── landing/
│   │   │   ├── HeroSection.tsx ← hero with dashboard mockup
│   │   │   ├── StatsBar.tsx    ← animated stat counters
│   │   │   ├── HowItWorks.tsx  ← 3-step explanation
│   │   │   └── Testimonial.tsx ← quote + CTA
│   │   └── ui/
│   │       ├── Button.tsx      ← 3 variants (green, dark, outline)
│   │       ├── FadeUp.tsx      ← scroll-triggered animation
│   │       ├── Counter.tsx     ← animated number counter
│   │       ├── Icons.tsx       ← all SVG icons
│   │       ├── Logo.tsx        ← Trellic logo
│   │       ├── Widgets.tsx     ← ProgressBar, NonprofitRow, MapArea
│   │       ├── DashboardMockup.tsx ← the browser-frame UI mockup
│   │       └── AllocationOverlay.tsx ← floating $125/month card
│   └── lib/
│       ├── constants.ts        ← data (stats, nonprofits, steps)
│       └── hooks.ts            ← useInView, useScrolled
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Building for Production

```bash
npm run build
npm start
```

## Deploying to Vercel

1. Push this project to a GitHub repo
2. Go to https://vercel.com, sign in, click **New Project**
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site will be live at `your-project.vercel.app` within ~60 seconds

---

## Design Tokens

All colors, fonts, spacing, and radii are defined as CSS custom properties in `src/app/globals.css` and extended into Tailwind via `tailwind.config.ts`. To adjust the visual identity, edit the `:root` variables in `globals.css`.

## Key Fonts

- **Playfair Display** — headlines, stats, testimonial quote
- **DM Sans** — body text, labels, buttons, navigation

Both load automatically via `next/font/google` with `display: swap` for zero layout shift.
