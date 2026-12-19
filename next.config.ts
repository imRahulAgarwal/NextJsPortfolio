import type { NextConfig } from "next";

// Old URL -> current URL. Kept so links and search results that point at the old site still land somewhere useful.
const legacyRedirects: Record<string, string> = {
	"/Rahul_Agarwal_Resume.pdf": "/resume",
	"/contact": "/#contact",
};

const nextConfig: NextConfig = {
	reactStrictMode: false,
	redirects: async () =>
		Object.entries(legacyRedirects).map(([source, destination]) => ({
			source,
			destination,
			permanent: true,
		})),
	rewrites: async () => {
		const rewriteUrls = [];

		if (process.env.RESUME_URL) {
			rewriteUrls.push({
				source: "/resume",
				destination: process.env.RESUME_URL,
			});
		}

		return rewriteUrls;
	},
};

export default nextConfig;
