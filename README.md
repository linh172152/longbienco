# Long Biên Corporation — Enterprise Website (`longbienco2`)

Website doanh nghiệp thế hệ mới của **Công ty Cổ phần Kiến trúc và Xây dựng Long Biên (LONGBIENCO)** xây dựng theo quy trình **Spec-Driven Development** với kiến trúc phân tầng một chiều (`UI → API → Service → Data + Shared`), Next.js 15 App Router, TypeScript (`strict`), Tailwind CSS v4, Zod validation và Vitest.

## Đặc điểm chính
- **Ngôn ngữ thiết kế doanh nghiệp:** Architectural Editorial & Engineering Monolith (`#F7F6F3` Stone White · `#0E1116` Graphite · `#C41E24` Vermilion; `Space Grotesk` + `Plus Jakarta Sans` + `IBM Plex Mono`).
- **Bảo toàn 100% nội dung thật & tính năng bản cũ:**
  - Song ngữ `/vi` & `/en` (chuyển hướng tự động `/` → `/vi`).
  - Trang chủ 7 dải luân phiên Sáng–Tối, Mega-Menu, Hero toàn khung + Capability Ribbon, Interactive Showcase 6 lĩnh vực, Dossier Table 4 dự án, 3 Tab Hệ sinh thái LONGBIEN GROUP (6 công ty, 3 xí nghiệp, 19 liên danh), Đối tác (Holcim, Portcoast) & 7 Cơ quan hữu quan.
  - 5 trang Giới thiệu (kèm Sơ đồ tổ chức zoom/pan), 5 trang Đơn vị thành viên, 6 Lĩnh vực + 7 thiết bị PCCC kèm Lightbox + Thư viện ảnh động Kiến trúc & Nội – ngoại thất.
  - Tin tức trực tiếp RSS song ngữ (`GET /api/news`, cache TTL 6h, giải mã HTML entities).
  - Form Liên hệ (`POST /api/contact` với Zod, honeypot, rate limit 5/10 phút, gửi SMTP/Resend).
  - Khu quản trị `/admin` (cookie HMAC-SHA256, rate limit chống brute-force, upload/xóa ảnh magic-bytes dual storage Supabase/Local, bật/tắt hiệu ứng mùa lễ hội UTC+7 mặc định OFF).

## Cài đặt & Chạy dự án
```bash
npm install
copy .env.example .env.local   # Điều chỉnh biến môi trường nếu dùng SMTP/Resend/Supabase
npm run dev                    # http://localhost:3000 -> /vi
npm run typecheck              # tsc --noEmit
npm run lint                   # next lint
npm run test                   # vitest run
npm run build                  # next build
npm run start                  # next start -p 3006
```

## Tài liệu Spec & Thiết kế
- [Capability Map](spec/capability-map.md)
- [SPEC.md](spec/longbienco2-v1/SPEC.md)
- [PLAN.md](spec/longbienco2-v1/PLAN.md)
- [TASKS.md](spec/longbienco2-v1/TASKS.md)
- [Design System Master](design-system/longbienco2/MASTER.md)
