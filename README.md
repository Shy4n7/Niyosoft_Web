# Niyosoft Technologies Website

**The company website for Niyosoft Technologies: a fast static site that explains the services and makes it easy to get in touch.**

![Home page of the Niyosoft website](docs/home.png)

## Features

- Service cards, a project case study, team profiles and videos
- Contact by phone, WhatsApp or email
- Works with a keyboard and respects reduced-motion settings
- Search setup: sitemap, structured data and share images
- 35 end-to-end tests for desktop and mobile

## Tech stack

Next.js 15 (static export), React 19, TypeScript, Tailwind CSS 4, Playwright, Cloudflare Pages

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `out/`. Business details (phone, email, address, domain) live in `src/lib/site.ts`; services in `src/lib/services.ts`.

## Test

```bash
npx playwright install chromium
npm run test:e2e
```

## Domain

The site URL defaults to `https://niyosoft.in`. If you register a different domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://niyosoft.com`) in the Cloudflare Pages environment variables. It drives canonical URLs, the sitemap and social share tags.

## Deploy to Cloudflare Pages

1. Buy the domain in Cloudflare dashboard > Domain Registration > Register Domains.
2. Push this folder to a GitHub repository.
3. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick the repository.
4. Build settings: framework preset `Next.js (Static HTML Export)`, build command `npm run build`, output directory `out`.
5. After the first deploy: project > Custom domains > add the domain (and `www`).

Manual deploy without Git:

```bash
npm run build
npx wrangler pages deploy out --project-name niyosoft
```

## After launch

- Add the site to Google Search Console and submit `/sitemap.xml`.
- Create a Google Business Profile for the office.

## What I learned

- A static export keeps a business site fast and cheap to host.
- End-to-end tests are worth it even for a small site. They cover the menu, slider and keyboard use on every change.
- Keeping business details in one file makes updates safe.

## License

All rights reserved. The code, brand and photos belong to Niyosoft Technologies.
