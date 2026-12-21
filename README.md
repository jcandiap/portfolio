# José Candia · Portfolio

Bilingual (English / Spanish) portfolio built with Next.js and Tailwind CSS, exported as a static site.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Visitors are sent to `/en/` or `/es/` based on their browser language.

## Edit content

- `lib/content.ts`: all texts, case studies, experience and education, in both languages.
- `lib/site.ts`: links (Upwork, LinkedIn, GitHub), photo and tech stack.
- Contact form: get a free access key at https://web3forms.com (250 messages/month) and set `NEXT_PUBLIC_WEB3FORMS_KEY` (in `.env.local` for local runs, as a repository variable for GitHub Pages, or in Vercel settings). Without a key the form is hidden.
- Profile photo: put it at `public/profile.jpg` and set `photo: "/profile.jpg"` in `lib/site.ts`.

## Deploy

**GitHub Pages:** in the repository go to Settings → Pages → Source and choose "GitHub Actions". Every push to `main` publishes the site at `https://jcandiap.github.io/portfolio/`.

**Vercel:** import the repository at vercel.com/new. No settings needed.
