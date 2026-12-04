-- Run this only if you already added the max_length column from the previous migration.
alter table public.phone_country_codes
    drop column if exists max_length;
