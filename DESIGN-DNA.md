# Design system: Bharat Tour and Travels

**Idea:** the Indian highway. Kilometre stones carry prices and steps, a dashed road line marks the header and active links, a direction board lists destinations, and panels are cut at the angle of the logo's "B".

## Rules
- **No scroll animation.** Nothing fades, slides, pins or moves because the visitor scrolls. Motion is limited to the hero text on load, the header road line drawing once, menus opening, and hover or tap feedback. `prefers-reduced-motion` switches it off.
- **Phones first.** Most visitors are on phones. Check 360 and 390 px before desktop.
- **Photos stay sharp.** No blur, haze or full overlay. Inner pages put text on a solid colour panel beside the photo. The homepage hero uses a separate portrait photo on phones.
- **Buttons fill from the left.** No shine, sweep or glow.
- **Nothing is cut off.** Headings use line-height 1.08 or more and no text sits in a clipping mask.

## Tokens (`src/styles/tokens.css`)
| Role | Value |
| --- | --- |
| Indigo / navy | `#203B78` / `#101D37` |
| Amber (actions, prices) | `#F4A629`; amber text on light uses `#9A4A05` |
| Surfaces | ivory `#FCFAF6`, sand `#F6EFE2`, mist `#E8EEF5`, white |
| Headings and numbers | Anek Latin (Ek Type, India), 700 to 800. Its 1 has a clear flag. |
| Body | Hind (Indian Type Foundry), 400 to 600 |
| Width | page gutter 5vw, content up to 1600 px |

## Main parts (`src/components/`)
- `Header`: desktop menu and the right-side drawer (a native `<dialog>`, so it opens on top at any scroll position).
- `ActionBar`: fixed Call / WhatsApp bar on phones and tablets, round WhatsApp button on desktop.
- `VehicleSelect`: themed dropdown over a native select, which still works without JavaScript.
- `Milestone`, `StonePhoto`, `Steps`, `RouteSign`: the highway motifs. Use stones only for real prices or real sequences.
- `PageHero`: `tone` is indigo, navy, amber or sand.

Business details, rates and services live in `src/data/`. Change them there and every page updates.
