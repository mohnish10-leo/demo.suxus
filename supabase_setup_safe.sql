-- Safe Supabase Setup Script (can be run multiple times)

-- Create profiles table (extends auth.users)
create table if not exists profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table profiles enable row level security;

-- Drop existing policies if they exist, then recreate
drop policy if exists "Public profiles are viewable by everyone." on profiles;
create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

drop policy if exists "Users can insert their own profile." on profiles;
create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

drop policy if exists "Users can update own profile." on profiles;
create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create reports table
create table if not exists reports (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users, -- Made optional for guests
  input_text text not null,
  feature_description text,
  status text check (status in ('draft', 'paid', 'generated')) default 'draft',
  payment_id text,
  generated_output text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for reports
alter table reports enable row level security;

drop policy if exists "Users can view own reports." on reports;
create policy "Users can view own reports."
  on reports for select
  using ( auth.uid() = user_id or user_id is null ); -- Allow guest viewing if no user_id

drop policy if exists "Public can insert reports." on reports;
create policy "Public can insert reports."
  on reports for insert
  with check ( true ); -- Allow anyone to start a generation

drop policy if exists "System/Users can update reports." on reports;
create policy "System/Users can update reports."
  on reports for update
  using ( auth.uid() = user_id or user_id is null );

-- Create payments table
create table if not exists payments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users, -- Made optional for guests
  razorpay_payment_id text not null,
  razorpay_order_id text,
  amount numeric not null,
  status text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for payments
alter table payments enable row level security;

drop policy if exists "Users can view own payments." on payments;
create policy "Users can view own payments."
  on payments for select
  using ( auth.uid() = user_id or user_id is null );

drop policy if exists "Public can insert payments." on payments;
create policy "Public can insert payments."
  on payments for insert
  with check ( true );
