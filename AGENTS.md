# Repository Guidelines

## Project Structure & Module Organization

This repository contains the Alder & Form React/Vite kitchen configurator.

- `src/main.jsx`: application entry, visualizer, finish controls, and estimate UI.
- `src/config.js`: central pricing, size limits, options, and image paths.
- `src/pricing.js`, `src/preload.js`, and `src/Contact.jsx`: calculation, image loading, and contact export modules.
- `src/styles.css`: responsive styling and light/dark themes.
- `public/images/kitchen/`: 27 WebP previews and their manifest.
- `scripts/placeholders.mjs`: editable vector geometry and placeholder generation.
- `tests/`: Playwright browser tests; `docs/final-images.md`: asset production instructions.

## Build, Test, and Development Commands

- `npm install`: install dependencies from the package manifest.
- `npm run dev`: start the local Vite server; use its printed URL.
- `npm run build`: create the production site in `dist/`.
- `npm run preview`: serve the production build locally.
- `npm test`: run Playwright against installed Microsoft Edge; automatically start or reuse Vite.
- `npm run assets`: regenerate all placeholders, overwriting matching images. Never run after installing final photography.

To test an existing server on port 5174 in PowerShell, use `$env:TEST_PORT='5174'; npm test`.

## Coding Style & Naming Conventions

Use JavaScript ES modules and functional React components. Prefer two-space indentation for new multiline code, single-quoted JavaScript strings, semicolons, camelCase functions, and PascalCase component names. Avoid unrelated reformatting of existing compact code. No formatter or linter is configured.

Keep owner-editable values in `src/config.js`. Use `kitchen-{cabinet}-{countertop}-{floor}.webp` filenames and exact 1600 × 1000 dimensions.

## Testing Guidelines

Name browser tests `tests/*.spec.js` with descriptive behavior-based titles. Run `npm test` and `npm run build` for application or asset changes. Preserve coverage for all 27 combinations, preload gating/retry, stable image bounds, pricing, invalid sizes, keyboard navigation, mobile overflow, and exported lead contents. No numeric coverage threshold is configured. Inspect screenshots in `test-results/` for visual changes.

## Commit & Pull Request Guidelines

There are no commits yet, so no historical convention exists. Use concise imperative subjects, such as `Fix island perspective`. Keep commits focused. PRs should explain behavior changes, reference relevant issues, report validation results, and include desktop/mobile screenshots for visual changes. Exclude generated build and test output.

## Configuration & Security

Preserve one visible kitchen image and decode all variants before enabling controls. Contact capture currently downloads JSON locally. Never claim CRM delivery or expose credentials in browser code; future integrations must validate inputs and recompute estimates server-side.
