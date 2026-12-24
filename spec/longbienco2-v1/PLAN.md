# Implementation Plan: Long Biên Corporation (`longbienco2`) — V1

- **Source Spec:** [SPEC.md](./SPEC.md) (Approved G1 — 2026-12-23)
- **Capability Map:** [capability-map.md](../capability-map.md)
- **Design System Master:** [MASTER.md](../../design-system/longbienco2/MASTER.md)

---

## 1. Overview
Xây dựng ứng dụng web doanh nghiệp **Long Biên Corporation (`longbienco2`)** theo kiến trúc 5 tầng phụ thuộc một chiều (`UI → API → Service → Data + Shared`), bảo toàn 100% nội dung thật và phạm vi tính năng của `longbienco`, đồng thời thay thế hoàn toàn giao diện sang phong cách **Architectural Editorial & Engineering Monolith** (`#F7F6F3` · `#0E1116` · `#C41E24`, `Space Grotesk` + `Plus Jakarta Sans` + `IBM Plex Mono`, lưới kỹ thuật 1px).

---

## 2. Architecture & Layering Decisions

### 2.1 Strict Unidirectional Layer Contract
```text
src/app/[locale]/** & src/components/** (UI — Server & Client Components)
   ├── Client Components ──▶ src/client/api-client.ts ──▶ src/app/api/** (Thin Route Handlers)
   └── Server Components ───────────────────────────────▶ src/services/** (Pure Domain Logic)
                                                                │
                                                                ▼
                                                          src/data/** (Repositories & Gateways)
                                                                │
                                                                ▼
                                                         src/shared/** (Env, Constants, Schemas, Types, i18n)
```
- **Zero Reverse Imports:**
  - `src/components/**` và `src/client/**` **không bao giờ** import `src/data/**` hoặc đọc `process.env` trực tiếp.
  - `src/app/api/**` chỉ làm 4 việc: parse request → validate bằng `src/shared/schemas/*` (Zod) → gọi `src/services/*` → trả JSON envelope thống nhất.
  - `src/services/**` thuần logic nghiệp vụ (không phụ thuộc `NextRequest`/`NextResponse`), nhận repository/config qua dependency injection hoặc default repository để unit-test độc lập bằng Vitest.
  - `src/data/**` cô lập toàn bộ I/O (Supabase REST/Storage, Local FS `data/` & `public/uploads/gallery/`, RSS HTTP fetch, Nodemailer SMTP & Resend API).
  - `src/shared/config/env.ts` là **nơi duy nhất** đọc và validate `process.env` bằng Zod.

### 2.2 Uniform API Contracts (Contract-First)
Mọi API endpoint dùng chung format lỗi `{ ok: false, code: ApiErrorCode, message: string, fieldErrors?: Record<string, string[]> }`:

| Endpoint | Method | Auth | Request / Query | Response (`200`/`201`) |
|---|---|---|---|---|
| `/api/contact` | `POST` | Public (+ honeypot + IP rate limit 5/10m) | `contactPayloadSchema` (Zod) | `{ ok: true, provider }` (hoặc `400/429/503`) |
| `/api/news` | `GET` | Public | `?locale=vi\|en&limit=1..12&refresh=0\|1` | `{ ok: true, locale, updatedAt, items, cached }` |
| `/api/gallery` | `GET` | Public | `?category=kien-truc\|noi-ngoai-that` (optional) | `{ ok: true, storageMode, items }` (`no-store`) |
| `/api/gallery` | `POST` | Admin cookie | `multipart/form-data` (`category`, `titleVi`, `titleEn?`, `noteVi?`, `noteEn?`, `file`) | `201 { ok: true, item }` |
| `/api/gallery/[id]` | `DELETE` | Admin cookie | `id` (UUID/non-default) | `{ ok: true, deletedId }` (`400/401/404`) |
| `/api/seasonal` | `GET` | Public | — | `{ ok: true, settings, activeEffect, scheduledNow, schedule }` |
| `/api/seasonal` | `PUT` | Admin cookie | `seasonalUpdateSchema` (`testMode`, `autoSchedule`, mutually exclusive) | `{ ok: true, settings, activeEffect, scheduledNow, schedule }` |
| `/api/admin/login` | `GET` | Public | — | `{ ok: true, authenticated, configured }` |
| `/api/admin/login` | `POST` | Public (+ IP rate limit 10/15m) | `{ password }` (Zod) | `{ ok: true, authenticated: true }` + `Set-Cookie` |
| `/api/admin/login` | `DELETE` | Public | — | `{ ok: true, authenticated: false }` (xóa cookie) |

### 2.3 Security & Hardening Plan
1. **Security Headers (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
2. **Auth Hardening (`admin-auth.service.ts`):** HMAC-SHA256 ký payload `admin.<exp>` (TTL 12h), so sánh bằng `crypto.timingSafeEqual`, cookie `httpOnly: true`, `sameSite: 'lax'`, `secure: isProduction`, kết hợp IP rate-limit chống brute-force (`10 lần / 15 phút`).
3. **Upload & Destructive Path Safety (`gallery.service.ts` + `gallery.repository.ts`):** Kiểm tra magic bytes (`FFD8FF`, `89504E47`, `RIFF..WEBP`) và trần `5MB`; lưu bằng tên UUID hoàn toàn do server sinh; trước khi xóa tệp local phải `path.resolve` và kiểm tra nằm nghiêm ngặt bên trong `public/uploads/gallery/` (chống path traversal).
4. **SSRF & XSS Prevention (`news-rss.repository.ts` + `mail.gateway.ts`):** RSS URL chỉ đọc từ allowlist cố định trong `src/shared/constants/rss-sources.ts`; mọi link/ảnh trích từ XML phải pass `http:`/`https:` URL sanitizer; nội dung email escape HTML đầy đủ và tước newline trên mọi header email.
5. **Secrets & Zero Hardcode:** `.env.example` chỉ chứa placeholder; `.env.local` bị `.gitignore` và chỉ dùng giá trị mẫu local dev; cuối pha VERIFY chạy script kiểm tra tự động quét hex màu, URL/email/SĐT/secret và import ngược tầng.

---

## 3. UI/UX Blueprint (Complete Enterprise Redesign)

Chi tiết token & quy chuẩn nằm tại [MASTER.md](../../design-system/longbienco2/MASTER.md). Cấu trúc giao diện khác hoàn toàn bản cũ:
1. **Header & Navigation (`core-platform`):**
   - Thanh tiện ích mảnh `#0E1116` (ngày hiện tại, hotline, email, bộ chuyển `VI / EN`).
   - Thanh điều hướng chính sticky (`#F7F6F3/95` backdrop-blur + đường viền hairline) với **Mega-Menu trải rộng** cho *Giới thiệu*, *Lĩnh vực hoạt động*, *Đơn vị thành viên*, và nút CTA Đỏ Son (`Liên hệ tư vấn`) góc phải. Mobile dùng drawer toàn màn hình có trap focus & `Escape`.
2. **Trang chủ 7 dải luân phiên Sáng–Tối (`corporate-showcase`):**
   - **Dải 1 — Full-Bleed Architectural Hero (`#0E1116`):** Ảnh công trình tràn khung 100%, lớp phủ graphite định hướng, typography `Space Grotesk` cỡ lớn, chỉ số slide `01 / 03` kèm điều khiển truy cập đầy đủ (`prev/next/pause`), và **Capability Ribbon 4 ô hairline** (`2004` · `100 Tỷ` · `06 Lĩnh vực` · `28+ Đơn vị`) gắn liền chân Hero.
   - **Dải 2 — Hồ sơ Doanh nghiệp & 4 Tiêu chí (`#F7F6F3`):** Bố cục 5/7 bất đối xứng — cột trái giới thiệu + 5 dòng liên kết nhanh kiểu mục lục kiến trúc; cột phải lưới hairline 2×2 cho 4 tiêu chí (`Tiến độ`, `Chất lượng`, `Giá thành`, `An toàn`) đánh số `01–04`.
   - **Dải 3 — 6 Lĩnh vực Hoạt động dạng Interactive Showcase (`#0E1116`):** Trái là danh mục đánh số `01–06` chọn tương tác (hover/click/keyboard); phải là khung trình chiếu ảnh lớn + mô tả kỹ thuật + các hạng mục chính + link đi thẳng trang chi tiết. Trên mobile tự động xếp thẻ sạch gọn, không mất nội dung.
   - **Dải 4 — Hồ sơ 4 Dự án Tiêu biểu dạng Dossier Table (`#F7F6F3`):** Bảng năng lực chuyên nghiệp (Mã, Hạng mục, Công trình & Chủ đầu tư, Địa điểm, Quy mô, Hình thức thầu) thay vì giấu sâu ở trang con.
   - **Dải 5 — Hệ sinh thái LONGBIEN GROUP & Đối tác (`#EEECE6`):** Khối **3 Tab tương tác** (6 Công ty thành viên · 3 Xí nghiệp Công trình · 19 Đơn vị Liên danh – Liên kết) + dải Đối tác chiến lược (Holcim, Portcoast) & 7 Cơ quan hữu quan.
   - **Dải 6 — Tin tức ngành trực tiếp (`#FFFFFF`):** Bố cục báo chí kiến trúc (1 tin nổi bật cột trái + 3 tin phụ cột phải) kèm nút làm mới gọi `GET /api/news` và fallback tin nội bộ.
   - **Dải 7 — Liên hệ & Bản đồ (`#F7F6F3`) + Footer 4 cột (`#0E1116`):** Trái là khối thông tin trụ sở `#0E1116` + nút gọi trực tiếp + Google Maps; phải là form tư vấn `#FFFFFF` viền hairline sắc nét.
3. **Các trang con (Subpages — 100% Route & Content Parity):**
   - Dùng chung **Subpage Masthead tối (`#0E1116`)** (Breadcrumb, mã mục monospace, H1 đậm, vạch Đỏ Son) + thanh điều hướng nhánh cố định bên trái (Desktop) / thanh cuộn ngang (Mobile).
   - **Sơ đồ tổ chức:** Trình xem ảnh zoom/pan + danh sách 13 đơn vị cấu trúc lưới kỹ thuật.
   - **HĐQT & 10 Nhân sự chủ chốt:** Thẻ hồ sơ chuyên gia có nhãn chuyên môn monospace và nút gọi/email trực tiếp (khi có).
   - **Lĩnh vực `[slug]`:** Trình bày chi tiết phạm vi, quy trình 4 bước dạng timeline ngang, **7 nhóm thiết bị PCCC kèm Lightbox** (`phong-chay-chua-chay-co-dien`), và **Thư viện ảnh động Carousel + Lightbox** (`kien-truc`, `noi-ngoai-that`).
   - **Quản trị `/admin`:** Giao diện quản trị Swiss tối giản, đăng nhập an toàn, upload ảnh có preview & chọn danh mục, xóa ảnh có bước xác nhận, bảng điều khiển Hiệu ứng Lễ hội (mặc định OFF; khi bật chỉ hiện lớp phủ tinh tế `pointer-events: none`).

---

## 4. Phased Build & Checkpoint Roadmap (Mapping to Capability Map)

| Phase | Modules Covered | Parallelizable? | Checkpoint Gate |
|---|---|---|---|
| **Phase A: Foundation & Core Contracts** | `core-platform` (scaffold, `package.json`, `next.config.ts`, copy ảnh từ `longbienco/public/images`, `shared/` env/constants/schemas/types/i18n/content, `globals.css` tokens) | Tuần tự (nền tảng) | `typecheck` + `lint` + Vitest smoke pass |
| **Phase B: Data, Services & API Layer (TDD)** | Services + Repositories + API routes cho `contact-inquiry`, `live-news`, `fields-portfolio` (gallery), `admin-operations` (auth + seasonal), `corporate-showcase` (corporate.service) + toàn bộ Unit & API Integration Tests | Có thể chạy song song từng cặp Service/Repo độc lập | `npm run test` (100% pass) + `typecheck` |
| **Phase C: Enterprise Shell & Homepage** | `core-platform` UI (MegaHeader, Footer, FloatingSupport, SeasonalOverlay, middleware, SEO) + `corporate-showcase` Homepage 7 bands | UI components độc lập có thể tách sạch | `typecheck` + `build` green |
| **Phase D: Subpages (`corporate`, `fields`, `news`, `contact`)** | 5 trang Giới thiệu, 5 trang Đơn vị thành viên, Lĩnh vực + `[slug]` + PCCC + Dynamic Gallery, Tin tức + `[slug]`, Liên hệ | Độc lập theo từng nhánh route | `typecheck` + `lint` + `build` (đủ toàn bộ routes) |
| **Phase E: Admin Operations Console** | `/admin` Login + Gallery Manager + Seasonal Controls | Sau API & Gallery UI | Full E2E CRUD ảnh local + toggle seasonal pass |
| **Phase F: Full Verification (G4)** | `typecheck`, `lint`, `test`, `build`, quét hardcode & layer boundary, review chất lượng/bảo mật/a11y, test thực tế `@browser` (Desktop `1440px` + Mobile `390px`) | Tuần tự (Agent chính tự chạy) | Báo cáo output thật cho G4 |

---

## 5. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Dữ liệu thật bị thiếu hoặc lệch so với `longbienco` (10 nhân sự, 4 dự án, 6 công ty, 3 xí nghiệp, 19 liên danh, song ngữ VI/EN) | High | Đối chiếu từng bản ghi từ `longbienco/src/data/*` khi chuyển sang `src/shared/i18n/content/{vi,en}/`; kiểm tra đếm số lượng bản ghi bằng unit test. |
| Lệch tiếng Việt trên font `Space Grotesk` / `Plus Jakarta Sans` | Med | Khai báo `subsets: ['latin', 'vietnamese']` trong `next/font/google`, kiểm chứng trực quan bằng `@browser` với các dấu phức tạp (`Ư, Ơ, Ă, Â, Đ, ệ, ộ, ỹ`). |
| RSS bên ngoài chậm hoặc lỗi mạng lúc build/test | Med | `news-rss.repository.ts` đặt timeout 5s mỗi nguồn + `Promise.allSettled` + fallback về bài viết nội bộ; unit test mock HTTP transport nên test chạy offline 100% ổn định. |
| Vô tình import ngược tầng hoặc hardcode màu/text trong UI | Med | Viết script kiểm tra tự động ở pha VERIFY quét mọi import chéo tầng và mọi mã hex/chuỗi hiển thị ngoài nơi quy định. |
| Xóa nhầm file ngoài thư mục upload khi test Local FS | High | Khóa đường dẫn bằng `path.resolve` + tiền tố `LOCAL_UPLOAD_DIR + path.sep` và từ chối mọi ID không khớp UUID/item mặc định. |

---

## 6. Open Questions
- Không còn câu hỏi mở (toàn bộ phạm vi, dữ liệu, bảng màu và chế độ `.env.local` mẫu đã được chốt ở G1).
