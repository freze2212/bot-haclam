export const APP_LOGO_PATH = "/logo-haclam.png" as const

export const APP_CONFIG = {
	GA_ID: process.env.NEXT_PUBLIC_GA_ID,
	API_TIMEOUT: 10000,
	APP_NAME: "HẮC LÂM HỘI — Tư duy làm chủ cuộc chơi",
	APP_VERSION: "1.2.2",
	DEFAULT_LANGUAGE: "vi",
	DEFAULT_THEME: "light",
	SITE_URL: process.env.NEXT_PUBLIC_APP_URL || "",
	APP_DESCRIPTION:
		"HẮC LÂM HỘI — cộng đồng Baccarat, chiến lược vốn, truyền cảm hứng và đồng hành thay đổi vận mệnh.",
	APP_KEYWORDS: [
		"Hắc Lâm Hội",
		"HẮC LÂM HỘI",
		"Baccarat",
		"Quản lý tài chính",
		"Công thức Baccarat",
		"Chiến lược vốn",
		"Câu chuyện thành công",
		"Truyền cảm hứng",
		"Megalive",
		"XX88"
	] as string[],
	CREATOR: "KHANHVY",
	TWITTER_HANDLE: "@KHANHVY"
} as const

export type AppConfig = keyof typeof APP_CONFIG

export const CURRENCY_CONFIG = {
	VND: {
		locale: "vi",
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	},
	USD: {
		locale: "en",
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}
} as const

export const DEFAULT_CURRENCY = "VND" as const
export type CurrencyCode = keyof typeof CURRENCY_CONFIG
