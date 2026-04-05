# Cirok Tagaytay — Resort Booking Website

Nature-themed resort & accommodation website for **Cirok Tagaytay**, located in Tagaytay City, Cavite, Philippines. Guests browse rooms, check availability, and submit booking requests. The visual identity is **earthy, organic, garden/outdoor** — deep greens, stone neutrals, serif display typography.

- Facebook: https://www.facebook.com/profile.php?id=61584358877521
- Instagram: https://www.instagram.com/cirok_tagaytay

---

## Environment Setup

```bash
node --version   # Must be >= 20
npm install
cp .env.example .env.local   # Fill in real values before running
npm run dev      # http://localhost:3000
```

### Required Environment Variables (`.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESORT_EMAIL=ciroktagaytay@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 — App Router, TypeScript strict |
| Styling | Tailwind CSS v4 |
| Fonts | Cormorant Garamond (display) + Jost (body) via `next/font/google` |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Database | Supabase (Postgres) |
| Email | Resend |
| Deployment | Vercel |

---

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm run lint:fix     # ESLint --fix
```

**After every code change:** run `npm run typecheck && npm run lint`. Fix all errors before marking a task done. Never leave TypeScript or lint errors.

---

## Project Structure

```
/
├── app/
│   ├── layout.tsx                  # Root layout — fonts, metadata, Navbar, Footer
│   ├── page.tsx                    # Home: Hero, RoomPreview, AmenitiesGrid, BookingCTA
│   ├── rooms/
│   │   ├── page.tsx                # All rooms listing
│   │   └── [slug]/
│   │       └── page.tsx            # Room detail + reserve button
│   ├── booking/
│   │   ├── page.tsx                # Booking form (pre-fills room from ?room= query param)
│   │   └── confirmation/
│   │       └── page.tsx            # Confirmation page with reference number
│   ├── about/page.tsx              # About + amenities
│   ├── contact/page.tsx            # Contact + social links
│   └── api/
│       ├── bookings/route.ts       # POST — validate, save to Supabase, send emails
│       └── availability/route.ts   # GET — check date conflicts for a room
├── components/
│   ├── ui/                         # Button, Input, Badge, Label, Card primitives
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── RoomPreview.tsx
│   │   ├── AmenitiesGrid.tsx
│   │   └── BookingCTA.tsx
│   ├── rooms/
│   │   ├── RoomCard.tsx
│   │   └── RoomGallery.tsx
│   └── booking/
│       ├── BookingForm.tsx
│       ├── DatePicker.tsx
│       └── PriceSummary.tsx
├── lib/
│   ├── supabase.ts                 # Supabase browser + server clients
│   ├── resend.ts                   # Resend email client
│   ├── validations.ts              # Zod schemas (bookingSchema, contactSchema)
│   └── utils.ts                   # cn(), formatPHP(), formatDate(), generateRef()
├── data/
│   └── rooms.ts                    # Static room data array
├── types/
│   └── index.ts                    # Shared TS types (Room, Booking, etc.)
└── public/
    └── images/                     # Room photos, OG image, logo
```

---

## Design System

### Brand Colors — define as CSS variables in `app/globals.css`

```css
:root {
  --moss:        #3B6D11;
  --moss-light:  #639922;
  --moss-pale:   #EAF3DE;
  --stone:       #888780;
  --stone-light: #D3D1C7;
  --stone-pale:  #F1EFE8;
  --earth:       #633806;
  --earth-light: #BA7517;
  --cream:       #faf8f4;
  --text:        #2C2C2A;
  --text-muted:  #5F5E5A;
}
```

Register these in `tailwind.config.ts` under `theme.extend.colors` so they are usable as Tailwind classes (`bg-moss`, `text-stone`, etc.).

### Typography

- **Display font:** `Cormorant Garamond` — use for all `<h1>`, `<h2>`, room names, hero titles, section headings
- **Body font:** `Jost` — use for all body copy, labels, buttons, nav links, form fields
- Font weights: display uses 300/400/600, body uses 300/400/500. Never exceed 600.
- Uppercase labels: `text-[0.7rem] tracking-[0.25em] uppercase font-jost`

### Tailwind Conventions

- Buttons: `rounded-sm` (2px), never `rounded-full` or `rounded-2xl`
- Cards: `border border-stone-light rounded-sm bg-white hover:-translate-y-1 transition-all duration-300`
- Section padding: `py-24 px-4` — max content width: `max-w-5xl mx-auto`
- Currency: always use ₱ prefix with `.toLocaleString('en-PH')`
- Dates: `toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })`

### Framer Motion Patterns

```ts
// Hero content entrance
{ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 } }

// Section reveals
{ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 } }

// Staggered children (room card grid)
{ variants: { container: { transition: { staggerChildren: 0.1 } } } }

// Card hover
{ whileHover: { y: -4 } }
```

Only animate `opacity` and `translate`. Never animate layout properties.

---

## Room Data (`data/rooms.ts`)

```ts
export interface Room {
  slug: string
  name: string
  price: number          // per night, PHP
  maxGuests: number
  highlight: string      // badge label
  description: string    // short (1–2 sentences)
  longDescription: string
  features: string[]
  images: string[]       // paths under /public/images/rooms/[slug]/
}

export const rooms: Room[] = [
  {
    slug: 'garden-deluxe',
    name: 'Garden Deluxe Room',
    price: 3500,
    maxGuests: 2,
    highlight: 'Garden View',
    description: 'Wake up to morning dew and lush greenery with a private garden terrace.',
    longDescription: '...',
    features: ['Private Terrace', 'Garden View', 'Air Conditioning', 'WiFi'],
    images: ['/images/rooms/garden-deluxe/1.jpg'],
  },
  {
    slug: 'forest-suite',
    name: 'Forest Suite',
    price: 5500,
    maxGuests: 4,
    highlight: 'Forest Suite',
    description: 'Elevated forest canopy views and a private nook for quiet mornings.',
    longDescription: '...',
    features: ['Forest View', 'Living Area', 'Air Conditioning', 'WiFi', 'Sala'],
    images: ['/images/rooms/forest-suite/1.jpg'],
  },
  {
    slug: 'cozy-cabin',
    name: 'Cozy Cabin Room',
    price: 2800,
    maxGuests: 2,
    highlight: 'Best Value',
    description: 'Warm wood-accented room with rustic charm, perfect for a snug escape.',
    longDescription: '...',
    features: ['Rustic Interiors', 'Air Conditioning + Fan', 'WiFi'],
    images: ['/images/rooms/cozy-cabin/1.jpg'],
  },
]
```

---

## Booking Flow

1. Guest browses `/rooms` → clicks **Reserve This Room**
2. Redirected to `/booking?room=garden-deluxe`
3. `BookingForm` pre-fills room from query param
4. Guest fills all fields; `PriceSummary` updates live (room rate × nights)
5. On submit → `POST /api/bookings`
   - Zod validation server-side
   - Insert into Supabase `bookings` table
   - Send guest confirmation email via Resend
   - Send owner notification email to `RESORT_EMAIL`
   - Return `{ success: true, referenceNumber: "CRK-XXXX-XXXX" }`
6. On success → redirect to `/booking/confirmation?ref=CRK-XXXX-XXXX`

### Booking Form Fields

| Field | Type | Rules |
|---|---|---|
| Full name | text | required |
| Email | email | required, valid format |
| Phone | tel | required, PH format (+63 or 09xx) |
| Room | select | required, options from `rooms` data |
| Check-in date | date | required, min: today |
| Check-out date | date | required, min: check-in + 1 day |
| Number of guests | number | required, min: 1, max: room.maxGuests |
| Special requests | textarea | optional |

### Zod Schema (`lib/validations.ts`)

```ts
export const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^(\+63|0)9\d{9}$/),
  roomSlug: z.string().min(1),
  checkin: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  checkout: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guests: z.number().int().min(1).max(4),
  notes: z.string().optional(),
})
```

---

## API Routes

### `POST /api/bookings`

```ts
// Request body: BookingFormData
// Validate → generate ref → insert Supabase → send emails → respond
{
  success: true,
  referenceNumber: "CRK-A1B2-3456"
}
// On error:
{ success: false, error: "Validation failed" }  // status 400
{ success: false, error: "Internal error" }      // status 500
```

Reference format: `CRK-${nanoid(4).toUpperCase()}-${Date.now().toString().slice(-4)}`

### `GET /api/availability?room=garden-deluxe&checkin=2026-05-01&checkout=2026-05-04`

Query Supabase for overlapping bookings:

```sql
SELECT id FROM bookings
WHERE room_slug = $1
  AND status != 'cancelled'
  AND checkin < $3
  AND checkout > $2
```

Return `{ available: boolean }`.

---

## Supabase Schema

```sql
create table bookings (
  id          uuid primary key default gen_random_uuid(),
  reference   text unique not null,
  name        text not null,
  email       text not null,
  phone       text not null,
  room_slug   text not null,
  room_name   text not null,
  checkin     date not null,
  checkout    date not null,
  nights      int not null,
  guests      int not null,
  total_price int not null,   -- in PHP, integer
  notes       text,
  status      text default 'pending',  -- pending | confirmed | cancelled
  created_at  timestamptz default now()
);
```

---

## SEO & Metadata

Use `generateMetadata()` in every page. Base values:

```ts
title: "Cirok Tagaytay | Nature Resort & Accommodation"
description: "A serene nature resort in Tagaytay City, Cavite. Book your escape among the trees — garden rooms, forest suites, and cool mountain air."
openGraph.images: ["/images/og-image.jpg"]  // 1200×630
```

Room pages use dynamic metadata from the room's `name` and `description`.

---

## Code Rules

- TypeScript strict mode — no `any`, no `!` non-null assertions without an explanatory comment
- Prefer server components; only add `"use client"` when strictly needed (interactivity, hooks)
- Use `cn()` (clsx + tailwind-merge) from `lib/utils.ts` for all conditional class merging
- Use `next/image` for all images — always provide `alt`, `width`, `height`; use `priority` on hero images
- All API routes: wrap in try/catch, return typed JSON responses
- All forms: show loading spinner on submit, disable submit button while pending, show error messages on failure
- Never use inline styles — Tailwind classes only, with CSS variables for theme tokens
- No `console.log` in committed code

---

## Do Not Do

- Do not use purple, blue, or gray-dominant color schemes — this is an earthy green brand
- Do not use `rounded-full` or `rounded-2xl` on cards or buttons — use `rounded-sm`
- Do not use `font-bold` (700+) — brand is elegant, weights max at 600
- Do not use placeholder grays (`bg-gray-100`, `text-gray-500`) — use brand tokens
- Do not skip loading and error states in any form or data fetch
- Do not use the `any` TypeScript type
- Do not create client components unnecessarily — default to server components
- Do not hardcode secrets or API keys anywhere in source code
