import Image from "next/image"

const DEFAULT_WIDTH = 80
const DEFAULT_HEIGHT = 80

export const facebookData = [
	{
		name: "khanhvy83286",
		link: "#",
		icon: (
			<Image
				src="./socials/facebook.svg"
				title="Hắc Lâm Hội"
				alt="Hắc Lâm Hội"
				height={DEFAULT_WIDTH}
				width={DEFAULT_HEIGHT}
				unoptimized
				className="object-cover p-1"
			/>
		)
	}
]
