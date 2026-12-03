-- Up Migration
alter table users drop constraint users_name_check;

alter table users
  add constraint users_name_check
  check (name = btrim(name) and char_length(name) between 3 and 50);

-- Down Migration
alter table users drop constraint users_name_check;

alter table users
  add constraint users_name_check
  check (name = btrim(name) and char_length(name) between 1 and 50);
