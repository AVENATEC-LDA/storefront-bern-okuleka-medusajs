import { NextRequest, NextResponse } from "next/server";
import { getProtectedPrefixes, getPublicPrefixes, ipMatchesAllowlist, pathStartsWith, splitEnvList } from "@/lib/securityPolicy";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const enforcement = process.env.TURNSTILE_EDGE_ENFORCEMENT_MODE ?? "observe";

  if (pathStartsWith(pathname, getPublicPrefixes())) {
    return NextResponse.next();
  }

  const protectedPath = pathStartsWith(pathname, getProtectedPrefixes());
  if (!protectedPath) {
    return NextResponse.next();
  }

  const requestIp =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null;
  const allowedIps = splitEnvList(process.env.TRUSTED_TRAFFIC_IPS);
  const internalSecret = process.env.INTERNAL_TRAFFIC_SECRET;
  const providedSecret = request.headers.get("x-internal-traffic-secret");
  const allowedUserAgents = splitEnvList(process.env.TRUSTED_TRAFFIC_USER_AGENTS);
  const userAgent = request.headers.get("user-agent") ?? "";

  const trusted =
    ipMatchesAllowlist(requestIp, allowedIps) ||
    Boolean(internalSecret && providedSecret && providedSecret === internalSecret) ||
    allowedUserAgents.some((allowed) => userAgent.includes(allowed));

  const response = trusted || enforcement !== "strict"
    ? NextResponse.next()
    : NextResponse.json({ error: "Traffic not allowed" }, { status: 403 });

  response.headers.set("x-bern-security-policy", trusted ? "trusted" : `protected-${enforcement}`);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
