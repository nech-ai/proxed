import { cn } from "@proxed/ui/lib/utils";
import { Geist, Geist_Mono } from "next/font/google";
import type { Viewport } from "next";
import "@proxed/ui/globals.css";
import { generateMetadata } from "@/lib/metadata";

export const metadata = generateMetadata();

export const viewport: Viewport = {
	colorScheme: "dark",
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	userScalable: true,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "white" },
		{ media: "(prefers-color-scheme: dark)", color: "black" },
	],
};

const sansFont = Geist({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-geist-sans",
});

const monoFont = Geist_Mono({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-geist-mono",
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={cn(
					"min-h-screen bg-background font-sans text-foreground antialiased",
					sansFont.variable,
					monoFont.variable,
				)}
			>
				{children}
			</body>
		</html>
	);
}
