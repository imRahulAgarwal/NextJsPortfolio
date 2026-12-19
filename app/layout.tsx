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

const ICON_SIZES = [32, 192, 512];

const iconSet = (color: "black" | "white", media: string) =>
	ICON_SIZES.map((size) => ({
		url: `/icons/icon-${color}-${size}.png`,
		sizes: `${size}x${size}`,
		type: "image/png",
		media,
	}));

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
	// Tab icon follows the visitor's light/dark theme: black logo on light, white logo on dark.
	// The black set is listed first because search engines ignore `media` and usually take the first icon.
	// /favicon.ico (black) stays in public/ for crawlers and browsers that request it directly.
	icons: {
		icon: [
			...iconSet("black", "(prefers-color-scheme: light)"),
			...iconSet("white", "(prefers-color-scheme: dark)"),
		],
		// White on purpose: iOS fills transparent areas with black.
		apple: { url: "/icons/apple-icon-white-180.png", sizes: "180x180", type: "image/png" },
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
