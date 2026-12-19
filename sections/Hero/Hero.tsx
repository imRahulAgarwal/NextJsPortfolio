import Image from "next/image";
import styles from "./Hero.module.css";

// Above the fold: nothing starts hidden. The entrance uses transform only (`.rise`), so the
// heading and photo are painted at once and Largest Contentful Paint isn't delayed.
const Hero = () => {
	return (
		<section className="bg-accent-1 sm:pt-[150px] not-sm:pt-[100px] not-sm:pb-12 px-0" id="hero">
			<div className="custom-container">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-3 items-center">
					<div className="flex flex-col gap-6 md:gap-4 rise">
						<h1 className="flex flex-col gap-4">
							<span className="block md:text-4xl text-2xl font-bold">Rahul Agarwal</span>
							<span className="sr-only"> — </span>
							<span className={`${styles.heroTitle} block`}>
								Full Stack
								<br />
								Engineer.
							</span>
						</h1>
						<p className="md:w-5/6 text-xl font-light">
							3+ years of remote experience. Sole engineer on three live multi-tenant B2B platforms: I designed,
							built and deployed them, and keep them running in production.
						</p>
						<div className="flex flex-col gap-4 mt-2">
							<div className="flex flex-wrap gap-3">
								{/* Plain <a>: /resume is a PDF, and next/link would prefetch it as a page (S3 answers 403). */}
								<a href="/resume" download="Rahul_Agarwal_Resume.pdf" className={styles.downloadResumeButton}>
									Download Resume
								</a>
							</div>
							<p className="text-xs">Open to remote full-time &amp; contract roles</p>
						</div>
					</div>

					<div className={`${styles.heroImageBox} rise`}>
						<Image
							src="/me.webp"
							alt="Rahul Agarwal, Full Stack Engineer"
							width={1000}
							height={949}
							sizes="(min-width: 768px) 50vw, 320px"
							preload
							className={styles.heroImage}
						/>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
