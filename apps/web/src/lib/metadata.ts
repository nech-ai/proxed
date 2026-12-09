import { SITE_COPY } from "@proxed/utils/lib/site";
import type { Metadata } from "next";

interface GenerateMetadataProps {
	title?: string;
	description?: string;
	path?: string;
	ogImage?: string;
	noIndex?: boolean;
}

export function generateMetadata({
	title,
	description,
	path = "",
	ogImage,
	noIndex = false,
}: GenerateMetadataProps = {}): Metadata {
	const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://proxed.ai";
	const normalizedPath = path.startsWith("/") ? path : `/${path}`;
	const fullUrl = `${baseUrl}${normalizedPath}`;
	const pageTitle = title || SITE_COPY.marketingCtaTitle;
	const pageDescription = description || SITE_COPY.marketingCtaDescription;

	return {
		metadataBase: new URL(baseUrl),
		title: {
			absolute: pageTitle,
			default: SITE_COPY.marketingCtaTitle,
			template: "%s | Proxed",
		},
		applicationName: "Proxed",
		description: pageDescription,
		alternates: {
			canonical: normalizedPath,
			languages: {
				"en-GB": normalizedPath,
			},
		},
		openGraph: {
			title: pageTitle,
			description: pageDescription,
			url: fullUrl,
			siteName: "Proxed",
			...(ogImage
				? {
						images: [
							{
								url: ogImage,
								alt: pageTitle,
							},
						],
					}
				: {}),
			locale: "en_GB",
			type: "website",
		},
		twitter: {
			card: "summary",
			title: pageTitle,
			description: pageDescription,
			...(ogImage ? { images: [{ url: ogImage }] } : {}),
		},
		robots: {
			index: !noIndex,
			follow: !noIndex,
			googleBot: {
				index: !noIndex,
				follow: !noIndex,
				"max-video-preview": -1,
				"max-image-preview": "large",
				"max-snippet": -1,
			},
		},
		authors: [{ name: "Alex Vakhitov" }],
		creator: "Alex Vakhitov",
		publisher: "Alex Vakhitov",
		icons: {
			icon: "/favicon.ico",
			apple: "/apple-touch-icon.png",
		},
	};
}
