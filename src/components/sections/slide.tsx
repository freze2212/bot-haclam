import Image from "next/image"

export const SectionSlide = () => {
	return (
		<>
			<section className="bg-slider items-center mt-[80px]">
				<div className="w-full mx-auto">
					<Image
						src="/banner-haclam.png"
						alt="Hắc Lâm Hội — Tư duy làm chủ cuộc chơi"
						title="Hắc Lâm Hội — Tư duy làm chủ cuộc chơi"
						width={100}
						height={100}
						className="bg-cover w-full h-full"
					/>
				</div>
			</section>
		</>
	)
}
