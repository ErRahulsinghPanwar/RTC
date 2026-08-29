# RTC Gensets — Website

A global-level, animated marketing site for RTC Gensets (Gurugram), built with
React + Vite + Tailwind CSS + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
vercel
```
Follow the prompts (framework preset: Vite). That's it — Vercel auto-detects
the build command (`npm run build`) and output folder (`dist`).

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Vite**. Leave build settings as default. Deploy.

## Customize

- Colors & fonts: `tailwind.config.js`
- Copy & content: each file in `src/components/`
- Genset capacity tiers (placeholder — replace with your real lineup): `src/components/Products.jsx`
- Phone number / address / map: `src/components/Nav.jsx` and `src/components/Contact.jsx`
