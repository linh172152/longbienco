# Design System Master: Long Biên Corporation (`longbienco2`)

> Grounded in `ui-ux-pro-max-skill` (`Construction/Architecture` #51, `Architecture / Interior` #84, `B2B Service` #5 — Minimalism & Swiss Architectural Editorial) and approved G1 `SPEC.md`.

## 1. Visual Identity & Anti-Patterns
- **Aesthetic Direction:** **Architectural Editorial & Engineering Monolith** — sharp 1px structural grids, full-bleed dark/light rhythm, institutional precision, bold geometric typography, real architectural photography.
- **Strict Anti-Patterns (Forbidden):**
  - Box-in-box centered "student project" card stacks with uniform rounded corners and heavy drop shadows.
  - Playful fonts, emoji icons, AI purple/pink gradients, decorative blurs without backdrop function.
  - Hardcoded hex colors inside `.tsx` components (all colors must flow from CSS custom properties / Tailwind `@theme inline` tokens in `src/app/globals.css`).

## 2. Color Tokens (Single Source of Truth — `src/app/globals.css`)
| Semantic Token | Hex | Role | Contrast Verified |
|---|---|---|---|
| `--color-canvas` | `#F7F6F3` | Primary light page background (Architectural Stone White) | Base light |
| `--color-surface` | `#FFFFFF` | Elevated editorial cards, forms, tables | Base surface |
| `--color-recessed` | `#EEECE6` | Alternating light band / subtle fill | Base band |
| `--color-obsidian` | `#0E1116` | Monolith dark bands (Top bar, Hero, Fields Showcase, Footer, Subpage Masthead) | Base dark |
| `--color-graphite` | `#161B22` | Dark card / elevated panel surface | On obsidian |
| `--color-graphite-hover` | `#1E252E` | Dark interactive hover / active panel | On obsidian |
| `--color-vermilion` | `#C41E24` | Brand primary CTA, structural accent lines, active indicators | 5.7:1 on `#FFF`, 5.3:1 on `#F7F6F3` (AA) |
| `--color-vermilion-hover` | `#9F161B` | Primary CTA hover | 7.4:1 on `#FFF` (AAA) |
| `--color-vermilion-soft` | `#FDF2F2` | Subtle error / alert surface | Paired with `#9F161B` |
| `--color-ink` | `#0E1116` | Primary light-mode typography | 17.4:1 on `#F7F6F3` (AAA) |
| `--color-ink-secondary` | `#434B56` | Body prose on light surfaces | 8.2:1 on `#F7F6F3` (AAA) |
| `--color-ink-muted` | `#646E7A` | Captions, metadata labels on light | 4.9:1 on `#F7F6F3` (AA) |
| `--color-on-dark` | `#F7F6F3` | Primary typography on dark bands | 17.4:1 on `#0E1116` (AAA) |
| `--color-on-dark-muted` | `#A6B0BD` | Secondary/caption copy on dark bands | 8.7:1 on `#0E1116` (AAA) |
| `--color-hairline` | `#DCDAD2` | 1px architectural grid lines (light) | Structural |
| `--color-hairline-strong` | `#B6B3A8` | Active borders / interactive controls (light) | Structural |
| `--color-hairline-dark` | `#28303B` | 1px architectural grid lines (dark) | Structural |
| `--color-success` | `#166534` | Confirmation state text/icon | >7:1 on `#F0FDF4` |
| `--color-success-soft` | `#F0FDF4` | Confirmation alert background | — |

## 3. Typography Scale (Full Vietnamese Subset via `next/font/google`)
- **Unified Font Family (`--font-display`, `--font-sans`, `--font-mono`):** `Be Vietnam Pro` (weights `400`, `500`, `600`, `700`, `800`) matching the intuitive Vietnamese corporate legibility of the original site, with `font-variant-numeric: tabular-nums` on technical indices (`01`, `2004`, `100 Tỷ`, `MST 0303541368`).
- **Root Scale (Client Revision V1.1):** `16.5px` base on mobile (`< 1024px`) and `17.5px` on desktop (`>= 1024px`) — cleanly larger than the original `16px` site across all typography, navigation (`15.5–16.5px` + `74px` SVG logo), and cards.

## 4. Grid, Spacing & Elevation
- **Container:** `max-w-[1360px]` with responsive horizontal gutters (`px-5 sm:px-8 lg:px-12`).
- **Radius Policy:** Architectural precision — `0px` (`rounded-none`) for structural cards, tables, hero, buttons, and hairline grids; `2px` (`rounded-[2px]`) maximum for compact inputs/badges.
- **Border & Shadow Policy:** Prefer `1px` crisp hairlines (`border-hairline` / `border-hairline-dark`) over heavy drop shadows; reserve subtle shadow only for floating drawers, Mega-Menu dropdowns, and Lightbox modals.
- **Z-Index Scale:** `0` base · `10` sticky section rail · `20` subtle seasonal canvas (`pointer-events: none`) · `40` Mega-Header · `50` Floating Support drawer · `60` Lightbox / Dialog.

## 5. Motion, Accessibility & Responsive Standards (WCAG 2.2 AA)
- **Motion:** Subtle, architectural (`180ms–260ms cubic-bezier(0.22, 1, 0.36, 1)`), transform & opacity only, zero CLS, full `prefers-reduced-motion` support.
- **Touch & Focus:** Interactive targets ≥ `44×44px` on mobile, visible `2px` Vermilion/Obsidian `focus-visible` outline (`outline-offset: 2px`), Escape closes Mega-Menu / Support Drawer / Lightbox with focus restoration, `skip-to-content` link on every page.
- **Responsive Breakpoints:** Mobile-first `390px` (0px horizontal overflow) → `768px` (`md`) → `1024px` (`lg`) → `1280px` (`xl`) → `1440px+`.
