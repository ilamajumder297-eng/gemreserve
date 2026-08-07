# GemReserve Complete Visual Assets

This package is a from-zero visual recreation library for implementing the supplied GemReserve mockups. It contains branding, page heroes, isolated gemstones and objects, vault/custody artwork, maps, reusable icons, certificates/passports, device and document renders, deterministic backgrounds, charts, diagrams, and blockchain network orbs.

## Verified source count

The supplied archive contains **58 actual PNG mockups, not 59**. The original brief described the archive as approximately 59 mockups. `PAGE_BY_PAGE_MANIFEST.md` enumerates all 58 real filenames verbatim; no placeholder or inferred 59th page was added.

## Package contents at production lock

The indexed visual library contains **346 visual asset files**: **204 PNG** and **142 SVG**. This includes 24 hero compositions, 10 faceted gemstone masters, 13 rough gemstone masters, branding variants, 89 SVG icons with PNG companions, and the supporting map/background/chart/orb libraries. The separately generated `CONTACT_SHEET.jpg` is intentionally not included in this indexed visual count.

## Formats

- **SVG** is used for branding, line icons, maps, charts, diagrams, backgrounds, and blockchain orbs where scalable vector delivery is appropriate.
- **PNG** is used for transparent isolated objects and gemstones, composited hero scenes, and raster companions to the SVG library.
- Hero PNGs are clean artwork only; webpage navigation, headings, forms, buttons, and surrounding cards are not baked into them.
- `ASSET_INDEX.md` is the authoritative file-by-file record of actual format, delivered pixel dimensions or SVG viewBox, and alpha support.

## SVG color and `currentColor`

The delivered SVG masters intentionally use explicit GemReserve brand colors—gold `#D99A22` / `#F3C766`, with selective teal `#39D4C0` and page-family accent colors. They do **not** currently depend on CSS `currentColor`; this keeps the supplied brand appearance stable in plain `<img>` usage. If application-level theming is required, a developer may replace the principal SVG `stroke`/`fill` color with `currentColor` when inlining the SVG. Preserve secondary teal and multicolor gemstone fills unless a monochrome treatment is intended.

## Transparent PNG usage

- Files named `_transparent.png`, isolated gems, jewelry, devices, vault components, passports, and many illustrations carry genuine alpha and can be placed over dark or light layouts.
- Do not perform black-to-transparent conversion or use color-key removal. Dark facets, black metal, contact shadows, and reflections are intentional parts of the artwork.
- Keep alpha-aware export settings in the implementation pipeline. Avoid JPEG conversion for standalone objects.

## Composition and reuse

- Reused visuals point to one master asset. For example, the open multigem vault, GR identity, standard faceted gemstone masters, and common icons appear in several page mappings.
- Use CSS positioning, responsive cropping, and layered composition to adapt a reusable master. Do not create screenshot crops for each placement.
- A unique page hero is referenced where one was delivered. Where a page is assembled from reusable elements, its manifest entry lists the relevant components, background, maps/charts, and icons individually.
- SVG and PNG versions of the same deterministic visual are counterparts, not duplicates with different creative content.

## Document and passport microtext

Document, certificate, whitepaper, policy, report, passport, and device-screen illustrations may use clean placeholder microtext where copy is not meant to be read. This avoids reproducing malformed screenshot lettering. Production headings, legal copy, asset data, serial numbers, and user-interface labels should be rendered as accessible HTML or populated from application data.

## Native-generation and export dimensions

- Deterministic background PNGs were rendered natively from their SVG masters at **3840×2160**.
- Map PNGs were rendered from vector masters at **3840×2160**.
- Chart and diagram PNGs were rendered from vector masters at **2400×1440**.
- Blockchain network-orb PNGs were rendered from vector masters at **2048×2048**.
- Common icon PNG companions are **512×512**; branding PNG companions use **1024 px on the longest edge**.
- AI-created or composited hero, gemstone, jewelry, document, device, and object PNGs remain at their delivered native sizes shown in `ASSET_INDEX.md`. This README does **not** claim unsupported 4K generation for those rasters.

## Recommended implementation

1. Use SVG logos and icons whenever possible.
2. Use PNG isolated-object assets when realistic materials, reflections, or transparency are required.
3. Use the page-by-page manifest to assemble each page from reusable masters.
4. Keep text and controls in the web layer.
5. Consult the asset index before resizing; avoid enlarging a raster beyond its delivered native size unless the design explicitly tolerates it.
