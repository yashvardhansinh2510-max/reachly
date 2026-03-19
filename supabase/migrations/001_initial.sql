-- Profiles (extends auth.users)
create table profiles (
  id uuid references auth.users(id) primary key,
  email text not null,
  plan text not null default 'free',
  generation_count integer not null default 0,
  created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "Users read own profile"
  on profiles for select using (auth.uid() = id);
create policy "Users update own profile"
  on profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into profiles (id, email) values (new.id, new.email);
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Generations
create table generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  prospect_url text,
  prospect_name text,
  company text,
  subject text,
  email_body text,
  linkedin_dm text,
  followup text,
  type text default 'email',
  created_at timestamptz default now()
);
alter table generations enable row level security;
create policy "Users access own generations"
  on generations for all using (auth.uid() = user_id);

-- Sequences
create table sequences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  name text not null,
  steps jsonb not null default '[]',
  status text default 'draft',
  prospect_count integer default 0,
  created_at timestamptz default now()
);
alter table sequences enable row level security;
create policy "Users access own sequences"
  on sequences for all using (auth.uid() = user_id);

-- Sent emails
create table sent_emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  to_email text not null,
  prospect_name text,
  subject text,
  body text,
  sent_at timestamptz default now(),
  opened_at timestamptz,
  clicked_at timestamptz,
  replied_at timestamptz,
  status text default 'sent'
);
alter table sent_emails enable row level security;
create policy "Users access own sent emails"
  on sent_emails for all using (auth.uid() = user_id);
