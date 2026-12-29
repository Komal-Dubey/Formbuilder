# FormNest

Build a form by dragging fields, share a link that expires, and read every response.

## Features

- Drag-and-drop builder with auto-save, undo and redo
- 10 field types, and questions that show only after a certain answer
- Share link with a private token and a time limit (1 hour to 30 days), plus a QR code
- Three layouts: everything on one page, a few questions per page, or one at a time
- Form settings: link name, thank-you message, response limit, one response per email
- Templates, and an inbox with a status for every response
- Responses with search, sorting, date filter, charts and CSV export
- Funnel that shows how many people opened, started and submitted
- Light and dark theme, made for mobile, tablet and desktop
- Rate limits per visitor and for the whole API, stricter for login and form submit
- Admin page with all users and app stats, only for users with `isAdmin: true`

## Stack

Next.js, TypeScript, Tailwind CSS, shadcn/ui, axios, MongoDB with Mongoose, dnd-kit, Recharts

## Run it

1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGO_URL` and `JWT_SECRET`
3. `npm run dev`, then open http://localhost:3000

## Make yourself an admin

Sign up, then set `isAdmin` to `true` on your user in the `users` collection (as a Boolean). Log in and you land on `/admin`. The app itself never changes this flag.

## Folders

| Folder | What is inside |
| --- | --- |
| `app/` | Pages and API routes |
| `components/` | UI, grouped by feature (`ui/` is shadcn) |
| `hooks/` | Builder state, auto-save, button actions |
| `lib/` | Shared logic: auth, validation, link expiry, stats |
| `models/` | MongoDB collections |

## How it works

- **Draft and published copy:** edits change only the draft. The live form changes when you publish.
- **Expiring link:** publishing creates a random token and an end time. The server checks both when the form opens and again when it is submitted.
- **One wrapper for every API route:** `apiRoute` in `lib/api-route.ts` checks the rate limit, then turns any error class from `lib/errors.ts` into a response. The limits are in `lib/rate-limit.ts`.
- **Same rules everywhere:** `lib/answers.ts` decides which questions are visible and valid, in the browser and on the server.

## Deploy on Vercel

1. Push this folder to a GitHub repository. `.env` is ignored, so it stays on your computer.
2. Import the repository on Vercel.
3. Add `MONGO_URL` and `JWT_SECRET` as environment variables. Use a long random `JWT_SECRET`.
4. In MongoDB Atlas, open Network Access and allow connections from Vercel.
