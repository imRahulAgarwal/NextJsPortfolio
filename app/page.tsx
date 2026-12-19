import type { Metadata } from "next";
import Hero from "@/sections/Hero/Hero";
import Portfolio from "@/sections/Portfolio/Portfolio";
import Career from "@/sections/Career/Career";
import Skills from "@/sections/Skills/Skills";
import Writing from "@/sections/Writing/Writing";
import Contact from "@/sections/Contact/Contact";
import StructuredData from "@/components/StructuredData/StructuredData";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
	title: { absolute: SITE_TITLE },
	alternates: { canonical: "/" },
	openGraph: {
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		url: "/",
		siteName: SITE_NAME,
		locale: "en_US",
		type: "profile",
		firstName: "Rahul",
		lastName: "Agarwal",
	},
	twitter: {
		card: "summary_large_image",
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		creator: "@imRahul_agarwal",
	},
};

export default function Home() {
	return (
		<>
			<StructuredData />
			<Hero />
			<Portfolio />
			<Career />
			<Skills />
			<Writing />
			<Contact />
		</>
	);
}
