-- Inch Database Schema for Supabase
-- Run this in your Supabase SQL editor to set up the database

-- Users table is handled by Supabase Auth automatically

-- Routines table
create table if not exists routines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  note text,
  items jsonb not null default '[]',
  trigger jsonb,
  display_order int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Completions table
create table if not exists completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  routine_id uuid references routines(id) on delete cascade not null,
  completed_at timestamptz not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table routines enable row level security;
alter table completions enable row level security;

-- RLS Policies for routines
create policy "Users can view own routines"
  on routines for select
  using (auth.uid() = user_id);

create policy "Users can insert own routines"
  on routines for insert
  with check (auth.uid() = user_id);

create policy "Users can update own routines"
  on routines for update
  using (auth.uid() = user_id);

create policy "Users can delete own routines"
  on routines for delete
  using (auth.uid() = user_id);

-- RLS Policies for completions
create policy "Users can view own completions"
  on completions for select
  using (auth.uid() = user_id);

create policy "Users can insert own completions"
  on completions for insert
  with check (auth.uid() = user_id);

create policy "Users can update own completions"
  on completions for update
  using (auth.uid() = user_id);

create policy "Users can delete own completions"
  on completions for delete
  using (auth.uid() = user_id);

-- Create indexes for better query performance
create index if not exists routines_user_id_idx on routines(user_id);
create index if not exists routines_display_order_idx on routines(user_id, display_order);
create index if not exists completions_user_id_idx on completions(user_id);
create index if not exists completions_routine_id_idx on completions(routine_id);
create index if not exists completions_completed_at_idx on completions(completed_at);

-- Function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger to auto-update updated_at on routines
create trigger update_routines_updated_at
  before update on routines
  for each row
  execute function update_updated_at_column();
