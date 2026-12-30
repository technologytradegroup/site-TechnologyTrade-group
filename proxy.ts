import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig, isSupabaseConfigured } from "./lib/supabase/config";
import { isLocale, stripLocaleFromPath } from "./lib/i18n";

export async function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : null;
  const rewrittenPath = locale ? stripLocaleFromPath(request.nextUrl.pathname) : request.nextUrl.pathname;
  const rewriteUrl = new URL(rewrittenPath + request.nextUrl.search, request.url);

  if (!isSupabaseConfigured()) {
    const response = locale ? NextResponse.rewrite(rewriteUrl, { request }) : NextResponse.next({ request });
    if (locale) response.cookies.set("ttg-locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  const config = getSupabasePublicConfig();
  let response = locale ? NextResponse.rewrite(rewriteUrl, { request }) : NextResponse.next({ request });
  const supabase = createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }

        response = locale ? NextResponse.rewrite(rewriteUrl, { request }) : NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  await supabase.auth.getClaims();
  if (locale) response.cookies.set("ttg-locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|css|js|mjs|woff2?|ttf|otf|eot|ico|pdf|zip|webmanifest)$).*)",
  ],
};
