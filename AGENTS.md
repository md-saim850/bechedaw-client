# AGENTS.md

Bechedaw client: Next.js 15 App Router (React 19, strict TypeScript) storefront for a second-hand marketplace. The REST API is a separate repo at `../server` (Express + MongoDB, default port 5000). Use npm (lockfile is `package-lock.json`).

## Verification
- `npx tsc --noEmit` — typecheck. Currently fails on `src/app/(auth)/register/page.tsx:114` (`role` is not accepted by `authClient.signUp.email` client types). Treat this as the existing baseline, not a regression you introduced.
- `npm run build` — runs the same typecheck, so it inherits the failure above until that registration typing is fixed.
- `npm run lint` — broken as configured: there is no `eslint.config.*` and ESLint 9 exits with an error. Do not assume linting passed, and do not add an ESLint config unless asked.
- No tests, test runner, or CI exist in this repo. Listings and checkout need the backend running (`cd ../server && npm run dev`); `/api/health` on port 5000 is a quick readiness check.

## Environment
- `.env` is gitignored and required. `src/lib/db.ts` throws at import if `MONGODB_URI` is missing. Other keys: `DB_NAME` (default `bechedaw`), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_AUTH_URL`, `CLIENT_URL`, `NEXT_PUBLIC_API_URL` (default `http://localhost:5000/api`), `NEXT_PUBLIC_IMGBB_API_KEY`.
- Better Auth and the Express API share the same MongoDB database and collections (`user`, `session`, `account`, `jwks`); they must point at the same DB.

## Auth & API wiring
- Better Auth is hosted inside this Next app at `src/app/api/auth/[...all]/route.ts`. `src/lib/auth.ts` enables email/password (`minPasswordLength: 8`), the JWT plugin, and extra user fields `role`, `sellerStatus`, `isBanned` (`input: false`), plus `phone`, `address`, `profileImage`.
- The Express API verifies Better Auth JWTs via JWKS at `${BETTER_AUTH_URL}/api/auth/jwks` (EdDSA). The browser gets a token with `authClient.token()` in `src/lib/get-client-token.ts`.
- `api<T>()` in `src/lib/api.ts` prefixes `NEXT_PUBLIC_API_URL`, sends cookies, adds the Bearer token only in the browser, throws `Error(body.message)` on non-2xx, and unwraps `{ data }`. Do not call it from server components for protected endpoints — its token path is `"use client"` only.
- API responses use `{ data: ... }`; `GET /api/listings` returns `{ data: items, meta }`, which `api()` unwraps to the item array.
- Known mismatches: `registerSchema` allows 6-character passwords while Better Auth requires 8; the registration page sends `role`, but `auth.ts` marks it `input: false`; the listings client sends `featured`/`category`, while the server filters on `q`, `categoryId`, `condition`, `location`, `minPrice`, `maxPrice`, `sort`, `page`, `limit`; and `/browse` does not forward its search params into `ListingGrid`.

## Layout & conventions
- Path alias `@/*` → `src/*`. App routes in `src/app`, feature components in `src/components/<area>`, shadcn/ui in `src/components/ui` (style "new-york", lucide icons, `components.json`), shared libs in `src/lib`, Zod schemas in `src/schemas`, types in `src/types`.
- Styling uses `cn()` from `src/lib/utils.ts` and custom Tailwind tokens `ink`, `leaf`, `mint`, `paper`, and `shadow-soft` (`tailwind.config.ts`). `.container` is a hand-written class in `src/app/globals.css`, not Tailwind's container plugin.
- Data fetching is client-side (`"use client"` + `useEffect`, e.g. `ListingGrid`); most route pages are static shells. `/listing/[id]`, `/dashboard/admin|seller|user`, and checkout success/cancel pages are placeholders, and `/dashboard` itself has no page even though the header links to it.
- `next/image` remote hosts are allowlisted in `next.config.ts` (`i.ibb.co`, `images.unsplash.com`); add new hosts there or images fail to load. Avatar uploads go directly from browser to ImgBB using the public key (`src/lib/upload-image.ts`).
- Forms use `react-hook-form` with `zodResolver`; toasts use `sonner` (`<Toaster>` is mounted in the root layout).
- Next 15 route `params` are Promises — `await params` as in `src/app/listing/[id]/page.tsx`.
