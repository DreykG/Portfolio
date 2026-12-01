# Vladislav Lizko — Personal Portfolio

A multilingual personal portfolio for presenting Vladislav's background, courses, projects, interests, goals, and contact information.

## Run & Operate

- Install dependencies with `pnpm install --frozen-lockfile`.
- Start the existing Replit workflows to run the imported project:
  - `artifacts/personal-portfolio: web` — portfolio at `/`
  - `artifacts/api-server: API Server` — API at `/api`; health check at `/api/healthz`
  - `artifacts/mockup-sandbox: Component Preview Server` — optional design preview at `/__mockup`
- The portfolio is a static HTML/CSS/JavaScript site. `index.html` is the home page; the other page files sit alongside it. The Vite workflow serves and builds these files.
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/personal-portfolio run typecheck` — check the portfolio JavaScript
- `pnpm --filter @workspace/personal-portfolio run build` — build the static portfolio
- `pnpm --filter @workspace/api-server run build` — build the API
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- No secrets or external services are required for the current static portfolio or health-check API. `DATABASE_URL` is required only when using the database package or database commands.

## Stack

- pnpm workspaces, Node.js 24
- Portfolio: HTML, CSS, vanilla JavaScript; Vite is used only to serve and build the static pages
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- API build: esbuild (ESM bundle)

## Where things live

- `artifacts/personal-portfolio/index.html` — portfolio home page
- `artifacts/personal-portfolio/*.html` — pages linked from the main menu
- `artifacts/personal-portfolio/styles.css` — shared appearance and responsive layouts
- `artifacts/personal-portfolio/script.js` and `content.js` — language selection, menu behavior, and translated content
- `artifacts/personal-portfolio/assets/` — portfolio photographs and illustrations

## Architecture decisions

- Keep the portfolio framework-free: author the pages in HTML, appearance in CSS, and interactions in plain JavaScript.
- Support English, Russian, and Kazakh through the shared translation map in `content.js`.
- Keep the shared header and navigation consistent across the individual HTML pages.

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
