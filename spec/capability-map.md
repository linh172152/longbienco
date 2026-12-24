# Capability Map: Long Biên Corporation Website (`longbienco2`) — V1

> Approved at Phase 0 (2026-12-23). Strict functional & content parity with `longbienco`; redesigned enterprise UI/UX (**Architectural Stone White `#F7F6F3` · Graphite Charcoal `#0E1116` · Brand Vermilion `#C41E24`**) and clean unidirectional layered architecture (`UI → API → Service → Data + Shared`).

| Module ID | Responsibility | Depends on |
|---|---|---|
| `core-platform` | Unidirectional layered foundation (`UI → API → Service → Data + Shared`), Zod env validation at startup, centralized Design Tokens (`globals.css`), i18n (`vi`/`en`, zero hardcoded UI strings), enterprise shell (Mega-Header, Footer, Floating Support, Breadcrumb, SEO/Sitemap/Robots). | — |
| `corporate-showcase` | Editorial Enterprise Homepage + About (5 subpages: Company Profile, Zoomable Org Chart, Board of Directors, Key Personnel [10], Featured Projects [4]) + Member Units (6 `LONGBIEN GROUP` companies, 3 Construction Enterprises, 19 Joint Ventures) + Strategic Partners (Holcim, Portcoast) & 7 Relevant Agencies. | `core-platform` |
| `fields-portfolio` | 6 Business Fields (`/linh-vuc-hoat-dong` & `[slug]`), 4-step workflow, PCCC & Security Surveillance 7-item equipment catalog with Lightbox, and dynamic Architecture / Interior-Exterior gallery carousel + lightbox backed by `GET /api/gallery`. | `core-platform` |
| `live-news` | News hub (`/tin-tuc`), internal article reader (`/tin-tuc/[slug]`), and live bilingual RSS aggregator (`GET /api/news`: VnExpress, Tuổi Trẻ, Thanh Niên, Dân Trí / ArchDaily, VnExpress Intl) with 6h TTL cache, HTML entity decoding, and refresh button. | `core-platform` |
| `contact-inquiry` | Contact page (`/lien-he`) & homepage contact section, Google Maps embed, `POST /api/contact` with Zod validation, honeypot anti-bot, IP rate limiting (5 req / 10 min), and enterprise HTML/text email delivery via SMTP (Nodemailer) or Resend. | `core-platform` |
| `admin-operations` | `/admin` operations console: HMAC-SHA256 `httpOnly` cookie session login (`POST/GET/DELETE /api/admin/login`), gallery image upload/delete (`POST /api/gallery`, `DELETE /api/gallery/[id]`, magic-bytes JPG/PNG/WebP ≤ 5MB, dual Supabase Cloud / Local FS storage), and seasonal Christmas/Tết effect switch + UTC+7 auto-schedule (`GET/PUT /api/seasonal`, default OFF). | `core-platform`, `fields-portfolio` |

## Build Order

```text
core-platform
  ├── corporate-showcase
  ├── fields-portfolio
  ├── live-news
  └── contact-inquiry
        └── admin-operations (depends on core-platform, fields-portfolio)
```

Linearized dependency-safe sequence:
`core-platform` → `corporate-showcase` → `fields-portfolio` → `live-news` → `contact-inquiry` → `admin-operations`
