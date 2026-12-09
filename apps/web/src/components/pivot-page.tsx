import { SiteFooter } from "@/components/site-footer";
import { SITE_COPY } from "@proxed/utils/lib/site";

const GITHUB_URL = "https://github.com/nech-ai/proxed";

export function PivotPage() {
	return (
		<div className="flex min-h-screen flex-col">
			<main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
				<p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
					Proxed
				</p>
				<h1 className="mt-6 text-balance text-4xl font-medium tracking-tight md:text-5xl">
					{SITE_COPY.marketingCtaTitle}
				</h1>
				<p className="mt-6 text-balance text-lg text-muted-foreground">
					{SITE_COPY.marketingCtaDescription}
				</p>
				<a
					href={GITHUB_URL}
					className="mt-10 text-sm font-medium underline underline-offset-4"
				>
					GitHub
				</a>
			</main>
			<SiteFooter />
		</div>
	);
}
