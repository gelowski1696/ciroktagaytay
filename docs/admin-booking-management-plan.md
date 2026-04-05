# Admin Booking Management Plan

## Purpose

This document defines the next feature set for **internal booking management** at Cirok Tagaytay.

The booking transaction is handled internally, so the website should support:

- guest booking requests from the public site
- management review and confirmation of those requests
- a clear booking record system for the team
- visible unavailable dates in the booking calendar before guests submit a request

This is a planning file only. It does not implement the feature yet.

---

## Current State

The existing system already supports:

- public booking form at `/booking`
- package-based booking requests
- `pending` booking inserts into Supabase
- email notifications through Resend
- availability check for a selected range through `GET /api/availability`

Current gaps:

- no admin login or protected admin route
- no internal booking dashboard
- no booking confirmation UI
- no admin notes or action history
- no calendar UI that shows blocked dates while the guest is choosing dates
- availability endpoint only returns a boolean for a full range, not date-level booking data

---

## Goals

### Main Business Goal

Allow the resort team to manage bookings internally from the website instead of relying only on email or manual tracking.

### Functional Goals

- show all booking requests in an internal admin page
- allow management to confirm or cancel a booking
- keep a clean booking record with status and timestamps
- show unavailable dates in the public booking flow
- keep the current public booking request flow intact

---

## Recommended Status Rules

Use the following meaning for booking statuses:

- `pending`: guest submitted a request, but management has not confirmed it yet
- `confirmed`: management approved the booking and the dates are now blocked
- `cancelled`: booking was rejected, expired, or cancelled

### Availability Rule Recommendation

For the public calendar, **only `confirmed` bookings should hard-block dates**.

Reason:

- the client rule is "first to pay, first confirmed"
- a `pending` request should not permanently lock dates for the next guest
- management can still see `pending` requests inside the admin dashboard

Optional future enhancement:

- show pending requests in the admin calendar as soft holds
- add an expiration workflow for pending requests

---

## Recommended Admin Scope

### Admin Routes

Create a protected admin area with these routes:

- `/admin`
- `/admin/login`
- `/admin/bookings`
- `/admin/bookings/[id]`

### Admin Capabilities

- view all booking requests
- filter by status
- search by guest name, email, phone, or reference number
- filter by package
- filter by check-in month or date range
- open a booking detail view
- confirm a booking
- cancel a booking
- add internal notes
- view booking timestamps and action history

### Admin Dashboard Table Columns

- reference number
- guest name
- package
- check-in
- check-out
- guests
- total price
- status
- created date
- last updated date

---

## Authentication Recommendation

### Preferred Approach

Use **Supabase Auth** for admin access.

Recommended flow:

- create admin users in Supabase Auth
- restrict `/admin` routes to authenticated admin users only
- keep public site routes open
- store or validate an allowlist of admin email addresses

### Why This Is Recommended

- safer than a hardcoded shared password
- works well with Supabase already being part of the project
- gives a clean path for multiple managers later

### MVP Fallback

If a faster internal-only version is needed first:

- use a simple login form with env-based credentials
- protect admin routes with signed cookies/session checks

This fallback is faster, but not the preferred long-term setup.

---

## Database Changes

The current `bookings` table is enough for basic capture, but not enough for internal management history.

### Add Fields To `bookings`

Recommended new columns:

- `updated_at timestamptz default now()`
- `admin_notes text`
- `confirmed_at timestamptz`
- `confirmed_by text`
- `cancelled_at timestamptz`
- `cancelled_by text`

### Recommended Audit Table

Add a separate `booking_history` table to keep an action log.

Suggested shape:

```sql
create table booking_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references bookings(id) on delete cascade,
  action text not null,
  from_status text,
  to_status text,
  note text,
  actor text,
  created_at timestamptz default now()
);
```

### Why The History Table Matters

- management needs records
- a single `status` field is not enough to explain what happened over time
- action history supports audits, follow-up, and internal coordination

---

## API Work

### Existing Endpoint To Keep

Keep `POST /api/bookings` for guest submissions.

Recommended updates later:

- continue creating records as `pending`
- save additional metadata fields when admin features are added

### Existing Availability Endpoint To Expand

Current:

- `GET /api/availability?package=...&checkin=...&checkout=...`
- returns only `{ available: boolean }`

Needed expansion:

- still support range validation for submit-time checks
- add date-level booking data for the calendar UI

### Recommended New Admin APIs

- `GET /api/admin/bookings`
- `GET /api/admin/bookings/[id]`
- `PATCH /api/admin/bookings/[id]`

### Recommended Availability Calendar API

Either expand the current endpoint or create a second one:

- `GET /api/availability/calendar?package=...&month=YYYY-MM`

Recommended response:

```ts
{
  unavailableDates: string[],
  blockedRanges: Array<{
    checkin: string,
    checkout: string,
    status: "confirmed"
  }>
}
```

For the public booking flow, the response should only include dates from `confirmed` bookings.

### `PATCH /api/admin/bookings/[id]` Actions

Supported actions:

- confirm booking
- cancel booking
- update admin notes

Suggested request body:

```ts
{
  action: "confirm" | "cancel" | "update-notes",
  note?: string
}
```

---

## Frontend Work

## 1. Admin Area

Add a new admin UI area with a simple resort-style dashboard.

### Proposed Files

- `app/admin/layout.tsx`
- `app/admin/login/page.tsx`
- `app/admin/bookings/page.tsx`
- `app/admin/bookings/[id]/page.tsx`
- `components/admin/AdminSidebar.tsx`
- `components/admin/BookingTable.tsx`
- `components/admin/BookingFilters.tsx`
- `components/admin/BookingStatusBadge.tsx`
- `components/admin/BookingTimeline.tsx`
- `components/admin/BookingNotesForm.tsx`

### Admin UX Requirements

- pending bookings should be easy to identify
- confirm and cancel actions must be obvious
- every status change should show feedback
- notes should be visible in the booking detail page
- records should remain readable on mobile and desktop

## 2. Public Booking Calendar

The current `DatePicker` uses native `<input type="date">`, which cannot properly show booked dates in a branded way.

### Recommended Change

Replace the native date input with a calendar component that supports:

- disabled dates
- highlighted unavailable dates
- legends
- check-in and check-out flow
- mobile usability

### Suggested Library

Use `react-day-picker`.

Reason:

- good support for range selection
- easy disabled-date handling
- works well with Next.js and custom styling

### Public Calendar Requirements

- when a package is selected, fetch unavailable dates
- disable confirmed booked dates
- show a small legend like:
  - available
  - selected
  - booked
- prevent selecting a range that overlaps blocked dates
- still run a final server-side availability check before booking submission

### Booking Page UX Rule

If a guest selects a blocked date or overlapping range:

- show an inline error
- keep the form values visible
- do not clear the whole form

---

## Data And Type Updates

Update shared types to support admin features.

### Proposed Type Additions

- `AdminBookingRecord`
- `BookingHistoryItem`
- `AdminBookingFilter`
- expanded `AvailabilityResponse`

### Existing Types Likely To Change

- `BookingStatus`
- `BookingRecord`
- `AvailabilityResponse`

---

## Recommended Implementation Phases

## Phase 1: Data And Security

- add new booking columns
- add `booking_history` table
- add admin authentication
- protect `/admin` routes

## Phase 2: Admin Booking Dashboard

- build `/admin/bookings`
- load booking list from Supabase
- add filters and search
- add booking detail page

## Phase 3: Admin Actions

- confirm booking
- cancel booking
- update notes
- write action history entries

## Phase 4: Availability Calendar Upgrade

- add unavailable-date API
- replace native date inputs with calendar UI
- block confirmed dates in public booking flow
- preserve submit-time validation

## Phase 5: QA And Rollout

- test pending to confirmed flow
- test cancelled bookings becoming available again
- test overlapping date protection
- test mobile booking calendar
- test admin-only route protection

---

## Acceptance Criteria

This work is complete when:

- management can log in to an admin area
- management can view all booking requests
- management can confirm or cancel a booking
- booking records include timestamps and notes
- status changes are recorded in booking history
- guests can see unavailable dates while choosing dates
- confirmed bookings are blocked from new guest selections
- final server-side validation still prevents race-condition overlaps

---

## Open Questions

These should be confirmed before implementation starts:

- should `pending` requests appear as unavailable to guests, or only `confirmed` bookings?
- does the team want payment tracking now, or only booking confirmation?
- should admins be able to edit guest details after submission?
- should the admin area support CSV export?
- should `/admin/bookings/[id]` be a full page or a drawer/modal from the table?

---

## Recommended Next Step

Start with **Phase 1 and Phase 2** together:

1. add the admin route structure
2. protect it with admin authentication
3. load real booking records into `/admin/bookings`

After that, move to booking confirmation actions and the calendar upgrade.
