# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project: Next.js 15 (App Router, TypeScript, Tailwind v4)

Commands

- Install dependencies (lockfile present):
```bash path=null start=null
npm ci
```

- Start the dev server (Turbopack):
```bash path=null start=null
npm run dev
```

- Build (Turbopack):
```bash path=null start=null
npm run build
```

- Start production server (after build):
```bash path=null start=null
npm run start
```

- Lint entire project:
```bash path=null start=null
npm run lint
```

- Lint a single file:
```bash path=null start=null
npm run lint -- src/app/page.tsx
# or
npx eslint src/app/page.tsx
```

- Type-check (noEmit):
```bash path=null start=null
npx tsc --noEmit
```

- Testing:
No test runner is configured (no jest/vitest/playwright/cypress config or test scripts detected). If tests are added, update this file with commands (e.g., “run a single test”).

Architecture overview

- Framework and layout
  - App Router (src/app): routes are implemented under src/app with server components by default. Global styles at src/app/globals.css. Root layout in src/app/layout.tsx composes providers and shared UI.
  - Path alias: @/* maps to ./src/* (see tsconfig.json). Example: import { cn } from '@/lib/utils'.

- Providers and client state
  - Authprovider wraps SessionProvider from next-auth and nests CartContextProvider; RootLayout also composes WishlistProvider.
  - CartContext (src/app/context/CartContext.tsx) manages cart state and operations (add, update quantity, remove, clear, refresh) by calling server actions. It emits UI toasts via lib/utils.ts.
  - WishlistProvider (src/app/context/WishlistContext.tsx) manages wishlist state with add/remove/has/refresh, also backed by server actions and toast notifications.

- Server actions and data fetching
  - Server actions live in src/app/actions/*.action.ts and wrap the external API at https://ecommerce.routemisr.com (e.g., product.action.ts fetches products with ISR via next: { revalidate }). These actions are used by client-side contexts and UI.

- Authentication
  - NextAuth route at src/app/api/auth/[...nextauth]/route.ts with a Credentials provider calling https://ecommerce.routemisr.com/api/v1/auth/signin. Session strategy is jwt. Custom sign-in page configured as /login.
  - Token handling: src/lib/tokenutils.ts reads the cookie next-auth.session-token and decodes it with process.env.AUTH_SECRET.
  - Important nuance: NextAuth is configured with secret: process.env.NEXTAUTH_SECRET, while tokenutils uses AUTH_SECRET. Ensure both are aligned (either set both env vars to the same value or update tokenutils to use NEXTAUTH_SECRET) to avoid decode failures.

- Route protection (middleware)
  - src/middleware.ts checks for the next-auth.session-token cookie and redirects unauthenticated users to /Login for specific matchers: ["/Products", "/", "/Brands", "/Categories", "/Cart"].
  - Note the case mismatch: middleware redirects to /Login (capital L) while NextAuth’s signIn page is /login. Normalize these to the same path to avoid unexpected redirects on case-sensitive deployments.

- UI, styling, and components
  - Tailwind v4 is installed (with @tailwindcss/postcss). UI primitives/components are under src/components/ui (e.g., button.tsx, card.tsx, table.tsx). Shared components include Navbar-Comp, Product-Comp, cart-comps, and slider components. Toast UI is provided via src/components/ui/Toaster and triggered by lib/utils.ts (dispatches a CustomEvent("app:toast")).

- Images and remote patterns
  - next.config.ts allows next/image to load from ecommerce.routemisr.com for categories, products, brands, and cart paths.

- Notable feature areas (routes)
  - Products (src/app/Products and src/app/Products/[id])
  - Brands (src/app/Brands)
  - Categories (src/app/Categories)
  - Cart (src/app/Cart)
  - Wishlist (src/app/Wishlist)
  - Checkout (src/app/checkout) and Orders (src/app/allorders)
  - Auth pages under src/app/(auth)/Login and Register

Environment

- NextAuth secret required by the auth route:
```bash path=null start=null
$env:NEXTAUTH_SECRET = "{{NEXTAUTH_SECRET}}"  # pwsh example; use a real secret value
```
- If keeping tokenutils as-is, also set AUTH_SECRET to the same value or update tokenutils to decode with NEXTAUTH_SECRET for consistency.
- Recommended: store secrets in a .env.local file (not committed) and rely on Next.js env loading. Ensure variable names match the code.

Readme highlights

- Project bootstrapped with create-next-app. Standard Next.js dev/build instructions; this file focuses on repository-specific commands and structure.
