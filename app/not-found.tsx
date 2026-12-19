import type { Metadata } from "next";
import Link from "next/link";
import buttonStyles from "@/components/Button/Button.module.css";

// Next.js already sends a 404 status and a noindex robots tag for this page.
export const metadata: Metadata = {
	title: "Page not found",
};

const NotFound = () => {
	return (
		<section className="bg-accent-1 min-h-[80vh] flex items-center sm:pt-[150px] pt-[110px] pb-20">
			<div className="custom-container">
				<div className="flex flex-col items-center text-center gap-6 mx-3 rise">
					<p
						aria-hidden="true"
						className="font-bold leading-none md:text-[160px] text-[110px] bg-gradient-to-r from-0% from-primary to-100% to-white bg-clip-text text-transparent">
						404
					</p>
					<h1 className="md:text-4xl text-2xl font-bold text-white">Page not found</h1>
					<p className="max-w-[520px] text-grey-1 font-light">
						This page doesn&apos;t exist or has moved. My projects, experience and contact details are all on
						the homepage.
					</p>
					<div className="flex flex-wrap justify-center gap-3 mt-2">
						<Link href="/" className={buttonStyles.button}>
							Back to Home
						</Link>
						<Link
							href="/#projects"
							className="inline-flex items-center text-15 text-primary hover:bg-primary hover:text-white rounded-full border border-primary px-9 py-4 leading-none transition duration-300">
							See Projects
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
};

export default NotFound;
