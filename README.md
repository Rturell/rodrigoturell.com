# rodrigoturell.com

Portfolio of Rodrigo Turell, built with Astro. English at `/` and Spanish at `/es/`.

## Where to edit things

- `src/i18n/en.ts` and `src/i18n/es.ts`: all the copy.
- `src/data.ts`: links, stack, work cases, projects, experience and education.
- `src/components/Home.astro`: the page and its styles.
- `scripts/og.mjs`: social share image (`public/og.png`). Run `node scripts/og.mjs` after changing it.

## Commands

```sh
npm install
npm run dev     # http://localhost:4321
npm run build
```

## Deploy

Hosted on Vercel (project `rodrigoturell-com`) at https://rodrigoturell-com.vercel.app. Every push to `main` deploys automatically.

## To do

- "What I do" cases are generic: replace them with real work (without client names).
- Side projects are commented out in `Home.astro` and `llms.txt.ts` until they're ready.
- Updated resume PDF (the previous one was from 2023 and wasn't included).
- Move the rodrigoturell.com domain from Netlify to Vercel.
