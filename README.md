# Acme Dashboard – Next.js App Router

A full-stack financial dashboard built by following the official
[Next.js App Router course](https://nextjs.org/learn/dashboard-app), as the
*Project REACT and Next.js* assignment of the **Web kehitys 2 Full Stack**
course at Laurea University of Applied Sciences.

- **Live demo:** https://nextjs-dashboard-lac-five-72.vercel.app
- **Demo video:** https://drive.google.com/file/d/1Jiq1Ot582CIHekNWgbpOlNoe7r6zHUu8/view?usp=sharing
- **Test login:** `user@nextmail.com` / `123456` (sample data from the course)
- **Author:** Johnny Kuoppala ([@JohnnyRyderTech](https://github.com/JohnnyRyderTech))

## Features

- Public home page and a login page
- Dashboard protected by authentication (NextAuth.js, bcrypt-hashed passwords)
- Overview with summary cards, a revenue chart and the latest invoices,
  streamed in with React Suspense and loading skeletons
- Invoice list with debounced search (stored in the URL) and pagination
- Create, edit and delete invoices with Server Actions
  (with a confirmation before deleting)
- Server-side form validation with Zod and accessible error messages
- Error page (`error.tsx`) and 404 page for invoices that do not exist
- Page titles, favicon and Open Graph image (Metadata API)

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, clsx, `next/font`, `next/image` |
| Database | Neon serverless PostgreSQL, `postgres` client |
| Authentication | NextAuth.js v5 (Credentials provider), bcrypt |
| Validation | Zod |
| Hosting | Vercel (automatic deploys from GitHub) |
| Tooling | pnpm, ESLint (Next.js rules + jsx-a11y) |

## Project structure

```
app/
  page.tsx                     Public home page
  login/page.tsx               Login page
  dashboard/
    layout.tsx                 Shared layout with the side navigation
    (overview)/                Dashboard overview + loading skeleton
    invoices/                  Invoice list, create, [id]/edit, error.tsx
    customers/                 Customers page (placeholder in the course)
  lib/
    data.ts                    Database queries
    actions.ts                 Server Actions (create, update, delete, login)
    definitions.ts, utils.ts   Types and helpers
  ui/                          UI components
auth.ts, auth.config.ts        NextAuth.js configuration
proxy.ts                       Protects /dashboard (formerly middleware.ts)
```

## Running locally

Requirements: Node.js 20.9 or newer and pnpm.

```bash
pnpm install
cp .env.example .env    # then fill in the values (see below)
pnpm dev                # http://localhost:3000
```

Environment variables (`.env`, never committed):

| Variable | Description |
|---|---|
| `POSTGRES_URL` | Neon connection string (Vercel → Storage → database → `.env.local`) |
| `DATABASE_URL` | Same connection string under the standard name |
| `AUTH_SECRET` | Random secret, e.g. `openssl rand -base64 32` |
| `AUTH_URL` | `http://localhost:3000/api/auth` for local development |

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`.

The database was seeded once with the sample data from
`app/lib/placeholder-data.ts` using the course's `/seed` route. The route was
removed afterwards so that it is not publicly available.

## Differences from the course (Next.js 16)

The course was written for Next.js 14–15. This project runs on Next.js 16,
so a few things were done differently:

- **Partial Prerendering** is enabled with `cacheComponents: true` in
  `next.config.ts` instead of `experimental.ppr` and `experimental_ppr`.
- **`proxy.ts`** replaces `middleware.ts`.
- **ESLint** runs directly (`eslint .`) because `next lint` was removed.
- **NextAuth.js** was updated to 5.0.0-beta.32, which supports Next.js 16.
- Components that read the URL or request data (search, results table,
  navigation links, edit page) are wrapped in `<Suspense>` so pages can be
  partially prerendered.
- The seed script runs its steps sequentially instead of in parallel.
- `baseUrl` was removed from `tsconfig.json` (removed in TypeScript 7).
