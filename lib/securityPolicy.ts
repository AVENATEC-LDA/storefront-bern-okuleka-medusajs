import "server-only";

const defaultProtectedPrefixes = [
  "/checkout",
  "/conta",
  "/carrinho",
  "/wishlist",
  "/api"
];

const defaultPublicPrefixes = [
  "/api/security/turnstile",
  "/_next",
  "/assets",
  "/favicon.ico",
  "/robots.txt",
  "/sitemap.xml"
];

export function splitEnvList(value?: string) {
  return (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getProtectedPrefixes() {
  return splitEnvList(process.env.TURNSTILE_PROTECTED_PREFIXES).length
    ? splitEnvList(process.env.TURNSTILE_PROTECTED_PREFIXES)
    : defaultProtectedPrefixes;
}

export function getPublicPrefixes() {
  return [...defaultPublicPrefixes, ...splitEnvList(process.env.TURNSTILE_PUBLIC_PREFIXES)];
}

export function pathStartsWith(pathname: string, prefixes: string[]) {
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`) || pathname.startsWith(prefix));
}

export function ipMatchesAllowlist(ip: string | null, allowlist: string[]) {
  if (!ip) return false;
  return allowlist.includes(ip);
}
