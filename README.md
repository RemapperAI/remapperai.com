# remapperai.com

Marketing landing for [www.remapperai.com](https://www.remapperai.com) — waitlist for the RemapperAI mobile app.

## Stack

- Next.js (App Router, static export) + React + TypeScript
- Tailwind CSS
- Motion (`LazyMotion` / `domAnimation`)
- PHP waitlist endpoint (Superhosting `mail()`)
- Yarn

## Setup

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

Waitlist submissions need PHP on the server (`public/api/waitlist.php`). They do not run under `yarn dev`.

## Scripts

| Command             | Description                              |
| ------------------- | ---------------------------------------- |
| `yarn dev`          | Local dev server                         |
| `yarn build`        | Static export → `out/`                   |
| `yarn export:zip`   | Build + `remapperai-static.zip` for cPanel |
| `yarn lint`         | ESLint                                   |
| `yarn typecheck`    | TypeScript (`tsc --noEmit`)              |
| `yarn format`       | Prettier write                           |
| `yarn format:check` | Prettier check                           |

## Code styles

See [`docs/code_styles.md`](./docs/code_styles.md) — adapted from the RemapperAI mobile app conventions (snake_case files, `View` suffix, Prettier, Yarn).

## i18n

English copy lives in `messages/en.ts`. Locale is resolved in code (default `en`). A future language switcher should persist preference in cookie / `localStorage` — **not** via URL segments like `/en` or `/bg`.

## Deploy (Superhosting / cPanel)

1. `yarn export:zip`
2. cPanel → **File Manager** → `public_html/` → upload **`remapperai-static.zip`** → **Extract**
3. Copy `api/waitlist-config.example.php` → `api/waitlist-config.php` and set your email addresses
4. cPanel → **Email Accounts** — create `hello@remapperai.com` (or the address used in `from`)
5. **SSL/TLS Status** → AutoSSL; redirect apex → **www.remapperai.com**

Canonical host: **www.remapperai.com**.
