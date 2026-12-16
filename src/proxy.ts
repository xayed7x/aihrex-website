import { NextResponse, type NextRequest } from "next/server";
import { practices } from "@/content/practices";

const slugs = new Set(practices.map((practice) => practice.slug));

/**
 * With Cache Components the page shell is sent with a 200 before `notFound()`
 * can run, so unknown slugs are turned away here, before streaming starts.
 */
export function proxy(request: NextRequest): NextResponse {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slugs.has(slug)) return NextResponse.next();

  // No route matches this path, so Next serves the not-found page with a 404.
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = {
  matcher: "/practices/:slug",
};
