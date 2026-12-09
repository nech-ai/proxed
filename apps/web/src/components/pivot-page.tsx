import { SiteFooter } from "@/components/site-footer";
import { CLOSED_DESCRIPTION, CLOSED_TITLE } from "@/lib/metadata";

const ARCHIVED_SOURCE_URL = "https://github.com/vahaah/proxed";

export function PivotPage() {
	return (
		<div className="flex min-h-screen flex-col">
			<main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
				<p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
					Proxed
				</p>
				<h1 className="mt-6 text-balance text-4xl font-medium tracking-tight md:text-5xl">
					{CLOSED_TITLE}
				</h1>
				<p className="mt-6 text-balance text-lg text-muted-foreground">
					{CLOSED_DESCRIPTION}
				</p>
				<a
					href={ARCHIVED_SOURCE_URL}
					className="mt-10 text-sm font-medium underline underline-offset-4"
				>
					Source code (archived)
				</a>
			</main>
			<SiteFooter />
		</div>
	);
}
