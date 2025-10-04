import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4000";

const PROTECTED = [
  /^\/app(\/|$)/,
  /^\/dashboard(\/|$)/,
  /^\/choose-mode(\/|$)/,
  /^\/room\/[^/]+(\/|$)/,
];
const AUTH = [/^\/sign-up(\/|$)/, /^\/sign-in(\/|$)/];
const isProtected = (p: string) => PROTECTED.some((re) => re.test(p));
const isAuth = (p: string) => AUTH.some((re) => re.test(p));

function isTopLevelHtmlNav(req: NextRequest) {
  const m = req.method === "GET";
  const dest = req.headers.get("sec-fetch-dest") || "";
  const mode = req.headers.get("sec-fetch-mode") || "";
  const site = req.headers.get("sec-fetch-site") || "";
  const accept = req.headers.get("accept") || "";

  const isDoc = dest === "document" || accept.includes("text/html");
  const isNavigate = mode === "navigate";
  const isSameSite = site === "same-origin" || site === "same-site";

  const isPrefetch =
    req.headers.get("purpose") === "prefetch" ||
    req.headers.get("next-router-prefetch") === "1" ||
    req.nextUrl.searchParams.get("__nextDataReq") === "1";

  return m && isDoc && isNavigate && isSameSite && !isPrefetch;
}

function mergeSetCookieIntoCookieHeader(
  oldCookieHeader: string,
  setCookieHeader: string | null
) {
  if (!setCookieHeader) return oldCookieHeader;
  const jar: Record<string, string> = {};

  if (oldCookieHeader) {
    for (const pair of oldCookieHeader.split(/;\s*/).filter(Boolean)) {
      const i = pair.indexOf("=");
      if (i > 0) jar[pair.slice(0, i)] = pair.slice(i + 1);
    }
  }
  for (const part of setCookieHeader.split(/,(?=[^ ;]+=)/g)) {
    const [nameValue] = part.split(";");
    const i = nameValue.indexOf("=");
    if (i > 0) {
      const name = nameValue.slice(0, i).trim();
      const value = nameValue.slice(i + 1).trim();
      jar[name] = value;
    }
  }
  return Object.entries(jar)
    .map(([k, v]) => `${k}=${v}`)
    .join("; ");
}

function decodeJwtPayload(token: string) {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  try {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function attachUserHeaderFromAccess(req: NextRequest, res: NextResponse) {
  const access = req.cookies.get("access")?.value ?? null;
  const payload = access ? decodeJwtPayload(access) : null;

  const user = payload
    ? {
        id: String(payload.sub),
        email: String(payload.email ?? ""),
        name: String(payload.name ?? ""),
        balance: Number(payload.balance ?? 0),
        roles: Array.isArray(payload.roles) ? payload.roles : [],
      }
    : null;
  console.log("user123", user?.name);

  const h = new Headers(req.headers);
  h.set("x-auth-user", encodeURIComponent(JSON.stringify(user)));
  return NextResponse.next({ request: { headers: h }, headers: res.headers });
}

export async function middleware(req: NextRequest) {
  try {
    const { pathname } = req.nextUrl;

    if (
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname === "/favicon.ico" ||
      pathname === "/robots.txt" ||
      pathname === "/sitemap.xml"
    ) {
      return NextResponse.next();
    }

    const hasAccess = !!req.cookies.get("access");
    const hasRefresh = !!req.cookies.get("refreshToken");

    // 1) Нет access, но есть refresh → тихий refresh + /me в ЭТОМ же запросе (только для HTML-навигации)
    if (!hasAccess && hasRefresh && isTopLevelHtmlNav(req)) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 1500);

      try {
        const refreshResp = await fetch(`${API}/api/v1/auth/refresh`, {
          method: "POST",
          headers: { cookie: req.headers.get("cookie") ?? "" },
          cache: "no-store",
          signal: ctrl.signal,
        });

        const ok =
          refreshResp.ok ||
          refreshResp.status === 204 ||
          refreshResp.status === 200 ||
          refreshResp.status === 409;
        if (!ok) {
          const loginUrl = new URL(`/sign-in?next=${pathname}`, req.url);
          (await cookies()).delete("refreshToken");
          return NextResponse.redirect(loginUrl);
        }

        if (ok) {
          const setCookie = refreshResp.headers.get("set-cookie");
          const mergedCookie = mergeSetCookieIntoCookieHeader(
            req.headers.get("cookie") ?? "",
            setCookie
          );

          const me = await fetch(`${API}/api/v1/auth/me`, {
            headers: { cookie: mergedCookie },
            cache: "no-store",
          })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null);

          const userData = me?.user
            ? {
                id: me.user.id,
                email: me.user.email,
                name: me.user.name,
                balance: me.user.balance,
                roles: Array.isArray(me.user.roles) ? me.user.roles : [],
              }
            : null;

          console.log("userdata", userData?.name, "<=");

          const h = new Headers(req.headers);

          h.set("x-auth-user", encodeURIComponent(JSON.stringify(userData)));

          const res = NextResponse.next({
            request: { headers: h },
          });
          if (setCookie) {
            for (const part of setCookie.split(/,(?=[^ ;]+=)/g)) {
              res.headers.append("Set-Cookie", part);
            }
          }
          return res;
        }

        if (isProtected(pathname)) {
          const loginUrl = new URL("/sign-up", req.url);
          return NextResponse.redirect(loginUrl);
        }
      } finally {
        clearTimeout(timer);
      }
    }

    if (isAuth(pathname) && hasAccess) {
      const mainUrl = new URL("/", req.url);
      return NextResponse.redirect(mainUrl);
    }
    console.log("is Protected", hasAccess, isProtected(pathname));

    if (isProtected(pathname) && !hasAccess) {
      console.log("должны перекинуть");

      const loginUrl = new URL(`/sign-up?next=${pathname}`, req.url);
      return NextResponse.redirect(loginUrl);
    }

    const res = NextResponse.next();
    return attachUserHeaderFromAccess(req, res);
  } catch (err) {
    console.log("err while middleware", err);
  }
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|robots.txt|sitemap.xml).*)"],
};
