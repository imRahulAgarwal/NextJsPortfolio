import React from "react";
import styles from "./Skills.module.css";
import FadeInOnView from "@/components/FadeInOnView/FadeInOnView";

interface SkillGroup {
	title: string;
	skills: string[];
}

// Exactly the resume's seven groups (plan/01-resume.md), each item once.
const skillGroups: SkillGroup[] = [
	{
		title: "Backend",
		skills: ["Node.js", "Express.js", "REST API"],
	},
	{
		title: "Frontend",
		skills: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "ShadCN", "Nunjucks"],
	},
	{
		title: "Database",
		skills: ["MongoDB"],
	},
	{
		title: "Cloud & DevOps",
		skills: [
			"AWS (EC2, S3)",
			"MEGA S4 (S3-compatible storage)",
			"Linux (Ubuntu)",
			"Nginx",
			"PM2",
			"GitHub Actions (CI/CD)",
			"Vercel",
		],
	},
	{
		title: "AI",
		skills: ["OpenAI API", "Anthropic Claude API", "Vercel AI SDK", "Claude Code", "Codex", "Antigravity"],
	},
	{
		title: "Integrations",
		skills: [
			"Razorpay",
			"Cashfree",
			"Google APIs (Sheets, Apps Script, Analytics 4, Calendar, YouTube)",
			"GitHub API",
			"Contentful",
		],
	},
	{
		title: "Tools",
		skills: ["Git", "GitHub", "Postman"],
	},
];

const Skills = () => {
	return (
		<section className={styles.skillsSection} id="skills">
			<div className="custom-container">
				<div className="flex flex-wrap">
					<div className="w-full">
						<div className="section-header">
							<FadeInOnView>
								<h2 className="section-header-title">Skills</h2>
							</FadeInOnView>
							<FadeInOnView>
								<p className="mt-[15px] mb-0">
									The technologies I use to build, deploy and run production web platforms.
								</p>
							</FadeInOnView>
						</div>
					</div>
				</div>

				<div className={styles.skillGroups}>
					{skillGroups.map((group) => (
						<FadeInOnView key={group.title}>
							<div className={styles.skillGroup}>
								<h3 className={styles.skillGroupTitle}>{group.title}</h3>
								<ul className={styles.skillList}>
									{group.skills.map((skill) => (
										<li key={skill} className={styles.skillChip}>
											{skill}
										</li>
									))}
								</ul>
							</div>
						</FadeInOnView>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skills;
