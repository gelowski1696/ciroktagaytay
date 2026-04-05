alter table bookings
  add column if not exists updated_at timestamptz default now(),
  add column if not exists admin_notes text,
  add column if not exists confirmed_at timestamptz,
  add column if not exists confirmed_by text,
  add column if not exists cancelled_at timestamptz,
  add column if not exists cancelled_by text;

update bookings
set updated_at = coalesce(updated_at, created_at, now());

create table if not exists booking_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references bookings(id) on delete cascade,
  action text not null,
  from_status text,
  to_status text,
  note text,
  actor text,
  created_at timestamptz default now()
);
