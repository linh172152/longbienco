# Task List: Long Biên Corporation (`longbienco2`) — V1

- **Source Spec:** [SPEC.md](./SPEC.md)
- **Source Plan:** [PLAN.md](./PLAN.md)
- **Design System:** [MASTER.md](../../design-system/longbienco2/MASTER.md)
- **Capability Map:** [capability-map.md](../capability-map.md)

> Quy ước: Chỉ tick `[x]` sau khi chạy lệnh verify bằng output thật và vượt qua toàn bộ acceptance criteria của task đó.

---

## Phase A: Foundation & Core Contracts (`core-platform`)

### [x] Task 1: Project Scaffold, Config, Assets & Environment Setup
- **Module:** `core-platform` · **Scope:** M · **Depends on:** None
- **Description:** Khởi tạo khung Next.js 15 + TypeScript + Tailwind CSS v4 + Vitest + ESLint tại `d:\agent_Skill\longbienco2`, cài dependencies, copy toàn bộ ảnh thật từ `longbienco/public/images` & `supabase/gallery_schema.sql`, tạo `.gitignore`, `.env.example`, và `.env.local` mẫu local dev (`ADMIN_PASSWORD` dev, không sao chép secret thật).
- **Files:** `package.json`, `tsconfig.json`, `next.config.ts` (kèm security headers), `postcss.config.mjs`, `vitest.config.ts`, `eslint.config.mjs`, `.gitignore`, `.env.example`, `.env.local`, `supabase/gallery_schema.sql`, `public/images/**`
- **Acceptance criteria:**
  - [ ] `npm install` hoàn tất không lỗi, có đầy đủ scripts `dev`, `build`, `start`, `typecheck`, `lint`, `test`.
  - [ ] Toàn bộ ảnh thật (logo, hero, fields, kien-truc, so-do-to-chuc, 7 ảnh PCCC, 2 đối tác, 7 cơ quan) hiện diện trong `public/images/`.
  - [ ] `next.config.ts` khai báo đầy đủ 4 security headers và `images.remotePatterns`.
  - [ ] `.env.local` bị `.gitignore` bỏ qua (`git status` không hiện `.env.local`).
- **Verify:** `npm run typecheck` && `git status --short`

### [x] Task 2: Shared Config, Constants, Types & Zod Schemas
- **Module:** `core-platform` · **Scope:** M · **Depends on:** Task 1
- **Description:** Xây dựng tầng `src/shared/` cho env validation bằng Zod (nơi duy nhất đọc `process.env`), toàn bộ hằng số nghiệp vụ/URL/branding/RSS/lịch lễ, domain types dùng chung FE–BE, và các Zod schemas biên cho `auth`, `contact`, `gallery`, `seasonal`.
- **Files:** `src/shared/config/env.ts`, `src/shared/constants/{routes,limits,branding,seasonal-dates,rss-sources}.ts`, `src/shared/types/index.ts`, `src/shared/schemas/{auth,contact,gallery,seasonal}.schema.ts`
- **Acceptance criteria:**
  - [ ] Mọi biến môi trường được parse/validate qua `env.ts`, không còn file nào ngoài `env.ts` truy cập `process.env`.
  - [ ] Zod schemas kiểm tra chặt: email, phone, độ dài text, danh mục gallery allowlist, mutually-exclusive `testMode` vs `autoSchedule`, mật khẩu admin.
- **Verify:** `npm run typecheck`

### [x] Task 3: Bilingual i18n Dictionaries & 100% Parity Corporate Content
- **Module:** `core-platform` · **Scope:** M · **Depends on:** Task 2
- **Description:** Tạo hệ thống i18n (`vi` / `en`) và chuyển toàn bộ dữ liệu thật từ `longbienco` (nguyên vẹn 100% thông tin công ty, 4 tiêu chí, 13 đơn vị sơ đồ tổ chức, HĐQT, 10 nhân sự chủ chốt, 4 dự án tiêu biểu, 6 lĩnh vực + quy trình 4 bước + 7 thiết bị PCCC, 6 công ty LONGBIEN GROUP + 3 xí nghiệp + 19 liên danh, 2 đối tác + 7 cơ quan, 4 bài tin nội bộ, hỗ trợ trực tuyến, 3 slide Hero) vào `src/shared/i18n/`.
- **Files:** `src/shared/i18n/locale.ts`, `src/shared/i18n/dictionaries/{vi,en}.ts`, `src/shared/i18n/content/{corporate,fields,member-units,partners,news}.ts`
- **Acceptance criteria:**
  - [ ] Toàn bộ chuỗi UI `vi` và `en` đầy đủ, đồng nhất key qua TypeScript type `UiDictionary`.
  - [ ] Kiểm tra số lượng bản ghi khớp 100% bản cũ: 6 lĩnh vực, 4 tiêu chí, 10 nhân sự chủ chốt, 4 dự án tiêu biểu, 6 công ty thành viên, 3 xí nghiệp, 19 đơn vị liên danh, 7 thiết bị PCCC, 2 đối tác, 7 cơ quan, 4 bài tin nội bộ.
- **Verify:** `npm run typecheck`

### [x] Task 4: Design System Tokens (`globals.css`), Root Fonts & Base UI Primitives
- **Module:** `core-platform` · **Scope:** M · **Depends on:** Task 3
- **Description:** Cài đặt bảng màu **Architectural Stone White (`#F7F6F3`) · Graphite (`#0E1116`) · Brand Vermilion (`#C41E24`)** trong `src/app/globals.css`, nạp `Space Grotesk` + `Plus Jakarta Sans` + `IBM Plex Mono` (full Vietnamese subset) trong `src/app/layout.tsx`, tạo `src/middleware.ts`, `src/client/api-client.ts` và các UI primitives sạch (`Icon`, `SafeImage`, `Breadcrumb`, `SectionIndex`).
- **Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/not-found.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/middleware.ts`, `src/client/api-client.ts`, `src/components/ui/{Icon,SafeImage,Breadcrumb,SectionIndex}.tsx`
- **Acceptance criteria:**
  - [ ] 100% token màu/font/border nằm tập trung trong `globals.css`; không có mã hex trong UI primitives.
  - [ ] `/` tự chuyển sang `/vi`; `robots.ts` và `sitemap.ts` sinh đủ toàn bộ URL song ngữ hợp lệ.
  - [ ] `api-client.ts` chuẩn hóa xử lý lỗi JSON thống nhất cho tất cả Client Components.
- **Verify:** `npm run typecheck` && `npm run lint`

### Checkpoint A: Foundation
- [x] `npm run typecheck` & `npm run lint` pass sạch
- [x] Tất cả ảnh thật và dữ liệu song ngữ đã sẵn sàng trong `shared/`

---

## Phase B: Data, Services & Thin API Layer — TDD (`contact-inquiry`, `live-news`, `fields-portfolio`, `admin-operations`, `corporate-showcase`)

> Tasks 5, 6, 7, 8 độc lập từng capability (có thể thực hiện tuần tự nhanh hoặc song song khi cùng bám hợp đồng `shared/`).

### [x] Task 5: Corporate Repository & Service + Data Parity Tests
- **Module:** `corporate-showcase` · **Scope:** S · **Depends on:** Task 3
- **Description:** Tạo tầng truy xuất dữ liệu doanh nghiệp (`corporate.repository.ts`, `corporate.service.ts`) cung cấp dữ liệu song ngữ có cấu trúc cho Server Components (không để UI đọc thẳng content raw) kèm unit test xác nhận đủ 100% bản ghi thật.
- **Files:** `src/data/corporate.repository.ts`, `src/services/corporate.service.ts`, `tests/services/corporate.service.test.ts`
- **Acceptance criteria:**
  - [ ] Server Components lấy được toàn bộ dữ liệu theo `locale` qua `corporate.service.ts`.
  - [ ] Unit test xác nhận đúng số lượng mọi danh mục dữ liệu thật ở cả `vi` và `en`.
- **Verify:** `npm run test -- tests/services/corporate.service.test.ts`

### [x] Task 6: Admin Auth Service + `/api/admin/login` + Unit/API Tests (TDD)
- **Module:** `admin-operations` · **Scope:** M · **Depends on:** Task 2
- **Description:** Triển khai `admin-auth.service.ts` (ký/verify HMAC-SHA256 TTL 12h, `timingSafeEqual`, rate-limit đăng nhập 10 lượt/15 phút theo IP), thin route `src/app/api/admin/login/route.ts` (`GET`/`POST`/`DELETE`), và bộ test bảo mật.
- **Files:** `src/services/admin-auth.service.ts`, `src/app/api/admin/login/route.ts`, `tests/services/admin-auth.service.test.ts`, `tests/api/admin-login.route.test.ts`
- **Acceptance criteria:**
  - [ ] Cookie trả về có `httpOnly: true`, `sameSite: 'lax'`, `path: '/'`, `maxAge: 43200`.
  - [ ] Test chứng minh: sai mật khẩu → `401`, token hết hạn/bị sửa → reject, vượt 10 lần sai → `429`, đăng xuất xóa cookie.
- **Verify:** `npm run test -- tests/services/admin-auth.service.test.ts tests/api/admin-login.route.test.ts`

### [x] Task 7: Gallery Repository, Service + `/api/gallery` & `/api/gallery/[id]` + Tests (TDD)
- **Module:** `fields-portfolio`, `admin-operations` · **Scope:** M · **Depends on:** Task 6
- **Description:** Triển khai `gallery.repository.ts` (dual storage Supabase Cloud / Local FS có bảo vệ path traversal khi xóa), `gallery.service.ts` (magic-bytes JPG/PNG/WebP ≤ 5MB, default items `kien-truc`, UUID filename), thin routes `/api/gallery` (`GET`/`POST`) và `/api/gallery/[id]` (`DELETE`), kèm tests.
- **Files:** `src/data/gallery.repository.ts`, `src/services/gallery.service.ts`, `src/app/api/gallery/route.ts`, `src/app/api/gallery/[id]/route.ts`, `tests/services/gallery.service.test.ts`, `tests/api/gallery.route.test.ts`
- **Acceptance criteria:**
  - [ ] `POST`/`DELETE` không có admin cookie trả `401`; ảnh SVG/EXE hoặc > 5MB trả `400`.
  - [ ] Không cho xóa default items (`default-kt-*`); xóa ảnh local kiểm tra resolved path nằm nghiêm ngặt trong `public/uploads/gallery/`.
- **Verify:** `npm run test -- tests/services/gallery.service.test.ts tests/api/gallery.route.test.ts`

### [x] Task 8: Seasonal Repository, Service + `/api/seasonal` + Tests (TDD)
- **Module:** `admin-operations` · **Scope:** S · **Depends on:** Task 6
- **Description:** Triển khai `seasonal.repository.ts` (dual storage Supabase `site_settings` / Local `data/seasonal.json`, mặc định `off` & `autoSchedule: false`), `seasonal.service.ts` (lịch Giáng sinh 10/12–26/12 & Tết 2025–2035 theo UTC+7, quy tắc loại trừ `testMode` vs `autoSchedule`), thin route `/api/seasonal` (`GET`/`PUT`), kèm tests.
- **Files:** `src/data/seasonal.repository.ts`, `src/services/seasonal.service.ts`, `src/app/api/seasonal/route.ts`, `tests/services/seasonal.service.test.ts`
- **Acceptance criteria:**
  - [ ] Trạng thái sạch ban đầu luôn trả `activeEffect: 'none'`.
  - [ ] `PUT` không có auth → `401`; bật đồng thời `testMode !== 'off'` và `autoSchedule: true` → `400`.
  - [ ] Unit test kiểm chứng chính xác ngày Giáng sinh, Tết và ngày thường theo UTC+7.
- **Verify:** `npm run test -- tests/services/seasonal.service.test.ts`

### [x] Task 9: Live News RSS Repository, Service + `/api/news` + Tests (TDD)
- **Module:** `live-news` · **Scope:** M · **Depends on:** Task 2
- **Description:** Triển khai `news-rss.repository.ts` (fetch song song `Promise.allSettled`, timeout 5s, chỉ đọc từ allowlist `rss-sources.ts`), `news.service.ts` (giải mã đầy đủ HTML named/numeric entities tiếng Việt, sanitize URL `http/https`, cache TTL 6h, `refresh=1`), thin route `/api/news` (`GET`), kèm tests.
- **Files:** `src/data/news-rss.repository.ts`, `src/services/news.service.ts`, `src/app/api/news/route.ts`, `tests/services/news.service.test.ts`
- **Acceptance criteria:**
  - [ ] Giải mã sạch entities (`c&ocirc;ng nghiệp` → `công nghiệp`, `&#8211;`, `&amp;`); loại bỏ mọi URL `javascript:` / `data:`.
  - [ ] Cache hoạt động và `refresh=1` bỏ qua cache để lấy dữ liệu mới.
- **Verify:** `npm run test -- tests/services/news.service.test.ts`

### [x] Task 10: Mail Gateway, Contact Service + `/api/contact` + Tests (TDD)
- **Module:** `contact-inquiry` · **Scope:** M · **Depends on:** Task 2
- **Description:** Triển khai `mail.gateway.ts` (Resend API ưu tiên hoặc Nodemailer SMTP, mẫu email HTML doanh nghiệp theo bảng màu Graphite `#0E1116` / Vermilion `#C41E24` lấy từ `branding.ts`, nút Reply-To chuẩn RFC 6068), `contact.service.ts` (honeypot silent-accept, IP rate-limit 5 lượt/10 phút, escape HTML & header-newline strip), thin route `/api/contact` (`POST`), kèm tests.
- **Files:** `src/data/mail.gateway.ts`, `src/services/contact.service.ts`, `src/app/api/contact/route.ts`, `tests/services/contact.service.test.ts`, `tests/api/contact.route.test.ts`
- **Acceptance criteria:**
  - [ ] Honeypot có nội dung → trả `200 { ok: true }` nhưng KHÔNG gọi gateway gửi mail.
  - [ ] Vượt quá 5 lượt/10 phút cùng IP → `429`; thiếu trường bắt buộc → `400` kèm `fieldErrors` song ngữ.
  - [ ] Không lộ thông tin cấu hình SMTP nội bộ trong phản hồi lỗi.
- **Verify:** `npm run test -- tests/services/contact.service.test.ts tests/api/contact.route.test.ts`

### Checkpoint B: Backend & Domain Layer Complete
- [x] `npm run test` pass 100% tất cả unit & API tests
- [x] `npm run typecheck` & `npm run lint` pass sạch

---

## Phase C: Enterprise Layout Shell & Homepage (`core-platform`, `corporate-showcase`)

### [x] Task 11: Enterprise Shell (MegaHeader, Footer, FloatingSupport, SubtleSeasonalOverlay)
- **Module:** `core-platform`, `admin-operations` · **Scope:** M · **Depends on:** Task 4, Task 8
- **Description:** Xây dựng khung layout doanh nghiệp tại `src/app/[locale]/layout.tsx`: TopStrip `#0E1116` (ngày hiện tại, hotline, email, `LanguageSwitcher`), `MegaHeader` sticky với Mega-Menu trải rộng cho *Giới thiệu*, *Lĩnh vực*, *Đơn vị thành viên* & mobile drawer có focus management, `Footer` 4 cột `#0E1116`, `FloatingSupportDrawer`, và `SubtleSeasonalOverlay` (mặc định OFF, `pointer-events: none`, tinh tế chuẩn doanh nghiệp khi admin bật).
- **Files:** `src/app/[locale]/layout.tsx`, `src/components/layout/{TopStrip,MegaHeader,LanguageSwitcher,Footer,SubPageMasthead,SectionRail}.tsx`, `src/components/contact/FloatingSupportDrawer.tsx`, `src/components/seasonal/SubtleSeasonalOverlay.tsx`
- **Acceptance criteria:**
  - [ ] Mega-Menu mở/đóng bằng chuột và bàn phím (`Escape` đóng & trả focus); mobile drawer không gây tràn ngang ở `390px`.
  - [ ] Logo hòa nền sạch, có `skip-to-content` link, zero hardcoded text hoặc hex color.
- **Verify:** `npm run typecheck` && `npm run lint`

### [x] Task 12: Homepage Bands 1–4 (Hero + Capability Ribbon, Manifesto & 4 Pillars, Interactive Fields Showcase, Projects Dossier)
- **Module:** `corporate-showcase`, `fields-portfolio` · **Scope:** M · **Depends on:** Task 5, Task 11
- **Description:** Xây dựng 4 dải đầu tiên của trang chủ mang bản sắc Architectural Editorial: `EditorialHero` toàn khung 100% gắn `CapabilityRibbon` (4 ô hairline), `CorporateManifesto` (bố cục 5/7 + 5 mục lục nhanh + lưới 2×2 4 tiêu chí `01–04`), `FieldsInteractiveShowcase` (`#0E1116` — chọn tương tác 6 lĩnh vực `01–06` kèm khung xem lớn bên phải), và `FeaturedProjectsDossier` (bảng hồ sơ 4 dự án tiêu biểu).
- **Files:** `src/components/home/{EditorialHero,CorporateManifesto,FieldsInteractiveShowcase,FeaturedProjectsDossier}.tsx`
- **Acceptance criteria:**
  - [ ] Hero có đủ nút `prev`, `next`, `pause/play`, chỉ số `01 / 03`, hỗ trợ `prefers-reduced-motion`.
  - [ ] `FieldsInteractiveShowcase` đổi nội dung/ảnh mượt theo hover, click và bàn phím; hiển thị đầy đủ 6 lĩnh vực trên cả Desktop lẫn Mobile.
  - [ ] `FeaturedProjectsDossier` hiển thị nguyên vẹn 4 dự án thật với bảng responsive sạch (không tràn ngang `390px`).
- **Verify:** `npm run typecheck` && `npm run lint`

### [x] Task 13: Homepage Bands 5–7 (LONGBIEN GROUP Ecosystem Tabs, Live News Band, Contact & Map Band) + Home Page Assembly
- **Module:** `corporate-showcase`, `live-news`, `contact-inquiry` · **Scope:** M · **Depends on:** Task 9, Task 10, Task 12
- **Description:** Xây dựng 3 dải còn lại và lắp ráp `src/app/[locale]/page.tsx`: `GroupEcosystemTabs` (3 tab tương tác: 6 công ty thành viên / 3 xí nghiệp / 19 liên danh + dải Đối tác Holcim, Portcoast & 7 Cơ quan hữu quan), `LiveNewsBand` (bố cục báo chí 1 nổi bật + 3 phụ + nút cập nhật tin), và `ContactBand` (khối thông tin trụ sở `#0E1116` + Google Maps + `ContactInquiryForm` validate inline/submit qua `api-client.ts`).
- **Files:** `src/components/home/{GroupEcosystemTabs,PartnersAgenciesStrip,LiveNewsBand,ContactBand}.tsx`, `src/components/contact/ContactInquiryForm.tsx`, `src/app/[locale]/page.tsx`
- **Acceptance criteria:**
  - [ ] 3 tab hệ sinh thái chuyển mượt chuẩn ARIA (`role="tablist"`, `role="tab"`, `aria-selected`) và đủ 6 / 3 / 19 đơn vị thật.
  - [ ] `ContactInquiryForm` báo lỗi sát từng ô, xóa lỗi ngay khi người dùng sửa đúng, giữ nguyên giá trị nhập khi lỗi, có honeypot ẩn, không gửi request rỗng.
- **Verify:** `npm run typecheck` && `npm run build`

### Checkpoint C: Enterprise Shell & Homepage Green
- [x] `npm run build` pass sạch, trang `/vi` và `/en` render đủ 7 dải luân phiên Sáng–Tối

---

## Phase D: All Public Subpages — 100% Route & Content Parity (`corporate-showcase`, `fields-portfolio`, `live-news`, `contact-inquiry`)

> Tasks 14, 15, 16, 17 độc lập theo nhánh route (có thể thực hiện song song hoặc tuần tự gọn).

### [x] Task 14: About Section & 5 Subpages (`/gioi-thieu/*`)
- **Module:** `corporate-showcase` · **Scope:** M · **Depends on:** Task 5, Task 11
- **Description:** Xây dựng layout nhánh `gioi-thieu` (SubPageMasthead tối + SectionRail cố định) và 5 trang con: Hồ sơ công ty (thông tin pháp lý, ĐKKD, vốn điều lệ, tài khoản ngân hàng, 4 tiêu chí), Sơ đồ tổ chức (`OrgChartViewer` zoom/pan + danh sách 13 đơn vị), Hội đồng quản trị, Nhân sự chủ chốt (10 thành viên), và Dự án tiêu biểu (bảng hồ sơ đầy đủ).
- **Files:** `src/app/[locale]/gioi-thieu/{layout,page}.tsx`, `src/app/[locale]/gioi-thieu/{so-do-to-chuc,hoi-dong-quan-tri,nhan-su-chu-chot,du-an-tieu-bieu}/page.tsx`, `src/components/corporate/{OrgChartViewer,PersonDossierCard}.tsx`
- **Acceptance criteria:**
  - [ ] Đủ 5 route song ngữ `/vi` và `/en`, giữ nguyên 100% nội dung pháp lý, 13 đơn vị sơ đồ, HĐQT, 10 nhân sự, 4 dự án.
  - [ ] `OrgChartViewer` zoom in/out/reset hoạt động mượt bằng nút bấm và phím `Escape`.
- **Verify:** `npm run typecheck` && `npm run lint`

### [x] Task 15: Member Units Directory & 5 Detail Pages (`/don-vi-thanh-vien/*`)
- **Module:** `corporate-showcase` · **Scope:** S · **Depends on:** Task 5, Task 11
- **Description:** Xây dựng trang tổng quan `/don-vi-thanh-vien` và trang chi tiết `[slug]` (`generateStaticParams` cho 5 slug: `thanh-vien-longbien-group`, `xi-nghiep-cong-trinh-so-1..3`, `cac-don-vi-lien-danh-lien-ket`) với trình bày danh bạ tập đoàn sắc nét.
- **Files:** `src/app/[locale]/don-vi-thanh-vien/{layout,page}.tsx`, `src/app/[locale]/don-vi-thanh-vien/[slug]/page.tsx`, `src/components/corporate/MemberUnitDetailView.tsx`
- **Acceptance criteria:**
  - [ ] Đủ 6 công ty thành viên (kèm địa chỉ, ĐT/Fax, MST, Giám đốc), 3 xí nghiệp (kèm phạm vi hoạt động) và 19 đơn vị liên danh – liên kết ở cả `vi` và `en`.
- **Verify:** `npm run typecheck` && `npm run lint`

### [x] Task 16: Business Fields, PCCC Equipment Catalog & Dynamic Gallery (`/linh-vuc-hoat-dong/*`)
- **Module:** `fields-portfolio` · **Scope:** M · **Depends on:** Task 7, Task 11
- **Description:** Xây dựng trang tổng quan `/linh-vuc-hoat-dong` và trang chi tiết `[slug]` cho cả 6 lĩnh vực, tích hợp `ProcessTimeline` (4 bước), `PcccEquipmentCatalog` (7 thiết bị PCCC & an ninh giám sát kèm `LightboxModal`) trên slug `phong-chay-chua-chay-co-dien`, và `DynamicGalleryCarousel` đọc từ `GET /api/gallery` kèm `LightboxModal` trên `kien-truc` & `noi-ngoai-that`.
- **Files:** `src/app/[locale]/linh-vuc-hoat-dong/{layout,page}.tsx`, `src/app/[locale]/linh-vuc-hoat-dong/[slug]/page.tsx`, `src/components/fields/{ProcessTimeline,PcccEquipmentCatalog,DynamicGalleryCarousel,LightboxModal}.tsx`
- **Acceptance criteria:**
  - [ ] `LightboxModal` hỗ trợ mũi tên trái/phải, `Escape` đóng & trả focus, caption song ngữ.
  - [ ] `DynamicGalleryCarousel` tải ảnh thật từ `GET /api/gallery?category=...`, tự động hiển thị ảnh vừa upload từ `/admin` mà không cần build lại.
- **Verify:** `npm run typecheck` && `npm run lint`

### [x] Task 17: News Hub, Article Reader (`/tin-tuc/*`) & Dedicated Contact Page (`/lien-he`)
- **Module:** `live-news`, `contact-inquiry` · **Scope:** M · **Depends on:** Task 9, Task 10, Task 13
- **Description:** Xây dựng `/tin-tuc` (tin ngành RSS trực tiếp có nút cập nhật + danh sách 4 bài viết nội bộ), `/tin-tuc/[slug]` (đọc bài viết editorial + `CopyLinkButton` + bài liên quan), và `/lien-he` (trang liên hệ đầy đủ + bản đồ Google Maps).
- **Files:** `src/app/[locale]/tin-tuc/{page.tsx,[slug]/page.tsx}`, `src/app/[locale]/lien-he/page.tsx`, `src/components/news/{LiveNewsFeed,CopyLinkButton}.tsx`
- **Acceptance criteria:**
  - [ ] Cả 4 bài viết nội bộ và nguồn tin RSS hoạt động đầy đủ ở `/vi` và `/en`, không lỗi HTML entity.
  - [ ] `CopyLinkButton` sao chép URL và thông báo phản hồi trạng thái rõ ràng (`aria-live="polite"`).
- **Verify:** `npm run typecheck` && `npm run build`

### Checkpoint D: Full Public Website Build
- [x] `npm run typecheck`, `npm run lint`, `npm run build` pass sạch cho 100% routes song ngữ

---

## Phase E: Admin Operations Console (`admin-operations`)

### [x] Task 18: `/admin` Login, Gallery Manager & Seasonal Effects Console
- **Module:** `admin-operations` · **Scope:** M · **Depends on:** Task 6, Task 7, Task 8, Task 11
- **Description:** Xây dựng trang `/admin` (layout sạch độc lập không bị menu public làm nhiễu) gồm: màn hình đăng nhập (có ẩn/hiện mật khẩu, thông báo lỗi rõ ràng), tab/khối **Quản lý Thư viện ảnh** (chọn danh mục `kien-truc` / `noi-ngoai-that`, preview ảnh trước khi tải lên, tiêu đề & chú thích VI/EN, xóa ảnh có xác nhận), và khối **Cấu hình Hiệu ứng Lễ hội** (bật/tắt chế độ Test Giáng sinh / Tết hoặc Tự động theo lịch UTC+7).
- **Files:** `src/app/admin/{layout,page}.tsx`, `src/components/admin/{AdminConsole,AdminLoginForm,GalleryManagerPanel,SeasonalControlPanel}.tsx`
- **Acceptance criteria:**
  - [ ] Đăng nhập sai báo lỗi rõ; đăng nhập đúng mở giao diện quản trị, hiển thị đúng `storageMode` (`local` / `supabase`), upload và xóa ảnh cập nhật tức thì ở cả `/admin` lẫn trang lĩnh vực tương ứng.
  - [ ] Chuyển đổi Seasonal tuân thủ chặt quy tắc loại trừ `testMode` vs `autoSchedule`, đăng xuất hủy phiên ngay.
- **Verify:** `npm run typecheck` && `npm run lint` && `npm run build`

### Checkpoint E: Full Application Feature Complete
- [x] `npm run test`, `npm run typecheck`, `npm run lint`, `npm run build` đều exit code `0`

---

## Phase F: Full Verification, Hardcode/Layer Audit & `@browser` E2E (Gate G4)

### [x] Task 19: Automated Verification, Hardcode Scan, Layer Boundary Audit & `@browser` E2E
- **Module:** All modules · **Scope:** M · **Depends on:** Task 18
- **Description:** Chạy trọn bộ kiểm định chất lượng trước khi bàn giao:
  1. `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.
  2. Quét tự động (PowerShell/regex) toàn bộ `src/` kiểm tra: **0 import ngược tầng**, **0 `process.env` ngoài `src/shared/config/env.ts`**, **0 mã hex trong `src/components/**` và `src/app/**/*.tsx`**, **0 chuỗi/URL/email/SĐT hardcode ngoài `src/shared/`**, **0 secret bị lộ**.
  3. Khởi chạy server production preview (`http://localhost:3006/vi`) và dùng `@browser` kiểm chứng trực tiếp Desktop (`1440px`) & Mobile (`390px`): chụp ảnh các dải trang chủ, bấm toàn bộ menu/mega-menu, đổi tab hệ sinh thái, đổi lĩnh vực showcase, chuyển ngôn ngữ `VI/EN`, vào các trang con (Giới thiệu, Sơ đồ tổ chức, Đơn vị thành viên, PCCC + Lightbox, Kiến trúc Gallery, Tin tức + Refresh RSS, Liên hệ validation, `/admin` login/logout), xác nhận `0px` tràn ngang, `0` ảnh vỡ, `0` lỗi Console/Network.
- **Files:** Không sửa mã nguồn trừ khi phát hiện lỗi thật (nếu phát hiện lỗi → sửa gọn rồi chạy lại đủ chuỗi kiểm chứng).
- **Acceptance criteria:**
  - [x] Tất cả 5 Success Criteria trong `SPEC.md` đạt 100% kèm bằng chứng output thật & ảnh chụp màn hình kiểm tra trực quan.
- **Verify:** `npm run typecheck` && `npm run lint` && `npm run test` && `npm run build` + `@browser` E2E report
