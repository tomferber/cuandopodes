# CuandoPodes?

Booking app for tattoo artists, barber shops, nail salons and similar businesses in Argentina.
A professional creates a private link for one client, with its own duration and deposit.
The client opens it without an account and picks a free time.
The slot is held for 24 hours until the professional marks the deposit as received. Otherwise it is released.

It is also a learning project and an SDET portfolio. Tomas comes from QA automation, is new to
TypeScript and Next.js, and must be able to read and explain every line in an interview.

## Stack

- TypeScript 6.0 (typescript-eslint does not accept 7 yet)
- Next.js 16 with the App Router, React 19, Tailwind CSS 4
- PostgreSQL, Prisma 7 (not 8: it is brand new and changes the schema format and commands)
- Vitest for unit and database tests, Playwright for browser tests
- GitHub Actions for CI, Railway for hosting
- npm as the package manager

## Commands

The Prisma commands do not exist until the database pull request is merged. Keep this list true.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app at http://localhost:3000 |
| `npm run build` | Build for production |
| `npm run lint` | Check code style |
| `npm run typecheck` | Check types without building |
| `npm test` | Run the Vitest tests |
| `npm run test:e2e` | Run the Playwright tests |
| `npx prisma migrate dev` | Create and apply a migration locally |
| `npx prisma migrate deploy` | Apply existing migrations in CI and production |

## Rules

1. Keep pull requests small: one idea each, readable in about 15 minutes.
2. Every change comes with tests. A bug fix starts with a test that fails.
3. All text the user sees is in Spanish (Argentina, "vos"). Code, comments and docs are in English.
4. Choose the simplest solution that works. No abstraction before the second real use.
5. Do not add a library without asking Tomas first. Say what it does and what we would write without it.

## Teaching

- Explain each new concept in plain words the first time it appears, in the pull request description.
- Compare it to QA automation when that helps.
- Prefer clear code over clever code. Comments say why, not what.

## Domain rules

- The database prevents overlapping bookings, through the `booking_no_overlap` constraint.
  Checks in the app are only there to show a friendlier message. Never remove the constraint.
- Prisma cannot describe that constraint in `schema.prisma`. It lives in a hand-written SQL migration.
  Read every generated migration and make sure it does not drop it.
- An `Account` has one or more `Calendar`s. The first version creates exactly one, and employees get their own later.
  Hours, blocked times, links and bookings belong to a calendar, never directly to an account.
- Tests for booking rules run against a real PostgreSQL, never a mock.
- Booking links expire after 7 days. Start times are offered every 15 minutes.
- A hold ends after 24 hours or when the appointment starts, whichever comes first.
- A booking with a zero deposit is confirmed immediately.
- Store times in UTC as `timestamptz`. Show them in the professional's time zone.
- Store money as whole pesos in an integer, never as a decimal.
- The server calculates the end time, price and status. Never trust those values from the browser.
- Never write a booking link's token to the logs. Anyone who has it can use the link.
