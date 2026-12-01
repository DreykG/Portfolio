VLADISLAV LIZKO — PERSONAL PORTFOLIO

This is a static, multilingual portfolio with Home, About, Education, Courses,
Projects, Interests, Future Plans, and Contact pages. It supports English,
Russian, and Kazakh.

TECHNOLOGY
- HTML, CSS, and vanilla JavaScript
- Vite for local development and production builds
- pnpm workspace for package management
- No frontend framework, runtime library, database, or backend required

RUN
From the workspace root:
  pnpm install --frozen-lockfile
  pnpm --filter @workspace/personal-portfolio run dev

BUILD AND CHECK
  pnpm --filter @workspace/personal-portfolio run build
  pnpm --filter @workspace/personal-portfolio run typecheck

The home page is artifacts/personal-portfolio/index.html. Other pages are
individual HTML files in the same directory. Translated content and shared
browser behavior are in content.js and script.js; shared styling is in
styles.css. Portfolio images are in public/assets/.

The workspace also contains a separate API server; the portfolio does not
depend on it.
