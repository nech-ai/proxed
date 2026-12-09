import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = new Set([
	"/",
	"/legal/privacy",
	"/legal/terms",
	"/legal/cookies",
]);

function normalizePathname(pathname: string): string {
	if (pathname.length > 1 && pathname.endsWith("/")) {
		return pathname.slice(0, -1);
	}
	return pathname;
}

export function proxy(request: NextRequest) {
	if (PUBLIC_PATHS.has(normalizePathname(request.nextUrl.pathname))) {
		return NextResponse.next();
	}

	const url = request.nextUrl.clone();
	url.pathname = "/";
	url.search = "";
	return NextResponse.redirect(url, 308);
}

export const config = {
	matcher: [
		"/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|mp4|webmanifest)$).*)",
	],
};
