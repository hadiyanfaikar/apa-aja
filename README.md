# Personal Letter

A quiet, editorial digital letter built with Next.js (App Router), React, TypeScript, Tailwind CSS, Motion for React, and Lucide React.

## Customize the Letter

Edit [`src/data/letter.ts`](src/data/letter.ts) to update:

- `recipientName`: Full name shown as the hero focal point
- `eyebrow` and `subtitle`: Supporting hero lines
- `date`: Optional date line at the top of the letter sheet
- `salutation`: Opening greeting (for example, `Dear Maya,`)
- `paragraphs`: Body copy (add or remove items freely)
- `valediction`: Closing phrase before the signature
- `closingStatement`: Short understated note in the final section
- `signature`: Your name

No component edits are required to personalize the page.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.
