import Image from "next/image"
import Link from "next/link"

import { APP_LOGO_PATH } from "@/constants"

export const Contact = () => {
	return (
		<>
			<section className="flex relative flex-col col-span-1 items-center">
				<div className="sm:w-auto w-[200px] m-auto">
					<Link
						href="mailto:admin@kjc.com"
						target="_blank"
						rel="noopener noreferrer"
						className="flex items-center"
					>
						<Image
							src={APP_LOGO_PATH}
							alt="Hắc Lâm Hội"
							width={320}
							height={320}
						/>
					</Link>
				</div>
			</section>
		</>
	)
}
