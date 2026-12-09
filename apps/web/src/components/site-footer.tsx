import Link from "next/link";

const LEGAL_LINKS = [
	{ href: "/legal/privacy", label: "Privacy" },
	{ href: "/legal/terms", label: "Terms" },
	{ href: "/legal/cookies", label: "Cookies" },
] as const;

export function SiteFooter() {
	return (
		<footer className="px-6 py-8">
			<nav
				aria-label="Legal"
				className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
			>
				{LEGAL_LINKS.map((link) => (
					<Link
						key={link.href}
						href={link.href}
						className="transition-colors hover:text-foreground"
					>
						{link.label}
					</Link>
				))}
			</nav>
		</footer>
	);
}
