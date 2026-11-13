import { NextResponse } from "next/server";
import { stripLocale } from "./i18n/routing.js";

/** Rewrites /zh/... to the flat app route. SkyCast has no accounts, so nothing else is checked here. */
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const pagePath = stripLocale(pathname);

  if (pagePath === pathname) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = pagePath;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
