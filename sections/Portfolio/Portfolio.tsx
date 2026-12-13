import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import RichText from "@/components/RichText/RichText";
import PortfolioItem from "@/components/Card/PortfolioItem/PortfolioItem";
import portfolioItems, { earlierWork } from "@/data/portfolio";
import styles from "./Portfolio.module.css";

const Portfolio = () => {
	return (
		<section className="py-16 md:py-[120px] bg-accent-1 relative" id="projects">
			<div className="custom-container">
				<div className="sm:mx-3">
					<div className="section-header">
						<FadeInOnView>
							<h2 className="section-header-title">Projects</h2>
							<p>
								Platforms I built as the sole engineer, from architecture and development to deployment
								on AWS.
							</p>
						</FadeInOnView>
					</div>

					<div className={styles.portfolioItems}>
						{portfolioItems.map((item) => (
							<PortfolioItem key={item.slug} item={item} />
						))}
					</div>

					<FadeInOnView>
						<h3 className="mt-14 mb-5 text-xl font-bold text-white">Earlier client work</h3>
					</FadeInOnView>
					<ul className={styles.earlierWork}>
						{earlierWork.map((project) => (
							<li key={project.name}>
								<FadeInOnView className="h-full">
									<div className={styles.earlierItem}>
										<p className="text-white font-semibold mb-3">{project.name}</p>
										<ul className={styles.earlierPoints}>
											{project.points.map((point) => (
												<li key={point}>
													<RichText text={point} />
												</li>
											))}
										</ul>
										{project.techStack && (
											<ul className="flex flex-wrap gap-2 mt-3" aria-label="Tech stack">
												{project.techStack.map((tech) => (
													<li key={tech} className={styles.earlierChip}>
														{tech}
													</li>
												))}
											</ul>
										)}
									</div>
								</FadeInOnView>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
};

export default Portfolio;
