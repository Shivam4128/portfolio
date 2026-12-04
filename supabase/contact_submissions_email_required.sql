-- Run this once if the table was created from the earlier schema version.
-- Existing rows with no email must be filled or removed before this migration.
alter table public.contact_submissions
    drop constraint if exists contact_submissions_email_or_phone;

alter table public.contact_submissions
    alter column email set not null;

alter table public.contact_submissions
    add constraint contact_submissions_email_format
    check (email ~ '^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$');

grant insert on table public.contact_submissions to anon, authenticated;
