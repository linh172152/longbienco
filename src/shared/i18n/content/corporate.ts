import { STATIC_MEDIA } from '@/shared/constants/branding'
import { ROUTES } from '@/shared/constants/routes'
import type {
  CompanyInfo,
  Criterion,
  Locale,
  Person,
  ProjectItem,
  Slide,
  SupportContact,
} from '@/shared/types'

const BASE_COMPANY = {
  name: 'Long Biên Corporation',
  abbreviation: 'LONGBIENCO',
  phone: '0903 601 957',
  tel: '0903601957',
  secondaryPhone: '0774 946 497',
  secondaryTel: '0774946497',
  email: 'longbienxd@gmail.com',
  website: 'www.longbienco.com',
  taxCode: '0303541368',
  bankAccount: '',
  foundedYear: 2004,
  logo: STATIC_MEDIA.logoSvg,
} as const

export const COMPANY_CONTENT: Readonly<Record<Locale, CompanyInfo>> = {
  vi: {
    ...BASE_COMPANY,
    displayName: 'LONG BIÊN CORPORATION',
    legalName: 'Công ty TNHH Kiến trúc và Xây dựng Long Biên',
    oldName:
      'Công ty Cổ phần Kiến trúc và Xây dựng Long Biên, Công ty cổ phần Xây dựng – Trang trí nội thất và thương mại Long Biên',
    englishName: 'Long Bien Architecture & Construction Co., Ltd.',
    tagline: 'Thiết kế · Xây dựng · Tư vấn',
    address: '19 Lô D Cư Xá Phú Lâm D, Phường Bình Phú, TP. HCM, Việt Nam',
    bankName: 'Ngân hàng Ngoại thương Bình Tây, TP. Hồ Chí Minh',
    charterCapital: '10.000.000.000 đồng (Mười tỷ đồng)',
    registration:
      'Giấy chứng nhận đăng ký kinh doanh số 4103002780, ngày 20 tháng 10 năm 2004, đăng ký thay đổi lần 3 ngày 30 tháng 7 năm 2010 do Sở Kế hoạch và Đầu tư Thành phố Hồ Chí Minh cấp',
    hours: 'Thứ 2 – Thứ 7, 7:30 – 17:00',
    historyParagraph:
      'Đầu năm 2004, công ty chính thức đi vào hoạt động với dự án khởi đầu là thi công công trình Trường Đại học Mở bán công – TP. HCM (số 97 Võ Văn Tần, Quận 3). Trải qua quá trình xây dựng và phát triển, Long Biên từng bước khẳng định uy tín với các chủ đầu tư trong lĩnh vực tư vấn, thiết kế và thi công xây dựng.',
  },
  en: {
    ...BASE_COMPANY,
    displayName: 'LONG BIEN CORPORATION',
    legalName: 'Long Bien Architecture & Construction Co., Ltd.',
    oldName:
      'Long Bien Architecture & Construction Corporation; Long Bien Construction, Interior Decoration & Trading Joint Stock Company',
    englishName: 'Long Bien Architecture & Construction Co., Ltd.',
    tagline: 'Design · Construction · Consulting',
    address: '19 Lot D, Phu Lam D Residential Area, Binh Phu Ward, Ho Chi Minh City, Vietnam',
    bankName: 'Vietcombank – Binh Tay Branch, Ho Chi Minh City',
    charterCapital: 'VND 10,000,000,000 (Ten Billion VND)',
    registration:
      'Business Registration Certificate No. 4103002780 issued on October 20, 2004 (3rd amendment on July 30, 2010) by the Department of Planning and Investment of Ho Chi Minh City',
    hours: 'Monday – Saturday, 7:30 – 17:00',
    historyParagraph:
      'Commencing operations in early 2004 with its inaugural construction project at Ho Chi Minh City Open University (97 Vo Van Tan Street, District 3), Long Bien has steadily earned investor trust in architectural design, civil construction, and technical consulting.',
  },
}

export const HERO_SLIDES: Readonly<Record<Locale, readonly Slide[]>> = {
  vi: [
    {
      src: STATIC_MEDIA.heroCommercial,
      title: 'Công trình thương mại & dân dụng',
      sub: 'Tư vấn thiết kế & thi công trọn gói',
    },
    {
      src: STATIC_MEDIA.fieldConstruction,
      title: 'Kỹ thuật xây dựng & Hạ tầng',
      sub: 'Tiến độ · Chất lượng · Giá thành · An toàn',
    },
    {
      src: STATIC_MEDIA.fieldMep,
      title: 'Cơ điện (M&E) & Phòng cháy chữa cháy',
      sub: 'Giải pháp kỹ thuật đồng bộ chuẩn quy chuẩn',
    },
  ],
  en: [
    {
      src: STATIC_MEDIA.heroCommercial,
      title: 'Commercial & Civil Architecture',
      sub: 'Integrated Design & Build Delivery',
    },
    {
      src: STATIC_MEDIA.fieldConstruction,
      title: 'Civil & Industrial Construction',
      sub: 'Schedule · Quality · Cost Efficiency · Safety',
    },
    {
      src: STATIC_MEDIA.fieldMep,
      title: 'MEP & Fire Protection Systems',
      sub: 'Code-Compliant Engineering Solutions',
    },
  ],
}

export const ABOUT_SUBPAGES: Readonly<Record<Locale, readonly { readonly label: string; readonly path: string }[]>> = {
  vi: [
    { label: 'Giới thiệu công ty Long Biên', path: ROUTES.about },
    { label: 'Sơ đồ tổ chức', path: ROUTES.orgChart },
    { label: 'Hội đồng quản trị', path: ROUTES.board },
    { label: 'Nhân sự chủ chốt', path: ROUTES.keyStaff },
    { label: 'Dự án tiêu biểu', path: ROUTES.projects },
  ],
  en: [
    { label: 'Company Overview', path: ROUTES.about },
    { label: 'Organization Chart', path: ROUTES.orgChart },
    { label: 'Board of Directors', path: ROUTES.board },
    { label: 'Key Leadership', path: ROUTES.keyStaff },
    { label: 'Featured Projects', path: ROUTES.projects },
  ],
}

export const CORE_CRITERIA: Readonly<Record<Locale, readonly Criterion[]>> = {
  vi: [
    { title: 'Tiến độ', text: 'Thi công và triển khai đúng tiến độ đã cam kết với chủ đầu tư.' },
    { title: 'Chất lượng', text: 'Kiểm soát chất lượng từ thiết kế, vật tư đến thi công và nghiệm thu.' },
    { title: 'Giá thành', text: 'Giá thành hợp lý, minh bạch trên cơ sở phương án kỹ thuật tối ưu.' },
    { title: 'An toàn', text: 'Bảo đảm an toàn lao động và an toàn công trình trong mọi hạng mục.' },
  ],
  en: [
    { title: 'Schedule', text: 'Delivering every engineering and construction phase on the committed timeline.' },
    { title: 'Quality', text: 'Strict quality assurance from design and materials through construction and handover.' },
    { title: 'Cost Efficiency', text: 'Transparent, competitive pricing backed by sound technical optimization.' },
    { title: 'Safety', text: 'Maintaining occupational safety and structural integrity across every project site.' },
  ],
}

export const ORG_UNITS: Readonly<Record<Locale, readonly string[]>> = {
  vi: [
    'Hội đồng quản trị',
    'Ban kiểm soát',
    'Tổng Giám đốc – các Phó Tổng Giám đốc',
    'Kế toán trưởng',
    'Các đơn vị hạch toán phụ thuộc',
    'Các đơn vị sự nghiệp',
    'Các phòng, ban chức năng Tổng công ty',
    'Các ban quản lý dự án',
    'Các văn phòng đại diện trong và ngoài nước',
    'Các chi nhánh',
    'Các ban điều hành thi công',
    'Các công ty con',
    'Các công ty liên kết',
  ],
  en: [
    'Board of Directors',
    'Supervisory Board',
    'General Director & Deputy General Directors',
    'Chief Accountant',
    'Dependent Accounting Units',
    'Non-Business Service Units',
    'Corporate Functional Departments',
    'Project Management Boards',
    'Domestic & Overseas Representative Offices',
    'Regional Branches',
    'Construction Site Management Boards',
    'Subsidiary Companies',
    'Affiliated Companies',
  ],
}

export const BOARD_MEMBERS: Readonly<Record<Locale, readonly Person[]>> = {
  vi: [
    {
      title: 'Ông',
      name: 'ĐỖ QUANG ÁNH',
      role: 'Chủ tịch Hội đồng quản trị kiêm Giám đốc',
      lines: [],
      phone: BASE_COMPANY.phone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Ông',
      name: 'NGUYỄN QUỐC KIỆT',
      role: 'Phó Giám đốc',
      lines: [],
      phone: BASE_COMPANY.secondaryPhone,
      email: BASE_COMPANY.email,
    },
  ],
  en: [
    {
      title: 'Mr.',
      name: 'DO QUANG ANH',
      role: 'Chairman of the Board & Director',
      lines: [],
      phone: BASE_COMPANY.phone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Mr.',
      name: 'NGUYEN QUOC KIET',
      role: 'Deputy Director',
      lines: [],
      phone: BASE_COMPANY.secondaryPhone,
      email: BASE_COMPANY.email,
    },
  ],
}

export const KEY_STAFF: Readonly<Record<Locale, readonly Person[]>> = {
  vi: [
    {
      title: 'Ông',
      name: 'ĐỖ QUANG ÁNH',
      role: 'Chủ tịch HĐQT kiêm Giám đốc',
      lines: ['Chuyên ngành Xây dựng dân dụng và Công nghiệp'],
      phone: BASE_COMPANY.phone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Kỹ sư',
      name: 'NGUYỄN QUỐC KIỆT',
      role: 'Phó Giám đốc · Kỹ sư xây dựng',
      lines: ['Chuyên ngành Xây dựng dân dụng và Công nghiệp'],
      phone: BASE_COMPANY.secondaryPhone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Cử nhân',
      name: 'ĐỖ THỊ XUÂN PHƯỢNG',
      role: 'Kế toán trưởng',
      lines: ['Cử nhân kinh tế', 'Chuyên ngành Tài chính kế toán'],
    },
    {
      title: 'Kỹ sư',
      name: 'LÊ VĂN TRẦM',
      role: 'Kỹ sư phòng cháy chữa cháy',
      lines: ['Chuyên ngành Phòng cháy chữa cháy và Cứu nạn cứu hộ'],
    },
    {
      title: 'Kỹ sư',
      name: 'ĐINH VIẾT HÙNG',
      role: 'Kỹ sư điện',
      lines: ['Chuyên ngành Hệ thống điện công trình'],
    },
    {
      title: 'Kỹ sư',
      name: 'TRẦN VÂN PHƯƠNG',
      role: 'Kỹ sư cơ khí',
      lines: ['Chuyên ngành Cơ khí và Cơ điện công trình'],
    },
    {
      title: 'Kỹ sư',
      name: 'HOÀNG VĨNH LINH',
      role: 'Kỹ sư điện tử',
      lines: ['Chuyên ngành Điện tử – Viễn thông và Tự động hóa'],
    },
    {
      title: 'Luật sư',
      name: 'Vũ Thanh Thảo',
      role: 'Luật sư pháp lý',
      lines: ['Chuyên ngành Luật – Luật pháp lý xây dựng'],
    },
    {
      title: 'Kỹ sư',
      name: 'PHAN THÀNH KHANG',
      role: 'Kỹ sư môi trường',
      lines: ['Chuyên ngành Kỹ thuật Môi trường và Cấp thoát nước'],
    },
    {
      title: 'Kỹ sư',
      name: 'NGUYỄN XUÂN DANH',
      role: 'Kỹ sư điện',
      lines: ['Chuyên ngành Kỹ thuật Điện – Cơ điện (M&E)'],
    },
    {
      title: 'Kỹ sư',
      name: 'LÊ VĂN TỐT',
      role: 'Kỹ sư phòng cháy chữa cháy',
      lines: ['Chuyên ngành Thiết kế và Thi công hệ thống PCCC'],
    },
  ],
  en: [
    {
      title: 'Mr.',
      name: 'DO QUANG ANH',
      role: 'Chairman & Director',
      lines: ['Civil & Industrial Construction'],
      phone: BASE_COMPANY.phone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Eng.',
      name: 'NGUYEN QUOC KIET',
      role: 'Deputy Director · Civil Engineer',
      lines: ['Civil & Industrial Construction'],
      phone: BASE_COMPANY.secondaryPhone,
      email: BASE_COMPANY.email,
    },
    {
      title: 'Ms.',
      name: 'DO THI XUAN PHUONG',
      role: 'Chief Accountant',
      lines: ['Bachelor of Economics', 'Finance & Accounting'],
    },
    {
      title: 'Eng.',
      name: 'LE VAN TRAM',
      role: 'Fire Protection Engineer',
      lines: ['Fire Protection & Rescue Engineering'],
    },
    {
      title: 'Eng.',
      name: 'DINH VIET HUNG',
      role: 'Electrical Engineer',
      lines: ['Building Electrical Systems Engineering'],
    },
    {
      title: 'Eng.',
      name: 'TRAN VAN PHUONG',
      role: 'Mechanical Engineer',
      lines: ['Mechanical & MEP Engineering'],
    },
    {
      title: 'Eng.',
      name: 'HOANG VINH LINH',
      role: 'Electronics Engineer',
      lines: ['Electronics, Telecommunications & Automation'],
    },
    {
      title: 'Lawyer',
      name: 'VU THANH THAO',
      role: 'Legal Counsel',
      lines: ['Law – Construction Legal Affairs'],
    },
    {
      title: 'Eng.',
      name: 'PHAN THANH KHANG',
      role: 'Environmental Engineer',
      lines: ['Environmental & Water Supply–Drainage Engineering'],
    },
    {
      title: 'Eng.',
      name: 'NGUYEN XUAN DANH',
      role: 'Electrical Engineer',
      lines: ['Electrical & MEP Systems Engineering'],
    },
    {
      title: 'Eng.',
      name: 'LE VAN TOT',
      role: 'Fire Protection Engineer',
      lines: ['Fire Protection System Design & Installation'],
    },
  ],
}

export const FEATURED_PROJECTS: Readonly<Record<Locale, readonly ProjectItem[]>> = {
  vi: [
    {
      service: 'Tư vấn thiết kế Hệ thống PCCC',
      name: 'Khu nhà ở Quân đội K96 Thành phố Hồ Chí Minh',
      owner: 'Ban quản lý dự án 98 – Bộ Quốc phòng',
      address: 'Phường 13, Quận 6, TP. HCM',
      scale: '04 Block 16 – 18 tầng',
      method: 'Chỉ định thầu',
    },
    {
      service: 'Tư vấn giám sát',
      name: 'Khách sạn 5 sao Green Plaza – Đà Nẵng',
      owner: 'Tập đoàn Thiên Thanh',
      address: 'Quận Hải Châu – TP. Đà Nẵng',
      scale: 'Giá trị hợp đồng tư vấn 3,2 tỷ đồng',
      method: 'Chỉ định thầu',
    },
    {
      service: 'Lập dự án đầu tư',
      name: 'Trường trung cấp kỹ thuật nghiệp vụ Việt Á',
      owner: 'Trường trung cấp kỹ thuật nghiệp vụ Việt Á',
      address: 'Quận Liên Chiểu – TP. Đà Nẵng',
      scale: 'Tổng mức đầu tư 250 tỷ đồng',
      method: 'Chỉ định thầu',
    },
    {
      service: 'Tư vấn giám sát',
      name: 'Trung tâm tin học thống kê khu vực 2 – Giai đoạn 2',
      owner: 'Trung tâm tin học thống kê khu vực 2',
      address: '54A Nơ Trang Long, Bình Thạnh, TP. HCM',
      scale: 'Tổng dự toán 15 tỷ đồng',
      method: 'Chỉ định thầu',
    },
  ],
  en: [
    {
      service: 'Fire Protection System Design Consulting',
      name: 'K96 Military Residential Complex – Ho Chi Minh City',
      owner: 'Project Management Board 98 – Ministry of National Defense',
      address: 'Ward 13, District 6, Ho Chi Minh City',
      scale: '4 Residential Blocks, 16 – 18 Floors',
      method: 'Direct Appointment',
    },
    {
      service: 'Construction Supervision Consulting',
      name: 'Green Plaza 5-Star Hotel – Da Nang',
      owner: 'Thien Thanh Group',
      address: 'Hai Chau District, Da Nang City',
      scale: 'Consulting Contract Value: VND 3.2 Billion',
      method: 'Direct Appointment',
    },
    {
      service: 'Investment Project Formulation',
      name: 'Viet A Technical & Vocational College',
      owner: 'Viet A Technical & Vocational College',
      address: 'Lien Chieu District, Da Nang City',
      scale: 'Total Investment: VND 250 Billion',
      method: 'Direct Appointment',
    },
    {
      service: 'Construction Supervision Consulting',
      name: 'Regional Statistical Informatics Center II – Phase 2',
      owner: 'Regional Statistical Informatics Center II',
      address: '54A No Trang Long Street, Binh Thanh District, Ho Chi Minh City',
      scale: 'Total Budget: VND 15 Billion',
      method: 'Direct Appointment',
    },
  ],
}

export const SUPPORT_CONTACTS: Readonly<Record<Locale, readonly SupportContact[]>> = {
  vi: [
    {
      name: 'Ông Đỗ Quang Ánh',
      role: 'Chủ tịch HĐQT kiêm Giám đốc',
      phone: BASE_COMPANY.phone,
      tel: BASE_COMPANY.tel,
      email: BASE_COMPANY.email,
    },
    {
      name: 'Ông Nguyễn Quốc Kiệt',
      role: 'Phó Giám đốc',
      phone: BASE_COMPANY.secondaryPhone,
      tel: BASE_COMPANY.secondaryTel,
      email: BASE_COMPANY.email,
    },
  ],
  en: [
    {
      name: 'Mr. Do Quang Anh',
      role: 'Chairman & Director',
      phone: BASE_COMPANY.phone,
      tel: BASE_COMPANY.tel,
      email: BASE_COMPANY.email,
    },
    {
      name: 'Mr. Nguyen Quoc Kiet',
      role: 'Deputy Director',
      phone: BASE_COMPANY.secondaryPhone,
      tel: BASE_COMPANY.secondaryTel,
      email: BASE_COMPANY.email,
    },
  ],
}
