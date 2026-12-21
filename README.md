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
- Contact form: messages go through Web3Forms (free, 250/month), so your email is never published. The access key is in `lib/site.ts`; change it there if you create a new one at https://web3forms.com.
- Profile photo: put it at `public/profile.jpg` and set `photo: "/profile.jpg"` in `lib/site.ts`.

## Deploy

**GitHub Pages:** in the repository go to Settings → Pages → Source and choose "GitHub Actions". Every push to `main` publishes the site at `https://jcandiap.github.io/portfolio/`.

**Vercel:** import the repository at vercel.com/new. No settings needed.
