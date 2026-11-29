# Design

Scope: this file covers the visual system of **DMV Chimney & Airduct** (`/chimney`) only. The three garage-door brands share an older config-driven template (`src/components/BrandPage.tsx`, colors in `src/data/brands.ts`). That template is not documented here and must not inherit these rules.

## Overview

The page is bright, photo-led and calm, like a well-kept brick house on a clear day. The structure is the familiar home-service flow:

1. Hero
2. Service links
3. Services
4. How a visit works
5. Why it's worth doing
6. Service area
7. Estimate
8. FAQ
9. Closing call

The 2026-11-29 redesign replaced the earlier dark "cut-open rowhouse" concept. The owner found it gloomy and uninviting.

The one signature shape is the **fireplace arch**: the hero photo sits in an arch-topped frame. Nothing else on the page is decorative.

## Colors

All color tokens live on `.dca` in `src/app/chimney/chimney.css`.

| Token | Value | Role |
|---|---|---|
| `--dca-paper` | `#ffffff` | Page ground |
| `--dca-mist` | `#eef4f3` | Clean-air tint: alternate sections, service links, step cards |
| `--dca-line` | `#d8e2e0` | Borders, dividers |
| `--dca-ink` | `#16323b` | Text, headings, estimate band |
| `--dca-ink-2` | `#4c6168` | Secondary text |
| `--dca-brick` | `#b4432c` | Call actions (buttons, call bar, links) and the logo |
| `--dca-glow` | `#f6b23d` | Hearth glow: focus ring, phone number on dark, small bullets |
| `--dca-sage` | `#2f7d6d` | Check marks |

Brick is reserved for actions that lead to a call or the estimate.

## Typography

Both families are loaded with `next/font` in `src/app/chimney/page.tsx`.

- **Display (h1–h4, phone numbers, figures):** Bricolage Grotesque 700, tight tracking (-0.02 to -0.035em), balanced wrap.
- **Body:** Public Sans, 1.0625rem / 1.65, with the measure capped around 34–40em.
- Labels use sentence case. No all-caps eyebrows.

## Layout

- Max width is 1200px. The gutter is `clamp(16px, 4vw, 48px)`.
- Service blocks alternate the side the photo sits on. Each block has an answer-first paragraph, then a "What's included" list and a "Signs" list.
- Radius is 18px on cards and photos and 999px on buttons.

## Motion

The hero copy rises on load and the arch photo fades in. Nothing else moves on its own. With reduced motion, everything is static.

## Content rules

- Print only owner-confirmed claims (see PRODUCT.md). No reviews, counts, prices, years in business or certification badges until the owner supplies them.
- Safety figures must name their source (NFPA via CSIA, USFA).
- The phone number and the domain each live in one place: `src/data/chimney.ts`.
- Photos in `public/images/chimney/` are licensed stock stand-ins. Sources are in `public/images/chimney/SOURCES.md`.
