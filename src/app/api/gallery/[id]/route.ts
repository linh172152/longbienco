import { NextResponse, type NextRequest } from 'next/server'
import { verifyAdminSessionToken } from '@/services/admin-auth.service'
import { removeGalleryImage } from '@/services/gallery.service'
import { LIMITS } from '@/shared/constants/limits'
import { galleryIdSchema } from '@/shared/schemas/gallery.schema'

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const token = request.cookies.get(LIMITS.adminCookieName)?.value
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json(
      { ok: false, code: 'UNAUTHORIZED', message: 'Vui lòng đăng nhập quản trị.' },
      { status: 401 },
    )
  }

  const { id } = await context.params
  const parsedId = galleryIdSchema.safeParse(id)
  if (!parsedId.success) {
    return NextResponse.json(
      { ok: false, code: 'VALIDATION_ERROR', message: 'Mã hình ảnh không hợp lệ.' },
      { status: 400 },
    )
  }

  try {
    const result = await removeGalleryImage(parsedId.data)
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, code: result.code, message: result.message },
        { status: result.status },
      )
    }
    return NextResponse.json({ ok: true, deletedId: result.deletedId })
  } catch (error) {
    console.error('[api/gallery/[id]] DELETE failed', error)
    return NextResponse.json(
      { ok: false, code: 'INTERNAL_ERROR', message: 'Không thể xóa hình ảnh lúc này.' },
      { status: 500 },
    )
  }
}
