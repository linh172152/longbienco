import { NextResponse, type NextRequest } from 'next/server'
import { verifyAdminSessionToken } from '@/services/admin-auth.service'
import { listGallery, uploadGalleryImage } from '@/services/gallery.service'
import { LIMITS } from '@/shared/constants/limits'
import { galleryCategorySchema, galleryUploadFieldsSchema } from '@/shared/schemas/gallery.schema'
import type { GalleryCategory } from '@/shared/types'

export async function GET(request: NextRequest) {
  const rawCategory = request.nextUrl.searchParams.get('category')
  let category: GalleryCategory | undefined

  if (rawCategory) {
    const parsed = galleryCategorySchema.safeParse(rawCategory)
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Danh mục không hợp lệ (chỉ hỗ trợ kien-truc hoặc noi-ngoai-that).',
        },
        { status: 400 },
      )
    }
    category = parsed.data
  }

  try {
    const result = await listGallery(category)
    return NextResponse.json(
      { ok: true, storageMode: result.storageMode, items: result.items },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (error) {
    console.error('[api/gallery] GET failed', error)
    return NextResponse.json(
      { ok: false, code: 'INTERNAL_ERROR', message: 'Không thể tải danh sách hình ảnh.' },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get(LIMITS.adminCookieName)?.value
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json(
      { ok: false, code: 'UNAUTHORIZED', message: 'Vui lòng đăng nhập quản trị.' },
      { status: 401 },
    )
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', message: 'Dữ liệu tải lên không hợp lệ.' },
      { status: 400 },
    )
  }

  const parsedFields = galleryUploadFieldsSchema.safeParse({
    category: String(formData.get('category') ?? ''),
    titleVi: String(formData.get('titleVi') ?? ''),
    titleEn: String(formData.get('titleEn') ?? ''),
    noteVi: String(formData.get('noteVi') ?? ''),
    noteEn: String(formData.get('noteEn') ?? ''),
  })

  if (!parsedFields.success) {
    return NextResponse.json(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Vui lòng chọn danh mục hợp lệ và nhập tên công trình (tối thiểu 2 ký tự).',
      },
      { status: 400 },
    )
  }

  const file = formData.get('file')
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', message: 'Vui lòng chọn tệp ảnh (JPG, PNG hoặc WebP).' },
      { status: 400 },
    )
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    const result = await uploadGalleryImage({ ...parsedFields.data, buffer })
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, code: result.code, message: result.message },
        { status: result.status },
      )
    }
    return NextResponse.json({ ok: true, item: result.item }, { status: 201 })
  } catch (error) {
    console.error('[api/gallery] POST failed', error)
    return NextResponse.json(
      { ok: false, code: 'INTERNAL_ERROR', message: 'Lỗi lưu hình ảnh lên hệ thống.' },
      { status: 500 },
    )
  }
}
