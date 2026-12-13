import { SAME_AS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import JsonLd from "./JsonLd";

// schema.org data for search engines: who this site is about and which profiles belong to the same person.
// No education fields on purpose (plan/00-common.md §3).
const structuredData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			url: `${SITE_URL}/`,
			name: SITE_NAME,
			inLanguage: "en",
		},
		{
			"@type": "ProfilePage",
			"@id": `${SITE_URL}/#profilepage`,
			url: `${SITE_URL}/`,
			name: "Rahul Agarwal | Full Stack Engineer",
			description: SITE_DESCRIPTION,
			isPartOf: { "@id": `${SITE_URL}/#website` },
			mainEntity: { "@id": `${SITE_URL}/#person` },
		},
		{
			"@type": "Person",
			"@id": `${SITE_URL}/#person`,
			name: "Rahul Agarwal",
			jobTitle: "Full Stack Engineer",
			url: `${SITE_URL}/`,
			image: `${SITE_URL}/me.webp`,
			address: {
				"@type": "PostalAddress",
				addressLocality: "Ahmedabad",
				addressRegion: "Gujarat",
				addressCountry: "IN",
			},
			sameAs: SAME_AS,
			knowsAbout: [
				"Full stack development",
				"Node.js",
				"Express.js",
				"React",
				"Next.js",
				"TypeScript",
				"JavaScript",
				"MongoDB",
				"AWS",
				"REST APIs",
				"Multi-tenant B2B platforms",
				"Role-based access control",
				"Payment gateway integration",
				"GitHub Actions CI/CD",
				"Nginx",
			],
		},
	],
};

export default function StructuredData() {
	return <JsonLd data={structuredData} />;
}
