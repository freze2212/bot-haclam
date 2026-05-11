/**
 * Ảnh nội dung trong `public/` (haclam-1.jpg … haclam-10.jpg).
 * Banner đầu trang / footer banner: `/banner-haclam.png`.
 */
export const HACLAM_IMAGES = [
	"/haclam-1.jpg",
	"/haclam-2.jpg",
	"/haclam-3.jpg",
	"/haclam-4.jpg",
	"/haclam-5.jpg",
	"/haclam-6.jpg",
	"/haclam-7.jpg",
	"/haclam-8.jpg",
	"/haclam-9.jpg",
	"/haclam-10.jpg"
] as const

export type HaclamImageSrc = (typeof HACLAM_IMAGES)[number]

/** Giới thiệu — ảnh chính + 3 ảnh lưới */
export const SECTION_ABOUT_IMAGES = [
	HACLAM_IMAGES[1],
	HACLAM_IMAGES[2],
	HACLAM_IMAGES[3],
	HACLAM_IMAGES[4]
] as const

/** Trang Megalive — gallery */
export const SECTION_MEGALIVE_IMAGES = [
	HACLAM_IMAGES[5],
	HACLAM_IMAGES[6],
	HACLAM_IMAGES[7],
	HACLAM_IMAGES[8]
] as const

/** Blog / Tin tức — 3 ảnh thẻ */
export const SECTION_BLOG_IMAGES = [
	HACLAM_IMAGES[9],
	HACLAM_IMAGES[0],
	HACLAM_IMAGES[1]
] as const

/** Sự kiện / truyền thông — 3 ảnh thẻ */
export const SECTION_EVENT_IMAGES = [
	HACLAM_IMAGES[5],
	HACLAM_IMAGES[6],
	HACLAM_IMAGES[7]
] as const

/** Câu chuyện thành công */
export const SECTION_STORY_IMAGE = HACLAM_IMAGES[2]

/** Banner strip footer */
export const SECTION_BANNER_FOOTER_IMAGE = "/banner-haclam.png"

/** Modal giới hạn IP */
export const SECTION_LIMIT_IP_IMAGE = HACLAM_IMAGES[4]
