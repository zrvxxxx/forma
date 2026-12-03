-- Up Migration
alter table workouts
  add column name varchar(40),
  add constraint workouts_name_not_blank
    check (name is null or name ~ '\S');

-- Down Migration
alter table workouts
  drop column if exists name;
