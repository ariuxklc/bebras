# Bebras Mongolia

The national site of Бебрас олон улсын компьютерийн ухааны сорилго (the Bebras
challenge in Mongolia). Built with Next.js (App Router), TypeScript, Tailwind CSS
v4, ESLint and Prettier. Design system and content rules: [DESIGN.md](DESIGN.md).

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

> **Editing `src/app/globals.css`?** In a OneDrive folder the dev server does
> not pick up changes to that file. Stop and restart `npm run dev` to see them.
> See DESIGN.md, section 12.

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)               |
| `npm run build`        | Production build                               |
| `npm run start`        | Serve the production build                     |
| `npm run lint`         | Run ESLint (`lint:fix` to auto-fix)            |
| `npm run typecheck`    | Generate route types and run `tsc`             |
| `npm run format`       | Format everything with Prettier                |
| `npm run format:check` | Check formatting without writing               |
| `npm run check`        | Lint, typecheck and format check (CI-friendly) |

## Project structure

```text
src/
├── app/                    Routes (App Router)
│   ├── layout.tsx          Root layout: fonts, metadata, header, footer
│   ├── page.tsx            Home page  →  /
│   ├── about/page.tsx      Example route  →  /about
│   ├── api/health/route.ts Example Route Handler  →  GET /api/health
│   ├── loading.tsx         Loading UI while a route streams
│   ├── error.tsx           Error boundary for route segments
│   ├── global-error.tsx    Error boundary for the root layout
│   ├── not-found.tsx       404 page
│   ├── robots.ts           /robots.txt
│   ├── sitemap.ts          /sitemap.xml
│   └── globals.css         Tailwind import and design tokens
├── components/
│   ├── layout/             Site header, footer, nav
│   └── ui/                 Reusable primitives (Button, Container)
├── config/site.ts          Site name, description, URL, nav links
└── lib/utils.ts            cn() class-name helper
```

## Where to start

1. **`src/config/site.ts`**: set the site name, description and nav links. Metadata, the header, the sitemap and robots.txt all read from here.
2. **`src/app/globals.css`**: adjust the color tokens (`--background`, `--foreground`, `--muted`, `--border`, …). Use them in classes like `bg-background` or `text-muted-foreground`.
3. **`.env.local`**: set `NEXT_PUBLIC_SITE_URL` to the deployed URL.
4. Add pages by creating folders in `src/app` with a `page.tsx`. Add the route to `siteConfig.nav` to show it in the header.

## Notes on this Next.js version (16.4)

- **Cache Components is on** (`cacheComponents` in `next.config.ts`). Data is fetched at request time by default; mark functions or components with `"use cache"` to cache them. Calling `Date.now()`, `Math.random()` or similar in a server component needs `await connection()` or `"use cache"` first. See `src/app/api/health/route.ts`.
- **Error boundaries receive `retry`** (not `reset`) and `error: unknown`.
- **Typed routes are on**, so `<Link href="/typo">` is a type error.
- **React Compiler is on**, so manual `useMemo` / `useCallback` is rarely needed.
- Up-to-date docs for the installed version live in `node_modules/next/dist/docs/`. `AGENTS.md` points coding agents there.

## Deploying

Any Node.js host works: `npm run build && npm run start`. See the [Next.js deployment docs](https://nextjs.org/docs/app/getting-started/deploying).
