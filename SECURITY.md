# Application Security Policy & Security Audit Report

**Target Application:** Ponmanivasahan T – Personal Developer Portfolio  
**Architecture:** Static Frontend-Only Single Page Application (React 19, TypeScript, Vite, Tailwind CSS)  
**Deployment Platform:** Vercel (Edge Network)  
**Last Audited:** November 2026  
**Status:** Hardened & Verified  

---

## 1. Security Architecture & Threat Model

This application is built as a zero-backend, client-side static application deployed on Vercel's global CDN edge network. Because there is **no custom Node.js, Express, MySQL, Prisma, or persistent server database**, the typical backend attack surfaces (e.g., SQL injection, Remote Code Execution, server-side memory leaks, deserialization vulnerabilities, or broken object level authorization) are entirely eliminated by architectural design.

### Threat Model Boundaries
1. **Client-Side Runtime (Browser):** Protect against Cross-Site Scripting (XSS), malicious prototype pollution, clickjacking, and open redirects.
2. **Third-Party Integrations:**
   - **GitHub REST API (`api.github.com`):** Only public endpoints are queried anonymously. Zero personal access tokens (PAT) or elevated API keys are embedded or transmitted.
   - **EmailJS API (`api.emailjs.com`):** Only public service/template IDs and public key are loaded. Input validation, honeypot traps, cooldowns, and hash duplicate prevention protect against naive abuse.
   - **Google Fonts CDN (`fonts.googleapis.com` / `fonts.gstatic.com`):** Font stylesheet and binary resources loaded with origin restrictions.
3. **Network & Transport:** Strict HTTPS enforcement with HSTS (`max-age=63072000; includeSubDomains; preload`), modern TLS 1.3/1.2 ciphers, and zero plaintext HTTP pathways.

---

## 2. Implemented Security Controls

### A. Secrets and Environment Security
- **No Private Secrets in Codebase:** The application does not contain private database connection strings, secret API keys, or private SSH keys.
- **Vite Public Variable Strictness:** All `VITE_*` environment variables are treated as 100% public. Only public identifiers (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) are referenced.
- **Git Hygiene:** `.env`, `.env.local`, and `.env.*.local` are explicitly ignored in `.gitignore`. A sanitized `.env.example` provides non-sensitive placeholder configurations.
- **Zero Local/Session Credential Storage:** No tokens, passwords, or session IDs are stored in `localStorage` or `sessionStorage`.

### B. Cross-Site Scripting (XSS) Prevention
- **Safe React DOM Binding:** Standard JSX text expressions are used across all components. `dangerouslySetInnerHTML`, `eval()`, `new Function()`, and `document.write()` are completely absent.
- **Dynamic Content Sanitization:** All values returned from external APIs (such as GitHub repo names, descriptions, and topics) are stripped of ASCII control characters and sanitized via `sanitizeInput()` before rendering.
- **Strict Protocol Whitelist:** All dynamic URLs (project live links, GitHub repos, external credentials) pass through `sanitizeUrl()`, which blocks non-standard and dangerous schemes (`javascript:`, `data:`, `vbscript:`, `file:`) and allows only `https:`, `mailto:`, and internal hash/paths.

### C. Content Security Policy (CSP) & Security Headers
Configured via `vercel.json` on all HTTP responses:
- **`default-src 'self'`**: Restricts all uncategorized content to the application's origin.
- **`script-src 'self'`**: Disallows external third-party script injections.
- **`style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`**: Allows local stylesheets, Tailwind inline utility definitions, and Google Fonts CSS.
- **`img-src 'self' data: https://avatars.githubusercontent.com`**: Restricts image loading strictly to origin assets, inline SVGs, and verified GitHub user avatars.
- **`font-src 'self' https://fonts.gstatic.com`**: Authorizes Google Fonts woff2 font files.
- **`connect-src 'self' https://api.github.com https://api.emailjs.com`**: Blocks outbound network/XHR/fetch requests to any destination other than authorized GitHub and EmailJS endpoints.
- **`object-src 'none'`**: Disables Flash, Java applets, and ActiveX objects.
- **`base-uri 'self'`**: Prevents `<base>` tag injection attacks.
- **`frame-ancestors 'none'`**: Prohibits clickjacking and unauthorized embedding in iframes.
- **`form-action 'self'`**: Blocks form submissions from redirecting to external malicious destinations.

**Additional HTTP Security Headers:**
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Content-Type-Options: nosniff` (Prevents MIME-sniffing)
- `X-Frame-Options: DENY` (Legacy browser clickjacking defense)
- `Referrer-Policy: strict-origin-when-cross-origin` (Protects referrer path leaks)
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), vr=(), interest-cohort=()` (Locks down unwanted browser hardware APIs and FLoC tracking)

### D. Contact Form Abuse & Bot Protection
- **Honeypot Trap:** Includes an invisible, aria-hidden input field (`website_hp`). If an automated bot populates this field, the payload is immediately dropped without notification.
- **Length & Format Bounds:** Strict RFC 5322 regex email validation, name length cap (100 chars), subject length cap (150 chars), and message length bounds (min 10, max 2000 chars).
- **Client Cooldown Guard:** 30-second cooldown timer prevents rapid spam clicking and alerts users with remaining wait seconds.
- **Duplicate Payload Fingerprinting:** Deterministic hashing prevents identical back-to-back duplicate submissions within a 2-minute window.
- **Domain Whitelisting:** EmailJS dashboard domain restriction restricts public key usage solely to `ponmanivasahan.vercel.app` and `localhost`.

### E. External Link Protection
- All links opening in a new tab (`target="_blank"`) enforce `rel="noopener noreferrer"`.
- Prevents reverse tabnabbing (`window.opener` abuse) and hides referrer data when navigating to external websites.

### F. Dependency Hygiene
- Dependency manifest audited with `npm audit`: **0 vulnerabilities** found.
- Pinned package versions with deterministic lockfile (`package-lock.json`).
- Production sourcemaps explicitly disabled (`sourcemap: false` in `vite.config.ts`) to prevent internal structure exposure.

---

## 3. Known Limitations & Threat Context

1. **Client-Side Cooldown & Rate Limiting:**
   - *Limitation:* Client-side JavaScript cooldowns and duplicate filters run in the user's browser. An attacker using curl or automated scripts outside a browser can bypass client-side timer checks.
   - *Mitigation & Roadmap:* The public key is protected by EmailJS account-level origin restrictions and monthly quota caps. For enterprise-grade protection, a Vercel Serverless Function (e.g. `/api/contact`) backed by Redis/Upstash sliding-window rate limiting and private server-side credentials can be attached.
2. **Public API Rate Limits:**
   - *Limitation:* GitHub's public unauthenticated API enforces a limit of 60 requests per hour per IP address.
   - *Mitigation:* The application includes pre-configured fallback repositories (`FALLBACK_REPOS`) and catches any rate limit (HTTP 403) or network drop gracefully without degrading UI stability.

---

## 4. Vulnerability Disclosure Policy

If you discover a potential security vulnerability within this application, please report it responsibly:
- **Email:** `vasupks01@gmail.com`
- **Subject:** `[Security Vulnerability Report] - Portfolio Frontend`
- Please provide details on reproduction steps, expected behavior, and potential impact. Do not execute destructive attacks or spam the contact form.

---

## 5. Security Audit Report Table

| # | Security Issue | Severity | Affected File | Explanation & Threat Analysis | Fix Applied | Verification Result |
|---|----------------|----------|---------------|-------------------------------|-------------|---------------------|
| 1 | **Absence of Strict Content Security Policy (CSP)** | High | `vercel.json`, `index.html` | Without an explicit CSP, unauthorized external scripts, styles, or iframes could theoretically be loaded if a dependency or CDN were compromised. | Configured strict `Content-Security-Policy` header in `vercel.json` with whitelisted `connect-src` (`api.github.com`, `api.emailjs.com`), `img-src` (`avatars.githubusercontent.com`), `font-src` (`fonts.gstatic.com`), and `frame-ancestors 'none'`. | **PASSED:** Headers verified; dev and prod builds compile cleanly with zero policy conflicts. |
| 2 | **Clickjacking & Missing Frame Ancestors Guard** | Medium | `vercel.json` | Malicious third-party websites could embed the portfolio within an invisible `<iframe>` to trick visitors into unwanted interactions. | Injected `X-Frame-Options: DENY` and `frame-ancestors 'none'` within `vercel.json` edge response headers. | **PASSED:** Disallows iframe framing by external domains. |
| 3 | **Unvalidated Dynamic URL Schemes (XSS Vector)** | Medium | `src/utils/security.ts`, `ProjectCard.tsx`, `ProjectDetailModal.tsx`, `AchievementCard.tsx`, `AcademicCard.tsx`, `GitHubSection.tsx` | External URLs (e.g. from GitHub API or user data) could theoretically contain dangerous pseudo-protocols like `javascript:` or `data:`. | Built `sanitizeUrl()` helper that rejects non-HTTPS schemes and validates protocols before rendering anchor `href` attributes. | **PASSED:** Malicious schemes are filtered out; only `https:`, `mailto:`, and valid internal paths are allowed. |
| 4 | **Contact Form Automation & Rapid Spam Flooding** | Medium | `src/sections/ContactSection.tsx` | Static contact forms can be targeted by automated spam bots, flooding the developer's inbox and burning third-party quotas. | Added an aria-hidden honeypot trap (`website_hp`), a 30s submission cooldown with countdown UI, and fingerprint hashing to block immediate duplicate payloads. | **PASSED:** Honeypot and duplicate detection tested; blocks repeat triggers. |
| 5 | **Missing Input Length Bounds & Sanitization** | Low | `src/sections/ContactSection.tsx`, `src/utils/security.ts` | Extremely large inputs or ASCII control character payloads could lead to formatting degradation or service issues. | Implemented `sanitizeInput()` (strips non-printable ASCII control characters) and enforced character limits (Name: 100, Email: 100, Subject: 150, Message: 2000). | **PASSED:** Validated against edge-case strings, control characters, and length overflow. |
| 6 | **Production Sourcemap Leakage** | Low | `vite.config.ts` | Default or misconfigured build settings can emit `.js.map` files, revealing internal directory structures and build details to visitors. | Explicitly added `sourcemap: false` to Vite's build options in `vite.config.ts`. | **PASSED:** Production build emits only minified JS and CSS without any sourcemap files in `dist/`. |
| 7 | **Missing Transport Security & Sniffing Protection** | Medium | `vercel.json`, `index.html` | Without HSTS and MIME-type nosniff headers, users might be vulnerable to protocol downgrade attacks or browser MIME sniffing. | Added `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` and `X-Content-Type-Options: nosniff`. | **PASSED:** All HTTP headers configured in Vercel configuration. |
| 8 | **Dependency Vulnerabilities Audit** | Low | `package.json`, `package-lock.json` | Outdated or compromised npm packages can introduce known vulnerabilities into the build chain. | Ran `npm audit` and reviewed package locks. Zero vulnerabilities found. | **PASSED:** 0 vulnerabilities across 2,500+ modules. |

---

## 6. Pre-Deployment Security Checklist

- [x] Environment variables checked: no private credentials in `VITE_*` variables.
- [x] Repository scanned: `.env` excluded via `.gitignore`; only non-sensitive `.env.example` present.
- [x] Zero usage of `dangerouslySetInnerHTML`, `eval()`, `new Function()`, or `document.write()`.
- [x] All external hyperlinks configured with `target="_blank"` and `rel="noopener noreferrer"`.
- [x] All dynamic links pass through `sanitizeUrl()` protocol filter.
- [x] Restrictive Content Security Policy (CSP) deployed via `vercel.json`.
- [x] Strict security headers configured (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- [x] Contact form hardened with honeypot trap, duplicate message detection, character bounds, and cooldown timer.
- [x] Transparent Privacy Notice modal provided for visitors.
- [x] GitHub REST API integration consumes only public endpoints with zero token transmission and safe fallback data.
- [x] `npm audit` executed: 0 vulnerabilities.
- [x] Production build tested and verified: `npm run build` exits 0 with `sourcemap: false`.
