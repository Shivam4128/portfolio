create table if not exists public.contact_submissions (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    email text not null,
    contact_number text,
    note text not null,
    created_at timestamptz not null default now(),
    constraint contact_submissions_email_format check (email ~ '^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$')
);

alter table public.contact_submissions enable row level security;

grant insert on table public.contact_submissions to anon, authenticated;

drop policy if exists "Anyone can submit contact messages" on public.contact_submissions;
create policy "Anyone can submit contact messages"
on public.contact_submissions
for insert
to anon, authenticated
with check (true);
