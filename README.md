# Alder & Form kitchen studio

A working React/Vite configurator for a fictional remodeling studio. All 27 previews are AI-generated photorealistic material variants of the same reference kitchen. Contact requests download locally as JSON; no CRM submission is claimed.

## Run

```sh
npm install
npm run dev
npm run build
npm run preview
npm test
```

Open the local URL printed by Vite. Tests use installed Microsoft Edge. Change `channel` in `playwright.config.js` if you use another browser. Deploy the generated `dist` directory to any static host.

## Project structure

```text
src/
  config.js          Owner-editable options, pricing, sizes, and image paths
  pricing.js         Size validation, estimate calculation, formatting
  preload.js         Decode and retain every image before enabling controls
  main.jsx           Visualizer, material controls, size controls, estimate
  Contact.jsx        Accessible contact dialog and structured JSON export
  styles.css         Responsive light/dark styling
public/images/kitchen/
  kitchen-*.webp     Exactly 27 images, each 1600 × 1000
  manifest.json      Complete path list
scripts/placeholders.mjs  Reproducible temporary preview generator
tests/configurator.spec.js Browser acceptance tests
docs/final-images.md     Final photography prompt and replacement procedure
```

## Edit prices and options

All pricing settings live in `src/config.js`. The UI generates groups and option cards from `config.groups`.

- `basePrice`: 175 USD per square foot.
- `minSize` / `maxSize`: 30 / 1500 square feet.
- `defaultSize`: 200 square feet.
- `rangePercent`: 0.10, meaning ±10%.
- `presets`: explicit representative sizes of 80, 150, 250, 350, and 450. Presets are shortcuts, not size ranges used in arithmetic. Users can enter exact sizes, including decimals.
- Each option has an editable `name`, stable `id`, `multiplier`, and preview `color` / `texture`.
- `imageTemplate` controls the default path. `imageOverrides` allows individual paths keyed by `cabinet-countertop-floor`, such as `white-quartz-oak`.

Keep three groups with three options each to preserve the required 27 combinations. If changing IDs, provide the matching image filenames. Changes to names and multipliers require no component edits. Rebuild after updating configuration or assets.

## Pricing logic

```text
subtotal = squareFeet × basePrice × cabinetMultiplier × countertopMultiplier × floorMultiplier
low = round(subtotal × (1 - rangePercent))
high = round(subtotal × (1 + rangePercent))
```

For 200 sq ft and the default finishes, the subtotal is $35,000 and the range is $31,500–$38,500. Every non-default finish has a distinct multiplier above 1. Empty, nonfinite, or out-of-bounds sizes show an inline error, suppress the estimate, and disable the next step.

## Image loading

Paths are derived from the full Cartesian product. Detached `Image` objects decode all 27 files, check exact dimensions, and remain retained in memory. Controls stay disabled until every decode succeeds. A failure presents retry rather than displaying a broken hero image. The page contains one primary image element; selecting a finish changes its `src` to a decoded asset without transitions or unmounting. Its fixed aspect ratio reserves space during loading and switching.

The tests verify no additional image network requests after preload and unchanged image bounds. Browser memory policies and slow networks can affect real-device performance; full-resolution decoding of 27 images uses roughly 173 MB of pixel memory before browser overhead, as a consequence of the required eager preload. Optimize WebP byte sizes and test target devices before production.

## Contact and CRM integration

The form is absent until the visitor changes a finish/size or accepts the starting configuration, then opens the detailed estimate. It includes name, email, phone, optional notes, and a summary of the current project. Native form validation is enabled. No personal information is persisted to localStorage or sent to a server.

The download contains `schemaVersion`, UUID `id`, ISO `createdAt`, `source`, `contact`, `kitchen.squareFeet`, selected IDs/names/multipliers, and the low/high/currency estimate. A clear success message states the request was downloaded and has not been sent.

For a live CRM, replace the download adapter in `Contact.jsx` with an authenticated server-side integration endpoint. Validate the contact fields and selection IDs on the server, recompute pricing from trusted config, rate-limit requests, and keep CRM credentials server-side. Show submission success only after confirmed delivery. Add appropriate privacy/consent language for the real business.

## Verification

`npm test` covers all 27 image paths and dimensions, eager loading, no post-load image requests, one image with unchanged bounds, finish and size pricing, invalid sizes, preload failure/retry, deferred contact capture, downloaded lead contents, keyboard radio navigation, and mobile overflow. Desktop/mobile screenshots are written to `test-results`.

`npm run assets` regenerates temporary illustrations and will overwrite matching files. Do not run it after replacing the placeholders with final images.
