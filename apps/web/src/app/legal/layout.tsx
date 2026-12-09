import { SiteFooter } from "@/components/site-footer";
import Link from "next/link";

export default function Layout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<div className="flex min-h-screen flex-col">
			<div className="px-6 pt-6">
				<Link
					href="/"
					className="text-sm text-muted-foreground transition-colors hover:text-foreground"
				>
					Proxed
				</Link>
			</div>
			<div className="flex-1 [&_h1]:mb-4 [&_h1]:text-3xl [&_h1]:font-medium [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-medium [&_li]:mt-2 [&_p]:leading-7 [&_ul]:list-disc [&_ul]:pl-5">
				{children}
			</div>
			<SiteFooter />
		</div>
	);
}
