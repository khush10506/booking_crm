-- Run this in the Supabase SQL editor (Project → SQL → New query).
-- Creates all tables for BookFlow. Uses pgcrypto for UUIDs.

create extension if not exists pgcrypto;

-- USERS (our own auth — we are NOT using Supabase Auth here, to keep JWT flow as in the original spec)
create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  password text,                -- bcrypt hash; null for Google-only accounts
  role text not null default 'user' check (role in ('user','admin','support')),
  profile_image text default '',
  phone text default '',
  google_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- APPOINTMENTS
create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  name text,
  email text,
  phone text,
  category text not null check (category in ('medical','career','technical','fitness','tutoring')),
  mode text not null check (mode in ('online','offline')),
  date text not null,
  time text not null,
  notes text,
  meet_link text default '',
  calendar_event_id text default '',
  fee integer not null,
  status text not null default 'pending' check (status in ('pending','confirmed','completed','cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists appointments_user_idx on appointments(user_id);

-- PAYMENTS
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  appointment_id uuid not null references appointments(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  amount integer not null,
  currency text not null default 'INR',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','failed','refunded')),
  created_at timestamptz not null default now()
);
create index if not exists payments_user_idx on payments(user_id);
create index if not exists payments_order_idx on payments(razorpay_order_id);

-- TICKETS
create table if not exists tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  subject text not null,
  issue text not null,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  status text not null default 'open' check (status in ('open','in_progress','resolved','closed')),
  assigned_to uuid references users(id),
  screenshot text,
  responses jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- NOTIFICATIONS
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'system' check (type in ('booking','payment','ticket','system')),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on notifications(user_id, read);

-- Google OAuth refresh token storage (per-user). Run this as well if you ran the schema earlier.
alter table users add column if not exists google_refresh_token text;
