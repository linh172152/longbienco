import { buildUnsplashUrl, STATIC_MEDIA } from '@/shared/constants/branding'
import { FIELD_SLUGS } from '@/shared/constants/routes'
import type { Field, GalleryItem, Locale, MediaShowcaseItem, WorkStep } from '@/shared/types'

const FIELD_IMAGES: Record<string, string> = {
  [FIELD_SLUGS.architecture]: STATIC_MEDIA.architecture1,
  [FIELD_SLUGS.construction]: STATIC_MEDIA.fieldConstruction,
  [FIELD_SLUGS.interiorExterior]: buildUnsplashUrl('1600585154340-be6161a56a0c', 1400),
  [FIELD_SLUGS.fireProtectionMep]: STATIC_MEDIA.fieldFireSafety,
  [FIELD_SLUGS.tradingServices]: STATIC_MEDIA.heroCommercial,
  [FIELD_SLUGS.consulting]: buildUnsplashUrl('1503387762-592deb58ef4e', 1400),
}

export const FIELDS_CONTENT: Readonly<Record<Locale, readonly Field[]>> = {
  vi: [
    {
      slug: FIELD_SLUGS.architecture,
      name: 'Kiến trúc',
      image: FIELD_IMAGES[FIELD_SLUGS.architecture],
      desc: 'Thiết kế kiến trúc công trình dân dụng, công nghiệp và quy hoạch xây dựng.',
      intro: [
        'Long Biên thiết kế kiến trúc cho công trình dân dụng và công nghiệp, đồng thời thực hiện thiết kế quy hoạch xây dựng.',
        'Mỗi dự án bắt đầu từ nhu cầu của chủ đầu tư, được phát triển qua phương án, phối cảnh và hồ sơ thiết kế đầy đủ.',
      ],
      points: ['Thiết kế kiến trúc công trình dân dụng và công nghiệp', 'Thiết kế quy hoạch xây dựng'],
    },
    {
      slug: FIELD_SLUGS.construction,
      name: 'Kỹ thuật xây dựng',
      image: FIELD_IMAGES[FIELD_SLUGS.construction],
      desc: 'Thi công công trình dân dụng, công nghiệp, giao thông, hạ tầng kỹ thuật và hoàn thiện.',
      intro: [
        'Công ty thi công đa dạng loại hình công trình, từ dân dụng, công nghiệp đến giao thông và hạ tầng kỹ thuật.',
        'Mọi công trình được thực hiện theo các tiêu chí Tiến độ, Chất lượng, Giá thành và An toàn.',
      ],
      points: [
        'Thi công công trình dân dụng và công nghiệp',
        'Thi công công trình giao thông bao gồm: cầu, đường bộ, đường sắt đô thị',
        'Thi công xây dựng công trình dịch vụ công ích',
        'Thi công xây dựng công trình hạ tầng kỹ thuật',
        'Thi công phá dỡ và chuẩn bị mặt bằng',
        'Thi công hoàn thiện công trình',
      ],
    },
    {
      slug: FIELD_SLUGS.interiorExterior,
      name: 'Trang trí nội – ngoại thất',
      image: FIELD_IMAGES[FIELD_SLUGS.interiorExterior],
      desc: 'Thiết kế nội ngoại thất, lắp đặt thiết bị trang trí, hệ thống mặt dựng và trần trang trí.',
      intro: [
        'Long Biên thiết kế nội ngoại thất cho công trình dân dụng và công cộng, đồng thời thi công lắp đặt thiết bị trang trí nội thất, hệ thống mặt dựng và trần trang trí.',
      ],
      points: [
        'Thiết kế nội ngoại thất công trình dân dụng, công cộng',
        'Thi công lắp đặt thiết bị trang trí nội thất',
        'Thi công lắp đặt hệ thống mặt dựng, trần trang trí',
      ],
    },
    {
      slug: FIELD_SLUGS.fireProtectionMep,
      name: 'Phòng cháy chữa cháy – Cơ điện',
      image: FIELD_IMAGES[FIELD_SLUGS.fireProtectionMep],
      desc: 'Thiết kế, thi công hệ thống PCCC & cơ điện (điện, cấp thoát nước, HVAC, viễn thông), cung cấp thiết bị PCCC và tư vấn pháp lý.',
      intro: [
        'Long Biên cung cấp giải pháp đồng bộ cho cả hai mảng Cơ điện (M&E) và Phòng cháy chữa cháy (PCCC) cho nhà ở, tòa nhà thương mại, khách sạn và nhà xưởng công nghiệp.',
        'Giám đốc kỹ thuật có chuyên môn sâu về cơ khí và PCCC trực tiếp phụ trách từ khâu thiết kế, thẩm duyệt, cung cấp thiết bị chuyên ngành đến thi công và nghiệm thu.',
      ],
      points: [
        'Cơ điện: Thi công lắp đặt hệ thống điện',
        'Cơ điện: Thi công lắp đặt hệ thống cấp thoát nước',
        'Cơ điện: Thi công lắp đặt hệ thống lò sưởi & điều hòa không khí',
        'Cơ điện: Thi công lắp đặt hệ thống điện – điện tử viễn thông – tin học',
        'PCCC: Thiết kế hệ thống PCCC cho nhà và công trình',
        'PCCC: Thi công lắp đặt hệ thống PCCC cho nhà và công trình',
        'PCCC: Cung cấp vật tư thiết bị chuyên ngành PCCC',
        'PCCC: Dịch vụ tư vấn pháp lý trong lĩnh vực PCCC',
      ],
    },
    {
      slug: FIELD_SLUGS.tradingServices,
      name: 'Kinh doanh – Dịch vụ',
      image: FIELD_IMAGES[FIELD_SLUGS.tradingServices],
      desc: 'Kinh doanh vật liệu xây dựng, bất động sản và thiết bị PCCC, điện – điện tử viễn thông – tin học.',
      intro: [
        'Bên cạnh tư vấn và thi công, Long Biên kinh doanh vật liệu, thiết bị và bất động sản, hỗ trợ chủ đầu tư chủ động nguồn cung.',
      ],
      points: [
        'Kinh doanh vật liệu xây dựng',
        'Kinh doanh bất động sản',
        'Kinh doanh vật liệu – thiết bị ngành PCCC',
        'Kinh doanh thiết bị ngành điện – điện tử viễn thông – tin học',
      ],
    },
    {
      slug: FIELD_SLUGS.consulting,
      name: 'Tư vấn xây dựng',
      image: FIELD_IMAGES[FIELD_SLUGS.consulting],
      desc: 'Tư vấn lập dự án, thiết kế, thẩm tra, quản lý dự án, đấu thầu, giám sát và khảo sát.',
      intro: [
        'Công ty cung cấp chuỗi dịch vụ tư vấn đầu tư xây dựng, từ lập dự án, thiết kế, thẩm tra, đấu thầu đến quản lý dự án, giám sát thi công và kiểm định chất lượng.',
      ],
      points: [
        'Tư vấn lập dự án đầu tư xây dựng',
        'Tư vấn thiết kế xây dựng công trình',
        'Tư vấn thẩm tra thiết kế',
        'Tư vấn quản lý dự án',
        'Tư vấn đấu thầu',
        'Tư vấn đầu tư',
        'Tư vấn giám sát thi công xây dựng',
        'Các hoạt động tư vấn quản lý khác',
        'Kiểm định chất lượng công trình xây dựng',
        'Khảo sát xây dựng',
        'Hoạt động đo đạc bản đồ',
      ],
    },
  ],
  en: [
    {
      slug: FIELD_SLUGS.architecture,
      name: 'Architecture',
      image: FIELD_IMAGES[FIELD_SLUGS.architecture],
      desc: 'Architectural design for civil and industrial buildings, and urban construction planning.',
      intro: [
        'Long Bien provides architectural design services for civil and industrial buildings alongside comprehensive construction master planning.',
        'Every project begins with investor requirements and progresses through concept design, 3D perspectives, and complete technical documentation.',
      ],
      points: [
        'Architectural design for civil and industrial buildings',
        'Urban and construction master planning',
      ],
    },
    {
      slug: FIELD_SLUGS.construction,
      name: 'Construction Engineering',
      image: FIELD_IMAGES[FIELD_SLUGS.construction],
      desc: 'Civil, industrial, transport, technical infrastructure construction, and finishing works.',
      intro: [
        'We execute a wide spectrum of construction works spanning civil, industrial, transport, and technical infrastructure projects.',
        'Every site is managed under our four core standards: Schedule, Quality, Cost Efficiency, and Safety.',
      ],
      points: [
        'Civil and industrial building construction',
        'Transport works: bridges, roadways, and urban rail',
        'Public utility construction',
        'Technical infrastructure construction',
        'Demolition and site preparation',
        'Architectural finishing works',
      ],
    },
    {
      slug: FIELD_SLUGS.interiorExterior,
      name: 'Interior & Exterior Fit-Out',
      image: FIELD_IMAGES[FIELD_SLUGS.interiorExterior],
      desc: 'Interior & exterior design, decorative fixture installation, facades, and architectural ceilings.',
      intro: [
        'Long Bien designs interiors and exteriors for residential, commercial, and public spaces, executing custom fit-out, curtain wall facades, and architectural ceilings.',
      ],
      points: [
        'Interior & exterior design for civil and public buildings',
        'Installation of interior decorative equipment and fixtures',
        'Installation of curtain-wall facades and decorative ceilings',
      ],
    },
    {
      slug: FIELD_SLUGS.fireProtectionMep,
      name: 'Fire Protection & MEP Engineering',
      image: FIELD_IMAGES[FIELD_SLUGS.fireProtectionMep],
      desc: 'Integrated fire protection & MEP design, installation (electrical, plumbing, HVAC, telecom), certified equipment supply, and compliance consulting.',
      intro: [
        'Long Bien delivers integrated Mechanical, Electrical, Plumbing (MEP) and Fire Protection systems for residential, commercial, hospitality, and industrial facilities.',
        'Directly overseen by our Technical Director with specialized fire-protection credentials, covering design, regulatory approval, certified equipment supply, installation, and commissioning.',
      ],
      points: [
        'MEP: Electrical power & lighting installation',
        'MEP: Water supply and drainage systems',
        'MEP: Heating, ventilation, and air-conditioning (HVAC) systems',
        'MEP: Electrical, electronics, telecommunications & IT systems',
        'Fire Protection: Fire protection system design for buildings and facilities',
        'Fire Protection: Fire protection installation and commissioning',
        'Fire Protection: Supply of specialized fire protection materials and equipment',
        'Fire Protection: Regulatory and legal consulting for fire safety compliance',
      ],
    },
    {
      slug: FIELD_SLUGS.tradingServices,
      name: 'Trading & Services',
      image: FIELD_IMAGES[FIELD_SLUGS.tradingServices],
      desc: 'Supply of construction materials, real estate trading, and fire-safety / MEP equipment.',
      intro: [
        'Alongside consulting and contracting, Long Bien trades construction materials, specialized engineering equipment, and real estate to give investors a reliable supply chain.',
      ],
      points: [
        'Construction materials trading',
        'Real estate business & services',
        'Fire protection materials and equipment supply',
        'Electrical, electronics, telecommunications & IT equipment trading',
      ],
    },
    {
      slug: FIELD_SLUGS.consulting,
      name: 'Construction Consulting',
      image: FIELD_IMAGES[FIELD_SLUGS.consulting],
      desc: 'Investment planning, design verification, project management, bidding, supervision, and surveying.',
      intro: [
        'We provide full-lifecycle construction consulting from investment feasibility, design, and peer review through bidding, project management, site supervision, and quality inspection.',
      ],
      points: [
        'Construction investment project formulation',
        'Construction design consulting',
        'Design verification & peer review',
        'Project management consulting',
        'Bidding & procurement consulting',
        'Investment advisory',
        'Construction supervision consulting',
        'Other project management consulting services',
        'Construction quality inspection & testing',
        'Engineering & geotechnical surveying',
        'Topographic mapping & geodesy',
      ],
    },
  ],
}

export const WORK_STEPS: Readonly<Record<Locale, readonly WorkStep[]>> = {
  vi: [
    { title: 'Tiếp nhận & khảo sát', text: 'Lắng nghe nhu cầu, khảo sát hiện trạng và xác định phạm vi công việc.' },
    { title: 'Đề xuất phương án', text: 'Đưa ra phương án, dự toán và tiến độ để chủ đầu tư lựa chọn.' },
    { title: 'Triển khai', text: 'Thiết kế, thi công hoặc cung ứng theo đúng hồ sơ đã thống nhất.' },
    { title: 'Nghiệm thu & bảo hành', text: 'Bàn giao, nghiệm thu và bảo hành, bảo trì sau khi hoàn thành.' },
  ],
  en: [
    { title: 'Consultation & Survey', text: 'Understand investor requirements, inspect site conditions, and define scope.' },
    { title: 'Technical Proposal', text: 'Present optimal engineering solutions, cost estimates, and schedules.' },
    { title: 'Execution', text: 'Deliver design, construction, or supply strictly per approved specifications.' },
    { title: 'Handover & Warranty', text: 'Commission, hand over documentation, and provide ongoing maintenance support.' },
  ],
}

export const PCCC_EQUIPMENT: Readonly<Record<Locale, readonly MediaShowcaseItem[]>> = {
  vi: [
    {
      title: 'Bình chữa cháy các loại',
      note: 'Bình chữa cháy xách tay và xe đẩy bột/CO2 đạt chuẩn kiểm định',
      src: '/images/pccc/pccc-1-binh-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Thiết bị báo cháy tự động',
      note: 'Tủ trung tâm báo cháy địa chỉ, đầu báo khói/nhiệt, chuông và nút nhấn khẩn cấp',
      src: '/images/pccc/pccc-2-bao-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Xe chữa cháy chuyên dụng',
      note: 'Xe chữa cháy chuyên dụng công suất lớn phục vụ nhà xưởng, khu công nghiệp và đô thị',
      src: '/images/pccc/pccc-3-xe-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Hộp vòi, cuộn vòi & trụ chữa cháy',
      note: 'Tủ vòi chữa cháy vách tường, cuộn vòi khớp nối đồng và trụ chữa cháy ngoài nhà',
      src: '/images/pccc/pccc-4-voi-tru-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Máy bơm Diesel chữa cháy',
      note: 'Cụm máy bơm Diesel chữa cháy công suất cao gắn khung đế thép và tủ điều khiển',
      src: '/images/pccc/pccc-5-may-bom-diesel.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Máy bơm điện & phụ kiện chữa cháy',
      note: 'Máy bơm điện ly tâm chữa cháy cùng hệ van góc, khớp nối đồng chuyên dụng',
      src: '/images/pccc/pccc-6-may-bom-dien-phu-kien.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Thiết bị an ninh – giám sát',
      note: 'Hệ thống camera quan sát CCTV, đầu ghi hình NVR và phụ kiện điện nhẹ',
      src: '/images/pccc/pccc-7-an-ninh-giam-sat.jpg',
      fallback: STATIC_MEDIA.fieldMep,
    },
  ],
  en: [
    {
      title: 'Fire Extinguishers',
      note: 'Certified portable and wheeled dry-powder / CO2 fire extinguishers',
      src: '/images/pccc/pccc-1-binh-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Automatic Fire Alarm Systems',
      note: 'Addressable fire alarm control panels, smoke/heat detectors, bells, and call points',
      src: '/images/pccc/pccc-2-bao-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Specialized Fire Engines',
      note: 'Heavy-duty fire fighting trucks for industrial parks, plants, and urban safety',
      src: '/images/pccc/pccc-3-xe-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Hose Cabinets, Fire Hoses & Outdoor Hydrants',
      note: 'Wall-mounted hose reel cabinets, brass-coupled fire hoses, and pillar fire hydrants',
      src: '/images/pccc/pccc-4-voi-tru-chua-chay.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Diesel Fire Pumps',
      note: 'High-capacity skid-mounted diesel fire-fighting pump sets with control panels',
      src: '/images/pccc/pccc-5-may-bom-diesel.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Electric Fire Pumps & Brass Fittings',
      note: 'Centrifugal electric fire pumps paired with brass landing valves and couplings',
      src: '/images/pccc/pccc-6-may-bom-dien-phu-kien.jpg',
      fallback: STATIC_MEDIA.fieldFireSafety,
    },
    {
      title: 'Security & CCTV Surveillance Systems',
      note: 'Commercial CCTV dome & bullet cameras, NVR recorders, and low-voltage systems',
      src: '/images/pccc/pccc-7-an-ninh-giam-sat.jpg',
      fallback: STATIC_MEDIA.fieldMep,
    },
  ],
}

export const DEFAULT_GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'default-kt-1',
    category: 'kien-truc',
    titleVi: 'Quán cà phê biệt thự',
    titleEn: 'Villa Coffee House',
    noteVi: 'Phối cảnh kiến trúc công trình thương mại',
    noteEn: 'Commercial architectural perspective rendering',
    imageUrl: STATIC_MEDIA.architecture1,
    createdAt: '2025-01-01T00:00:00.000Z',
    isDefault: true,
  },
  {
    id: 'default-kt-2',
    category: 'kien-truc',
    titleVi: 'Bar Music',
    titleEn: 'Bar Music Lounge',
    noteVi: 'Thiết kế mặt tiền không gian giải trí',
    noteEn: 'Entertainment venue facade design',
    imageUrl: STATIC_MEDIA.architecture2,
    createdAt: '2025-01-01T00:00:00.000Z',
    isDefault: true,
  },
  {
    id: 'default-kt-3',
    category: 'kien-truc',
    titleVi: 'Trường mẫu giáo Quốc Sư',
    titleEn: 'Quoc Su Kindergarten',
    noteVi: 'Công trình giáo dục – phối cảnh và mặt đứng',
    noteEn: 'Educational facility — perspective and elevation',
    imageUrl: STATIC_MEDIA.architecture3,
    createdAt: '2025-01-01T00:00:00.000Z',
    isDefault: true,
  },
]
