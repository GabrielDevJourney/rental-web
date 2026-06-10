# Exodus

> Work in progress — actively in development.

A luxury exotic car rental web application built as a real-world simulation project. The goal is to practice end-to-end product development: from a polished marketing site and user-facing booking flow, to a role-based dashboard and admin panel — all connected to a real backend API.

The platform covers the full rental lifecycle: browse a curated fleet by tier, book a vehicle, manage a wallet, track active and past rentals, and administer the fleet and accounts.

---

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** / **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animations and transitions
- **shadcn** / **Base UI** — component primitives
- **Vitest** / **Testing Library** — unit testing

---

## What's Built

**Marketing**
- Landing page — hero, fleet preview, how-it-works, testimonials, CTA
- Fleet browser — tier filtering (Daily / Sport / Track / Exclusive), sort, pagination
- Vehicle detail page — specs, pricing, booking widget

**Auth**
- Login and registration pages

**User Dashboard**
- Overview — active rental, wallet balance, recent transactions
- My Rentals — history with status filtering
- Wallet — balance display, deposit modal
- Settings — profile editing

**Admin Panel**
- Fleet management — add, edit, remove vehicles
- Accounts — view and manage user accounts

The frontend currently runs on mocked data (`lib/data.ts`). Backend integration is the next phase.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## What's Coming

- Connect to the [Rental API](../rental-api) — vehicles, rentals, accounts
- Real authentication (JWT)
- Wallet and payment backend
- Booking flow end-to-end
