# Security Boundary

This storefront must never expose infrastructure secrets, private API URLs, service credentials, database details, internal topology, server IPs, private Medusa admin endpoints, payment secrets, webhook secrets, or privileged integration tokens to the browser.

Anything executed by the browser is public. Any request made directly from the browser can be inspected in DevTools, proxies, extensions, logs, or automation tools. Security must not depend on hiding frontend code, route names, request payloads, or public network calls.

## What Can Live In The Storefront

Safe in the storefront:

- Public catalog rendering.
- Public product/category search requests.
- Public assets and images.
- Public Turnstile site key.
- Public Medusa publishable key, if required by Medusa storefront APIs.
- Anonymous cart identifier stored in the browser.
- UI state such as wishlist display, filters, selected variants, quantity.
- Calls to same-origin storefront API routes that do not reveal secrets.

Allowed `NEXT_PUBLIC_*` variables:

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- Future public storefront keys explicitly designed to be public, such as a Medusa publishable key.

Do not add `NEXT_PUBLIC_*` variables for backend URLs, admin URLs, secret keys, private service domains, internal IPs, WAF bypass tokens, payment secrets, webhook secrets, SMTP credentials, or database credentials.

## What Must Live In Medusa Or Server-Side API Routes

Keep server-side only:

- Medusa admin/API secret keys.
- Payment provider secrets.
- Webhook signatures/secrets.
- Email/SMS provider credentials.
- Fraud/risk scoring credentials.
- Internal service URLs.
- Server IP allowlists and bypass tokens.
- Order mutation requiring privileged credentials.
- Customer authentication token exchange.
- Checkout payment session creation if it requires secrets.
- Inventory mutation and fulfillment logic.

Use Next.js server-only modules, route handlers, middleware, Medusa backend services, or Cloudflare Workers/WAF for these.

## Browser Visibility Rule

Assume users can inspect:

- HTML.
- JavaScript bundles.
- Source maps if deployed.
- Network requests.
- Request/response headers.
- Public environment variables.
- API route paths called by the browser.
- Local/session storage.

Therefore:

- Never send secrets to the browser.
- Never call private services directly from client components.
- Never rely on obscurity of route names.
- Never expose internal hostnames/IPs in client-side URLs.
- Never return debug/configuration details in public API responses.

## API And Medusa Integration Pattern

Preferred production pattern:

1. Browser calls same-origin storefront route or public Medusa storefront endpoint.
2. Storefront route validates Turnstile/session/rate limits when necessary.
3. Storefront route calls Medusa/backend using server-only secrets.
4. Backend returns only sanitized data needed by the UI.

For direct Medusa storefront calls, only use official public storefront endpoints and public publishable keys. Anything requiring admin privileges must go through Medusa backend/server routes.

## Turnstile And Traffic Controls

Turnstile is invisible and client-side token generation is public by design. Final verification must happen server-side.

Current modes:

- `observe`: validate when possible, do not block legitimate traffic while configuring.
- `strict`: block when validation/allowlist fails.

Use Cloudflare WAF, Access/Zero Trust, firewall rules, rate limiting, bot rules, and IP allowlists for path-level enforcement. Middleware in this repository is an app-layer guard, not a substitute for edge/network security.

## Operational Rules

- Disable production source maps unless intentionally needed.
- Keep `.env*` out of git.
- Rotate any exposed secret immediately.
- Return generic errors to the browser.
- Log sensitive diagnostics only server-side.
- Add new integrations behind server-only modules by default.
- Review every new `NEXT_PUBLIC_*` variable before merging.
