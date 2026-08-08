# remapperai.com

Marketing landing for [www.remapperai.com](https://www.remapperai.com) — waitlist for the RemapperAI mobile app.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Motion (`LazyMotion` / `domAnimation`)
- Zod + Resend (waitlist API)
- Yarn

## Setup

```bash
yarn install
cp .env.example .env.local
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment

| Variable               | Purpose                               |
| ---------------------- | ------------------------------------- |
| `RESEND_API_KEY`       | Resend API key                        |
| `WAITLIST_AUDIENCE_ID` | Optional Resend Audience for contacts |
| `WAITLIST_NOTIFY_TO`   | Optional inbox notified on signup     |
| `RESEND_FROM`          | From address for notify emails        |

Without `RESEND_API_KEY` (or without audience/notify targets), waitlist submissions succeed in development and are logged to the console. Production returns `503` until configured.

## Scripts

| Command             | Description                 |
| ------------------- | --------------------------- |
| `yarn dev`          | Local dev server            |
| `yarn build`        | Production build            |
| `yarn start`        | Serve production build      |
| `yarn lint`         | ESLint                      |
| `yarn typecheck`    | TypeScript (`tsc --noEmit`) |
| `yarn format`       | Prettier write              |
| `yarn format:check` | Prettier check              |

## Code styles

See [`docs/code_styles.md`](./docs/code_styles.md) — adapted from the RemapperAI mobile app conventions (snake_case files, `View` suffix, Prettier, Yarn).

## i18n

English copy lives in `messages/en.ts`. Locale is resolved in code (default `en`). A future language switcher should persist preference in cookie / `localStorage` — **not** via URL segments like `/en` or `/bg`.

## Deploy

Designed for Vercel. Point the project to this repo and set the canonical host to **www.remapperai.com** (redirect apex → www). Add the Resend env vars in the Vercel project settings. Install with Yarn (`yarn install`).
