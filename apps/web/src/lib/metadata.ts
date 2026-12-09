import type { Metadata } from "next";

export const CLOSED_TITLE = "Proxed has closed";
export const CLOSED_DESCRIPTION =
	"The hosted service is shut down. There is no sign-in, and new registrations are closed.";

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
	const pageTitle = title || CLOSED_TITLE;
	const pageDescription = description || CLOSED_DESCRIPTION;

	return {
		metadataBase: new URL(baseUrl),
		title: {
			absolute: pageTitle,
			default: CLOSED_TITLE,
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
