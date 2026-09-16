# Final kitchen photography handoff

## Installed image set

All 27 WebP combinations are installed at 1600 × 1000 pixels. The default reference is `kitchen-white-quartz-oak.webp`. The remaining 26 were generated with the built-in image tool using that same reference, then exported as WebP. Exact prompts and source mappings are recorded in `output/imagegen/variants-generation.json`. Reference composition takes priority over the generic three-quarter camera instruction below. Small texture and lighting differences can remain between generated variants; these are not pixel-identical renders of a locked 3D scene.

Do not run `npm run assets`: it overwrites these images with the original illustrations.

## Reusable prompt

Create a photorealistic professional architectural interior photograph of the exact same fictional kitchen. Lock the kitchen architecture, room dimensions, cabinet layout, island, appliances, windows, furniture, decor, camera position, camera height, lens, perspective, composition, lighting, shadows and time of day across every image. Use a full-frame camera, 24mm lens, approximately 1.5m camera height, straight architectural perspective and a wide three-quarter kitchen view. Use soft natural daylight, neutral white balance, consistent exposure and realistic shadows. Change ONLY the specified cabinet finish, countertop and flooring. Everything else must remain identical. No people, text, logos or watermark.

Cabinet finish: {cabinet_name}. Countertop: {countertop_name}. Flooring: {floor_name}. Output exactly 1600 × 1000 pixels, WebP, no crop or composition change.

Use one approved master scene as the reference for every variant. Prefer editing material masks in the same scene or rendering a locked 3D scene. A text prompt alone cannot guarantee identical geometry. Keep seed, camera, lights, and scene fixed where the production tool supports them. Compare all outputs against the master before export.

## Finish mappings

| Group | ID | Material direction |
| --- | --- | --- |
| Cabinet | white | Classic White, soft white painted cabinetry |
| Cabinet | oak | Natural Oak, light natural oak grain |
| Cabinet | charcoal | Charcoal Modern, matte charcoal cabinetry |
| Countertop | quartz | Quartz White, restrained white quartz |
| Countertop | concrete | Concrete Grey, honed grey concrete |
| Countertop | marble | Calacatta Marble, white stone with characteristic veining |
| Flooring | oak | Light Oak, light oak floorboards |
| Flooring | walnut | Warm Walnut, warm walnut floorboards |
| Flooring | stone | Stone Grey, grey stone tile |

## Replace placeholders

1. Produce and approve all 27 variants using the master scene.
2. Export each as a 1600 × 1000 WebP with its exact filename below.
3. Replace files in `public/images/kitchen/`. Keep aspect ratio and dimensions unchanged; preload rejects incorrect dimensions.
4. If custom paths are necessary, edit `imageTemplate` or `imageOverrides` in `src/config.js`.
5. Run `npm test` and `npm run build`; inspect each combination for unintended scene changes.
6. Deploy `dist` with refreshed asset caches. Prefer versioned image paths configured centrally for long-lived cache deployments.
7. Do not run `npm run assets` after replacement, because it regenerates the temporary assets.

## All 27 filenames

```text
kitchen-white-quartz-oak.webp
kitchen-white-quartz-walnut.webp
kitchen-white-quartz-stone.webp
kitchen-white-concrete-oak.webp
kitchen-white-concrete-walnut.webp
kitchen-white-concrete-stone.webp
kitchen-white-marble-oak.webp
kitchen-white-marble-walnut.webp
kitchen-white-marble-stone.webp
kitchen-oak-quartz-oak.webp
kitchen-oak-quartz-walnut.webp
kitchen-oak-quartz-stone.webp
kitchen-oak-concrete-oak.webp
kitchen-oak-concrete-walnut.webp
kitchen-oak-concrete-stone.webp
kitchen-oak-marble-oak.webp
kitchen-oak-marble-walnut.webp
kitchen-oak-marble-stone.webp
kitchen-charcoal-quartz-oak.webp
kitchen-charcoal-quartz-walnut.webp
kitchen-charcoal-quartz-stone.webp
kitchen-charcoal-concrete-oak.webp
kitchen-charcoal-concrete-walnut.webp
kitchen-charcoal-concrete-stone.webp
kitchen-charcoal-marble-oak.webp
kitchen-charcoal-marble-walnut.webp
kitchen-charcoal-marble-stone.webp
```
