import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import { AwardIcon } from "lucide-react";
import Timeline from "@/components/Timeline/Timeline";

const experienceArray = [
	{
		period: "Aug 2023 – Present",
		title: "Freelance Full Stack Engineer",
		subtitle: "Self-employed · Remote",
		summary:
			"Sole full-stack engineer on every project, from first release to live production and ongoing support.",
	},
	{
		period: "Jan 2026 – Apr 2026",
		title: "Full Stack Engineer",
		subtitle: "Eshkon · Remote (Contract)",
		summary:
			"Next.js and TypeScript front ends for a conversational AI assistant; OpenAI and Anthropic Claude through the Vercel AI SDK.",
	},
	{
		period: "Aug 2025 – Nov 2025",
		title: "Development Intern (Part-time)",
		subtitle: "SurveyNex · Remote",
		summary: "Responsive UI layouts with Next.js and Tailwind CSS.",
	},
	{
		period: "Apr 2025 – Aug 2025",
		title: "Full Stack Developer Intern",
		subtitle: "ByteUprise · Remote",
		summary: "Led the frontend team for a merchant panel, contributing to 5+ production features.",
	},
];

const Experience = () => {
	return (
		<>
			<div className="!items-start !text-left !mx-0 !max-w-none !mb-8 section-header">
				<div className="flex flex-wrap items-center gap-4">
					<FadeInOnView>
						<h2 className="section-header-title items-center">
							<AwardIcon stroke="#8750f7" size={45} />
							Experience
						</h2>
					</FadeInOnView>
				</div>
			</div>

			<Timeline items={experienceArray} />
		</>
	);
};

export default Experience;
