import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// No lastModified on purpose: a date that changes on every build is treated as noise by Google.
// Add the /projects/{slug} pages here when the case studies go live.
export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 }];
}
