# AGENTS.md — AI Coding Assistant Context (`Velora Lite`)

This repository is **Velora Lite**, an MIT-licensed static **Astro 5 + Tailwind CSS v4 + TypeScript** starter dashboard for B2B warehouse & Shopify inventory visualization.

## Architecture Rules
- **100% PascalCase Internal Modules:** All folders and files under `src/` (except Astro's reserved `src/pages/`) use English **PascalCase**:
  - `src/Config/{SiteConfig,LiteSampleData}.ts`
  - `src/Styles/GlobalStyles.css`
  - `src/Layouts/LiteLayout.astro`
  - `src/Components/{Brand,Seo,Layout}/*`
- Zero React runtime dependencies — keep all pages fast, accessible static Astro templates.
- Verify changes with `npm run check` and `npm run build`.
