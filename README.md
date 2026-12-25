# myMail Frontend

The web interface for myMail, an email client with AI-assisted spam detection. It talks to the separate [myMail backend](https://github.com/heorhii-lytvynenko/myMail).

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and next-intl. The project is under active development.

## Getting started

You need Node.js 22.12 or newer and a running backend.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Settings

All settings are server-only. Never give a secret a `NEXT_PUBLIC_` name.

| Variable | Meaning |
| --- | --- |
| `BACKEND_URL` | Backend address, without `/api`. Must be HTTPS in production. |
| `FRONTEND_URL` | Address of this site. Needed for the Google connection. |
| `GOOGLE_INTEGRATION_ENABLED` | Set to `true` to turn on the Gmail connection. |
| `GOOGLE_OAUTH_COOKIE_SECRET` | 32 random bytes as base64url. Needed when Google is on. |
| `BACKEND_LOGOUT_ENABLED` | Set to `true` to also end the session on the backend at logout. |

The Google Console callback is `<FRONTEND_URL>/api/integrations/google/callback`.

## Structure

The code follows Feature-Sliced Design. A layer may import only from the layers below it.

```text
app/
  [locale]/    Pages for all languages: (guest) and (workspace)
  api/         API routes called by the browser
  _pages/      Page content
  _widgets/    Large blocks, such as the workspace layout
  _features/   User actions: auth, google-integration
  _entities/   Business data and its API calls
  _shared/     UI kit, API client, hooks and helpers
i18n/          Language settings
messages/      Texts, one folder per language
proxy.ts       Shows /login as the English /en/login
```

- Inside a slice, code is split into `ui`, `hooks`, `lib`, `api`, `model` and `server`.
- Import a slice through its `index.ts`, for example `@features/auth`. Server code has its own entry, for example `@features/auth/server`.
- Unhandled page errors go to `app/error.tsx` and `app/global-error.tsx`. API routes use `withErrorHandler`.
- Languages are `en` (default, no prefix), `pl` and `ua`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Check code style |
| `npm run typecheck` | Check types |
| `npm test` | Run the Google integration tests |
| `npm run test:smoke` | Check the pages of a production build. Run `build` first. |

## Security

- The browser calls only this site's API routes. The access token stays in an HTTP-only cookie.
- Google credentials stay on the backend. The Gmail connection is read-only and uses PKCE.
- The routes and data formats are in [docs/backend-api-routes.md](docs/backend-api-routes.md).
