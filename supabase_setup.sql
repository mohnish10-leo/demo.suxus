-- Create profiles table (extends auth.users)
create table profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create reports table
create table reports (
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

create policy "Users can view own reports."
  on reports for select
  using ( auth.uid() = user_id or user_id is null ); -- Allow guest viewing if no user_id

create policy "Public can insert reports."
  on reports for insert
  with check ( true ); -- Allow anyone to start a generation

create policy "System/Users can update reports."
  on reports for update
  using ( auth.uid() = user_id or user_id is null );

-- Create payments table
create table payments (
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

create policy "Users can view own payments."
  on payments for select
  using ( auth.uid() = user_id or user_id is null );

create policy "Public can insert payments."
  on payments for insert
  with check ( true );
