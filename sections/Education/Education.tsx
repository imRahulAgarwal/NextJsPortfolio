import { GraduationCapIcon } from "lucide-react";
import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";
import Timeline from "@/components/Timeline/Timeline";

const educationArray = [
	{
		period: "Aug 2024 – Present",
		title: "Asian International University",
		subtitle: "B.Tech, Computer Science & Engineering (in progress)",
	},
	{
		period: "Jul 2021 – Jun 2024",
		title: "LJ Polytechnic",
		subtitle: "Diploma in Computer Engineering (AI & ML)",
	},
];

const Education = () => {
	return (
		<>
			<div className="!items-start !text-left !mx-0 !max-w-none !mb-8 section-header">
				<div className="flex flex-wrap items-center gap-4">
					<FadeInOnView>
						<h2 className="section-header-title items-center">
							<GraduationCapIcon stroke="#8750f7" size={45} />
							Education
						</h2>
					</FadeInOnView>
				</div>
			</div>
			<Timeline items={educationArray} />
		</>
	);
};

export default Education;
