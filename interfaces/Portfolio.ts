import { TProjectStatus } from "@/types/ProjectStatus";

interface IPortfolioItem {
	/** Reserved for the future case-study page (/projects/{slug}). Never change it once published. */
	slug: string;
	projectName: string;
	client: string;
	/** The resume bullets for this project, word for word (plan/01-resume.md). **text** marks a bold keyword. */
	points: string[];
	techStack: string[];
	role: string;
	projectStatus: TProjectStatus;
}

export interface IEarlierProject {
	name: string;
	/** **text** marks a bold keyword. */
	points: string[];
	techStack?: string[];
}

export default IPortfolioItem;
