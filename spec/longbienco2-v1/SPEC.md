# Spec: Long Biên Corporation Website Redesign (`longbienco2`) — V1

- **Status:** Approved (G1 — 2026-12-23)
- **Capability Map:** [capability-map.md](../capability-map.md)
- **Target Directory:** `d:\agent_Skill\longbienco2`

---

## 1. Objective
Xây dựng mới hoàn toàn website doanh nghiệp cho **Công ty Cổ phần Kiến trúc và Xây dựng Long Biên (LONGBIENCO)** trong thư mục độc lập `d:\agent_Skill\longbienco2\`:
- **Tầm vóc UI/UX doanh nghiệp thực thụ:** Thay thế hoàn toàn bố cục kiểu mẫu Figma/trường học của bản cũ bằng phong cách **Architectural Editorial & Engineering Monolith** — bảng màu **Trắng Đá Kiến Trúc (`#F7F6F3`) · Đen Than Graphite (`#0E1116`) · Đỏ Son Thương Hiệu (`#C41E24`)**, bố cục 12 cột bất đối xứng, đường lưới kỹ thuật mảnh (`1px hairline`), nhịp điệu sáng–tối rõ ràng, Hero toàn màn hình gắn thanh chỉ số năng lực, Mega-Menu, Bento Showcase cho 6 lĩnh vực, bảng hồ sơ dự án (Dossier Table) và tab tương tác cho hệ sinh thái tập đoàn.
- **Bảo toàn tuyệt đối 100% nội dung thật & phạm vi chức năng bản cũ (Strict Feature & Content Parity):** Giữ nguyên toàn bộ thông tin doanh nghiệp, lịch sử, pháp lý, 4 tiêu chí, sơ đồ tổ chức, HĐQT, 10 nhân sự chủ chốt, 4 dự án tiêu biểu, 6 công ty thành viên, 3 xí nghiệp, 19 đơn vị liên danh – liên kết, 6 lĩnh vực, 7 nhóm thiết bị PCCC, 4 bài tin nội bộ, đối tác & cơ quan hữu quan. **Không thêm tính năng ngoài phạm vi bản cũ.**
- **6 Module triển khai theo Capability Map:**
  1. `core-platform`: Song ngữ `/vi` & `/en`, middleware `/` → `/vi`, Mega-Header, Footer, Floating Support, SEO metadata/sitemap/robots, env validation bằng Zod, design tokens tập trung.
  2. `corporate-showcase`: Trang chủ mới + Giới thiệu (5 trang con: Hồ sơ công ty, Sơ đồ tổ chức zoom/pan, HĐQT, Nhân sự chủ chốt, Dự án tiêu biểu) + Đơn vị thành viên (6 công ty `LONGBIEN GROUP`, 3 Xí nghiệp, 19 Liên danh) + Đối tác chiến lược (Holcim, Portcoast) & 7 Cơ quan hữu quan.
  3. `fields-portfolio`: 6 Lĩnh vực hoạt động (`/linh-vuc-hoat-dong` & `[slug]`), quy trình 4 bước, Thư viện 7 nhóm thiết bị PCCC & An ninh giám sát (kèm Lightbox), và Thư viện ảnh động **Kiến trúc** & **Trang trí nội – ngoại thất** (carousel + lightbox) đọc từ `GET /api/gallery`.
  4. `live-news`: Trang Tin tức (`/tin-tuc`), chi tiết bài viết nội bộ (`/tin-tuc/[slug]`), và tổng hợp tin ngành trực tiếp (`GET /api/news`) từ RSS song ngữ (VnExpress, Tuổi Trẻ, Thanh Niên, Dân Trí / ArchDaily, VnExpress Intl) kèm cache TTL 6h, giải mã HTML entity & nút làm mới.
  5. `contact-inquiry`: Trang Liên hệ (`/lien-he`) & khối Liên hệ trang chủ, Google Maps, `POST /api/contact` với Zod validation, honeypot chống bot, rate-limit theo IP (5 lượt / 10 phút), gửi email HTML doanh nghiệp đồng bộ nhận diện Graphite/Vermilion qua **SMTP (Nodemailer)** hoặc **Resend**.
  6. `admin-operations`: Khu quản trị `/admin` (cookie HMAC-SHA256 `httpOnly`, `timingSafeEqual`), tải lên/xóa ảnh thư viện (`POST /api/gallery`, `DELETE /api/gallery/[id]`, kiểm tra magic-bytes JPG/PNG/WebP ≤ 5MB, dual storage Supabase Cloud / Local FS), và bật/tắt hiệu ứng mùa lễ hội Giáng sinh / Tết + lịch tự động UTC+7 (`GET`/`PUT /api/seasonal`, mặc định TẮT).

## 2. Tech Stack
- **Framework:** Next.js `15.5.x` (App Router, React `19.x`) + TypeScript `5.7.x` (`strict: true`)
- **Styling:** Tailwind CSS `4.x` (`@tailwindcss/postcss`) + CSS Variables Design Tokens tập trung
- **Validation & Env:** `zod` `3.x` (validate env lúc khởi động & validate input tại mọi API route)
- **Email Transport:** `nodemailer` `10.x` (SMTP) + `fetch` native (Resend API)
- **Testing & Lint:** `vitest` `3.x` (unit/integration cho Service, Domain, API handlers) + `eslint` (`eslint-config-next`)
- **Storage / Cloud Parity:** Tương thích 100% 2 bảng Supabase hiện tại (`public.gallery_items`, `public.site_settings`, bucket `gallery`) và fallback Local FS (`data/`, `public/uploads/gallery/`).

## 3. Commands
```bash
npm run dev              # Chạy dev server cục bộ (http://localhost:3000 -> /vi)
npm run typecheck        # tsc --noEmit
npm run lint             # next lint
npm run test             # vitest run
npm run test:watch       # vitest
npm run build            # next build
npm run start            # next start -p 3006
```

## 4. Project Structure (Phân tầng một chiều: `UI → API → Service → Data + Shared`)
```text
d:\agent_Skill\longbienco2\
├── spec/
│   ├── capability-map.md
│   └── longbienco2-v1/{SPEC,PLAN,TASKS}.md
├── supabase/
│   └── gallery_schema.sql
├── public/
│   └── images/
├── src/
│   ├── shared/                         # Tầng Shared (không phụ thuộc tầng nào khác)
│   │   ├── config/env.ts               # Zod env schema tập trung
│   │   ├── constants/                  # routes.ts, limits.ts, branding.ts, seasonal-dates.ts, rss-sources.ts
│   │   ├── schemas/                    # contact.schema.ts, gallery.schema.ts, seasonal.schema.ts, auth.schema.ts
│   │   ├── types/                      # Domain types dùng chung FE–BE
│   │   └── i18n/                       # locale.ts, dictionaries/{vi,en}.ts, content/{vi,en}/*.ts
│   ├── data/                           # Tầng Data / Repository (Supabase REST/Storage, Local FS, RSS, SMTP/Resend)
│   │   ├── gallery.repository.ts
│   │   ├── seasonal.repository.ts
│   │   ├── news-rss.repository.ts
│   │   ├── mail.gateway.ts
│   │   └── corporate.repository.ts
│   ├── services/                       # Tầng Service / Domain (business logic thuần, unit-test độc lập)
│   │   ├── admin-auth.service.ts
│   │   ├── contact.service.ts
│   │   ├── gallery.service.ts
│   │   ├── news.service.ts
│   │   ├── seasonal.service.ts
│   │   └── corporate.service.ts
│   ├── client/                         # API Client duy nhất cho UI Client Components
│   │   └── api-client.ts
│   ├── components/                     # Tầng UI thuần (render + state UI, không business logic, không gọi DB/secret)
│   ├── app/
│   │   ├── globals.css                 # Nguồn Design Token duy nhất (@theme inline + :root CSS variables)
│   │   ├── layout.tsx, not-found.tsx, page.tsx, robots.ts, sitemap.ts
│   │   ├── [locale]/                   # Toàn bộ trang public song ngữ (/vi, /en)
│   │   ├── admin/                      # Khu quản trị /admin
│   │   └── api/                        # Route Handlers mỏng: parse -> validate Zod -> gọi Service -> JSON chuẩn
│   └── middleware.ts
├── tests/
│   ├── services/
│   └── api/
├── .env.example
└── .gitignore
```
- **Luật phụ thuộc một chiều:** `app/pages & components` → (`client/api-client` hoặc Server Component gọi `services/`) → `services/` → `data/` → `shared/`. **Cấm import ngược** (UI không import `data/` hay đọc `process.env` trực tiếp; `data/` không import `services/` hay `components/`).

## 5. Code Style
- Strict TypeScript (`strict: true`, không dùng `any`), tên file `kebab-case`, component `PascalCase`, hàm/biến `camelCase`.
- Mọi chuỗi hiển thị nằm trong `src/shared/i18n/`; mọi màu sắc/spacing/font nằm trong `src/app/globals.css` (`@theme inline`) và `src/shared/constants/branding.ts` (email HTML); mọi URL/giới hạn nằm trong `src/shared/constants/`.
```ts
// Example: Thin API Route -> Zod boundary schema -> Pure Service
import { NextResponse, type NextRequest } from 'next/server'
import { contactPayloadSchema } from '@/shared/schemas/contact.schema'
import { submitContactInquiry } from '@/services/contact.service'

export async function POST(request: NextRequest) {
  const raw = await request.json().catch(() => null)
  const parsed = contactPayloadSchema.safeParse(raw)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    )
  }

  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const result = await submitContactInquiry(parsed.data, { clientIp })
  return NextResponse.json(result.body, { status: result.status })
}
```

## 6. Testing Strategy
- **Unit Tests (`tests/services/`):** Phủ đầy đủ logic rủi ro cao:
  - `admin-auth.service`: ký/xác thực HMAC-SHA256, hết hạn, tamper token, `timingSafeEqual`.
  - `gallery.service`: magic bytes JPG/PNG/WebP, từ chối SVG/EXE/file > 5MB, fallback EN.
  - `seasonal.service`: quy tắc loại trừ `testMode` vs `autoSchedule`, tính lịch Giáng sinh (`10/12–26/12`) & Tết 2025–2035 theo UTC+7.
  - `news.service`: giải mã HTML entities tiếng Việt, chặn URL không phải `http/https`, cache TTL.
  - `contact.service`: honeypot silent-accept, rate limit 5 lượt/10 phút theo IP, format email an toàn chống header injection/XSS.
- **API Integration Tests (`tests/api/`):** Kiểm tra hợp đồng HTTP (`200/201/400/401/429/500`) cho `/api/contact`, `/api/gallery`, `/api/seasonal`, `/api/admin/login`.
- **Static & Architecture Audit (VERIFY):** `typecheck`, `lint`, `test`, `build`, quét hardcode (secret, màu hex trong `.tsx`, URL/email/SĐT/chuỗi ngoài nơi quy định) và kiểm tra 0 import ngược tầng.
- **Browser E2E Verification (`@browser`):** Kiểm chứng thực tế Desktop (`1440px`) và Mobile (`390px`) toàn bộ nút, mega-menu, tab hệ sinh thái, dự án, chuyển ngôn ngữ `VI/EN`, carousel + lightbox, làm mới tin tức, validate form liên hệ, luồng `/admin`, xác nhận `0px` tràn ngang, `0` ảnh vỡ, `0` lỗi Console/Network.

## 7. Boundaries
- **Always:**
  - Chạy `typecheck`, `lint`, `test`, `build` và verify bằng `@browser` với output thật trước khi báo hoàn tất.
  - Giữ nguyên tuyệt đối nội dung doanh nghiệp & phạm vi tính năng của `longbienco` (không thêm tính năng thừa, không sửa/bịa dữ liệu công ty).
  - Giữ nguyên tuyệt đối thư mục `d:\agent_Skill\longbienco\` (chỉ đọc dữ liệu & copy tài nguyên ảnh sang `longbienco2/`).
  - Dùng mẫu `.env.local` local dev (chế độ Local mặc định với mật khẩu dev để kiểm thử, không tự sao chép secret thật từ `longbienco/.env.local`).
  - Bảo đảm WCAG 2.2 AA (tương phản, bàn phím, `focus-visible`, `alt` ảnh, không tràn ngang 390px).
- **Ask First:**
  - Thay đổi lược đồ bảng Supabase khác `gallery_schema.sql`.
  - Thêm thư viện ngoài Tech Stack mục 2.
  - Chạy `git push`, tạo repo GitHub mới, hay deploy lên Vercel.
- **Never:**
  - Commit `.env.local` hoặc ghi lộ secret/mật khẩu/service-role key vào mã nguồn hay log.
  - Hardcode mã màu hex, URL/email/SĐT, hoặc chuỗi hiển thị rải rác trong UI components.
  - Thêm tính năng mới ngoài phạm vi bản cũ `longbienco`.
  - Tắt/bỏ qua test hoặc kiểm tra đang lỗi.

## 8. Success Criteria
1. **Kiến trúc & Chất lượng mã:** Đủ 5 tầng `shared / data / services / api / ui`, **0 import ngược tầng**, **0 vi phạm hardcode** khi quét ở VERIFY; `typecheck`, `lint`, `test`, `build` đều pass (`exit code 0`).
2. **Bảo toàn 100% tính năng & nội dung thật (không thừa, không thiếu):** Đủ mọi route song ngữ (`/vi`, `/en`, 5 trang Giới thiệu, 6 Lĩnh vực + PCCC + Gallery động, 5 trang Đơn vị thành viên, Tin tức + RSS live, Liên hệ + Email API, `/admin` + Seasonal) với đúng nguyên vẹn thông tin công ty/dự án/nhân sự/đơn vị thành viên bản cũ.
3. **Lột xác UI/UX chuẩn tập đoàn:** Khác biệt hoàn toàn bản cũ — đồng nhất hệ màu `#F7F6F3` / `#0E1116` / `#C41E24`, lưới kỹ thuật 1px, Hero full-bleed kèm thanh năng lực, Bento Showcase 6 lĩnh vực, Dossier Table dự án, tab hệ sinh thái tập đoàn, font hiển thị tiếng Việt sắc nét không lỗi dấu.
4. **Kiểm chứng thực tế `@browser`:** Desktop (`1440px`) và Mobile (`390px`) đạt `0px` horizontal overflow, `100%` ảnh tải đủ, mọi tương tác hoạt động đúng, `0` lỗi Console & `0` lỗi Network ứng dụng.
5. **An toàn & Tương thích:** Tương thích biến môi trường `.env.example` & 2 bảng Supabase hiện hữu; chế độ Local hoạt động độc lập với `.env.local` mẫu; hiệu ứng lễ hội mặc định TẮT.

## 9. Out of Scope (Strictly Excluded from V1)
- Bất kỳ tính năng mới nào không có ở bản `longbienco` cũ (không CMS sửa text/dự án/nhân sự, không tìm kiếm toàn văn, không tạo PDF động, không live chat/analytics bên thứ ba, không thay đổi nội dung công ty/dự án/nhân sự).
- Redis / Upstash phân tán cho Rate Limiter (V1 giữ in-memory sliding window giống bản cũ).

## 10. Open Questions
- Đã giải quyết toàn bộ (xác nhận giữ nguyên 100% nội dung & phạm vi chức năng bản cũ; giữ cấu hình `.env.local` mẫu local dev).

## 11. Client Revision Log (V1.1 — 2026-12-23)
- **Typography:** Dùng `Be Vietnam Pro` đồng bộ như bản cũ; tăng kích thước chữ toàn trang (`16.5px` mobile / `17.5px` desktop) to hơn bản cũ để đọc trực quan hơn.
- **Logo & Header:** Dùng duy nhất logo vector `/images/logo.svg` (xóa bản chụp `logo.png`), phóng to header & menu (`min-h-[96px]`, logo `74px`, chữ menu `16.5px`) theo yêu cầu khách hàng.
- **Hero Slideshow:** Bỏ nút tạm dừng chuyển ảnh; mặc định tự động chuyển slide mỗi `5.5s`.
- **Thư viện Kiến trúc & Nội – ngoại thất:** Đổi từ carousel bấm qua lại sang lưới triển lãm cuộn dọc tự nhiên (2 cột trên desktop, 1 cột trên mobile, bấm ảnh vẫn mở Lightbox phóng lớn).
- **Cân đối tỷ lệ hộp & Chuyển ngôn ngữ dạng Select kèm cờ:** Thu gọn padding toàn cục và chuyển Mega-Menu sang lưới 3 cột gọn (chỉ ~220px chiều cao, không che quá nhiều trang); chuyển bộ đổi ngôn ngữ sang dropdown Select kèm icon cờ Việt Nam / Vương quốc Anh.
