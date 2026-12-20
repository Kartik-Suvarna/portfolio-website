# Kartik Suvarna — Personal Portfolio (`kartiksuvarna.me`)

Personal portfolio and interactive QA Lab for **Kartik Suvarna** (`QA Automation Engineer | SDET`). Built with **Vite + React + TypeScript + Tailwind CSS v4**, smoke-tested with **Playwright**, and deployed to **GitHub Pages** with a custom **Namecheap** domain.

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local dev server
- `npm run typecheck` — Run TypeScript type check
- `npm run build` — Build production bundle into `dist/`
- `npm run preview` — Preview production build on `localhost:4173`
- `npm run test:e2e` — Run Playwright smoke suite against `dist/`

## Updating Content

- **Profile, Experience, Project, Skills, Education:** edit `src/data/portfolio.ts`
- **QA Lab Mini-Games:** edit `src/data/games.ts`
- **Resume PDF:** replace `public/Kartik_Suvarna_QA_Resume.pdf`

## Publishing to GitHub Pages + Namecheap (`kartiksuvarna.me`)

1. Push this project to a GitHub repository under `Kartik-Suvarna` (e.g., `personal-website` or `Kartik-Suvarna.github.io`) on branch `main`.
2. In your GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Wait for the **Deploy Portfolio to GitHub Pages** workflow to pass (it runs `typecheck`, `build`, Playwright tests, and deploys `./dist` including `CNAME = kartiksuvarna.me`).
4. In **Namecheap → Domain List → Manage → Advanced DNS**, configure:
   - Remove any default parking/URL redirect records that conflict.
   - Add four **A Records** for Host `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Add one **CNAME Record**:
     - Host: `www`
     - Value: `kartik-suvarna.github.io`
5. Back in GitHub **Settings → Pages**:
   - Confirm Custom domain is set to `kartiksuvarna.me`.
   - Once DNS check succeeds (usually 5–60 minutes), enable **Enforce HTTPS**. *(GitHub Pages automatically provisions and renews free TLS via Let's Encrypt — you do not need to manually install Namecheap's PositiveSSL cert.)*
6. Reminder: check **Auto-Renew** in Namecheap before your free Year 1 `.me` domain expires.
