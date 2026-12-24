const LIVE = "https://bookrouter.online";

/** Public origin for redirects. Behind the host proxy, request.url reports an internal address. */
export function siteOrigin(requestUrl: string): string {
  if (process.env.NODE_ENV !== "production") return new URL(requestUrl).origin;
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  return env && !/localhost|127\.0\.0\.1|0\.0\.0\.0|your-domain/.test(env) ? env.replace(/\/$/, "") : LIVE;
}
