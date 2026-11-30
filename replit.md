# Vladislav Lizko — Personal Portfolio

A multilingual personal portfolio for presenting Vladislav's background, courses, projects, interests, goals, and contact information.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/personal-portfolio/src/App.tsx` — shared header, navigation, language selection, and page routing
- `artifacts/personal-portfolio/src/pages/` — page components, localized content, page styles, and page-specific images
- `artifacts/personal-portfolio/src/lib/portfolio-language.ts` — shared language type
- `artifacts/personal-portfolio/src/index.css` — global layout, colors, typography, and responsive navigation

## Architecture decisions

- Keep each page's component, localized content, CSS, and related images together under `src/pages/<page>/`.
- Support English, Russian, and Kazakh through per-language content maps.
- Keep the shared site frame and navigation in `App.tsx`; page-specific layout and behavior belong in each page module.

## Product

- Home, About, Education, Courses, Projects, Interests, Future Plans, and Contact pages
- Course cards with instructor names, project detail cards, an illustrated interests section, and a connected goals timeline
- Responsive layout with a compact mobile navigation menu

## User preferences

- Keep the portfolio available in English, Russian, and Kazakh.
- Do not repeat “Information Systems · KBTU” in page content or add “Back to Home” links to pages; the program and university remain in the header.
- Keep page-specific styles separate and readable, and keep navigation menus bounded in height.
- Use the portfolio's deep navy background and cyan `#40d2e5` accents.

## Gotchas

- KBTU-DROP is a local-only project; show its status instead of presenting it as a public link.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
