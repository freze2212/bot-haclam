import Balancer from "react-wrap-balancer"
import Image from "next/image"

import { APP_LOGO_PATH } from "@/constants"

export const Logo = () => {
	return (
		<section className="flex flex-col gap-6 items-center">
			<div className="sm:w-auto md:w-[500px] lg:w-[600px] w-[300px] m-auto">
				<Balancer as="h1" className="text-center text-gray-500 md:text-xl">
					<Image
						src={APP_LOGO_PATH}
						alt="Hắc Lâm Hội"
						title="Hắc Lâm Hội"
						width={800}
						height={800}
						priority
					/>
				</Balancer>
			</div>
		</section>
	)
}
