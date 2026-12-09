import type { MetadataRoute } from "next";

export const baseUrl = "https://proxed.ai";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: baseUrl,
			lastModified: "2026-12-09",
		},
	];
}
