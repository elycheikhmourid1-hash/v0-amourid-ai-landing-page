import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const locales = new Set(["en", "fr", "ar"])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const segment = pathname.split("/")[1]
  const queryLang = request.nextUrl.searchParams.get("lang")
  let locale = request.cookies.get("aicore-locale")?.value || "en"
  if (queryLang && locales.has(queryLang)) locale = queryLang

  const requestHeaders = new Headers(request.headers)
  if (locales.has(segment)) {
    locale = segment
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(segment.length + 1) || "/"
    requestHeaders.set("x-locale", locale)
    requestHeaders.set("x-pathname", url.pathname)
    const response = NextResponse.rewrite(url, { request: { headers: requestHeaders } })
    response.cookies.set("aicore-locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" })
    return response
  }

  requestHeaders.set("x-locale", locales.has(locale) ? locale : "en")
  requestHeaders.set("x-pathname", pathname)
  const response = NextResponse.next({ request: { headers: requestHeaders } })
  if (queryLang && locales.has(queryLang)) {
    response.cookies.set("aicore-locale", queryLang, { path: "/", maxAge: 31536000, sameSite: "lax" })
  }
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
