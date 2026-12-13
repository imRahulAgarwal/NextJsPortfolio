import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop/BackToTop";
import Footer from "@/components/Footer/Footer";
import GoogleAnalyticsTag from "@/components/GoogleAnalyticsTag/GoogleAnalyticsTag";
import Header from "@/components/Header/Header";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const soraSansSerif = Sora({
	variable: "--font-sora",
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
	display: "swap",
});

// Site-wide defaults. Each page sets its own canonical URL and Open Graph data (see app/page.tsx),
// so a child page never inherits the homepage's canonical.
export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: SITE_TITLE,
		template: `%s | ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	applicationName: SITE_NAME,
	authors: [{ name: "Rahul Agarwal", url: SITE_URL }],
	creator: "Rahul Agarwal",
	publisher: "Rahul Agarwal",
	twitter: {
		card: "summary_large_image",
		creator: "@imRahul_agarwal",
	},
	referrer: "origin",
	category: "technology",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${soraSansSerif.variable} antialiased`}>
				<Header />
				<main>{children}</main>
				<Footer />
				<BackToTop />
				<GoogleAnalyticsTag />
			</body>
		</html>
	);
}
