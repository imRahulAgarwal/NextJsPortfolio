import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import RichText from "@/components/RichText/RichText";
import IPortfolioItem from "@/interfaces/Portfolio";
import { projectStatusLabels } from "@/types/ProjectStatus";
import styles from "./PortfolioItem.module.css";

// Plain project card for now: no link until the case-study pages are ready (plan/03-portfolio.md §1.4).
const PortfolioItem = ({ item }: { item: IPortfolioItem }) => {
	return (
		<FadeInOnView className="h-full">
			<article className={styles.portfolioItem}>
				{/* Row 1: the title across the full width. Row 2: client and role on the left, status on the right. */}
				<h3 className={styles.projectName}>{item.projectName}</h3>
				<div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
					<p className={styles.metaBadge}>
						{item.client} · {item.role}
					</p>
					<span className={`projectStatusBadge status-${item.projectStatus}`}>
						{projectStatusLabels[item.projectStatus]}
					</span>
				</div>

				<hr className={styles.divider} />

				<ul className={styles.points}>
					{item.points.map((point) => (
						<li key={point}>
							<RichText text={point} />
						</li>
					))}
				</ul>

				<hr className={styles.divider} />

				<ul className="flex flex-wrap gap-2" aria-label="Tech stack">
					{item.techStack.map((tech) => (
						<li key={tech} className={styles.mainTechStackItem}>
							{tech}
						</li>
					))}
				</ul>
			</article>
		</FadeInOnView>
	);
};

export default PortfolioItem;
