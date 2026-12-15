# Barun Mandal — Portfolio

My personal portfolio website: [barunkumarmandal.com.np](https://www.barunkumarmandal.com.np)

It showcases my experience, projects, and skills, with:

- A case-study page for every project (`/projects/<name>`)
- My resume (`/resume`), viewable in the browser or downloadable as a PDF — replace `public/Resume.pdf` to update it
- An interactive terminal — open it with Ctrl/⌘ + K and type `help`
- A live GitHub contribution graph
- Contact and "assign me a task" forms, protected by hCaptcha
- Generated link-preview images for social sharing

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, static export) with React 19 and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) components
- [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev) for form validation, [Web3Forms](https://web3forms.com) for delivery
- [TanStack Query](https://tanstack.com/query) for fetching GitHub activity
- Vercel Analytics and Speed Insights

## Getting started

Requires Node.js 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env.local   # then fill in your Web3Forms access key
pnpm dev                     # http://localhost:3000
```

## Scripts

| Command             | What it does                               |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Start the dev server                       |
| `pnpm build`        | Build the static site into `out/`          |
| `pnpm lint`         | Lint with ESLint                           |
| `pnpm typecheck`    | Type-check with TypeScript                 |
| `pnpm format`       | Format all files with Prettier             |
| `pnpm format:check` | Check formatting without changing anything |

## Project structure

```
app/         Routes (home, skills, resume, contact, projects/[slug]), layout, sitemap, robots, og.png
components/  React components; shadcn/ui primitives live in components/ui
data/        Site content — edit these files to update text, projects and skills
hooks/       Shared React hooks
lib/         Config, form schemas, Web3Forms client, terminal commands, OG image renderer
types/       Shared TypeScript types
```

## Deployment

`pnpm build` produces a fully static site in `out/` that any static host can serve. Remember to set the `NEXT_PUBLIC_WEB3FORMS_*` environment variables on the host too.

The forms send an hCaptcha token. After deploying, turn on hCaptcha in the Web3Forms dashboard (Settings → Block Spam) so submissions without a solved captcha are rejected.
