# Project Guidance

## Personal portfolio

- Keep the portfolio framework-free: use HTML, CSS, and vanilla JavaScript.
- `artifacts/personal-portfolio/index.html` is the home page. Keep the other
  menu pages as separate HTML files beside it.
- Add or update English, Russian, and Kazakh copy together in
  `artifacts/personal-portfolio/content.js`.
- Keep shared layout and responsive styling in `styles.css`; keep portfolio
  images in `public/assets/`.
- Preserve the saved language preference, accessible mobile navigation, and
  existing project/contact links. KBTU-DROP is local-only; do not link it as a
  public project.
- The portfolio is static. Do not add backend or database dependencies unless
  the requested feature requires them.

## Useful checks

- `pnpm --filter @workspace/personal-portfolio run typecheck`
- `pnpm --filter @workspace/personal-portfolio run build`
- `pnpm run typecheck` for the full workspace

The API server and mockup canvas are separate workspace artifacts. Avoid
changing them when a request is limited to the portfolio.
