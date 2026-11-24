-- Up Migration
create extension if not exists citext;

create table users (
  id            uuid primary key default gen_random_uuid(),
  name          citext not null unique
                check (name = btrim(name) and char_length(name) between 1 and 50),
  password text not null,
  created_at    timestamptz not null default current_timestamp
);

create table workouts (
  id           uuid primary key default gen_random_uuid(),
  owner_id     uuid not null references users(id) on delete cascade,
  review       varchar(500) check (review is null or length(trim(review)) > 0),
  next_note    varchar(500) check (next_note is null or length(trim(next_note)) > 0),
  performed_on date not null,
  created_at   timestamptz not null default current_timestamp
);

create index workouts_owner_performed_id_idx
  on workouts (owner_id, performed_on, id);

create table exercises (
  id         uuid primary key default gen_random_uuid(),
  workout_id uuid not null references workouts(id) on delete cascade,
  slug       VARCHAR(50) not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  rest_type  varchar(50) not null check (rest_type in ('base', 'custom')),
  rest_time  smallint check (rest_time is null or rest_time between 0 and 3599),
  position   smallint not null,

  unique (workout_id, position),
  unique (id, rest_type),

  check (
    (rest_type = 'base'   and rest_time is not null) or
    (rest_type = 'custom' and rest_time is null)
  )
);

create table sets (
  id                 uuid primary key default gen_random_uuid(),
  exercise_id        uuid not null,
  exercise_rest_type varchar(50) not null,
  weight             numeric(7, 2) check (weight is null or weight >= 0),
  repetitions        smallint not null check (repetitions > 0),
  rest_time          smallint check (rest_time is null or rest_time between 0 and 3599),
  position           smallint not null,

  foreign key (exercise_id, exercise_rest_type)
    references exercises (id, rest_type) on delete cascade,

  unique (exercise_id, position),

  check (
    (exercise_rest_type = 'custom' and rest_time is not null) or
    (exercise_rest_type = 'base'   and rest_time is null)
  )
);

-- Down Migration
drop table if exists sets;
drop table if exists exercises;
drop table if exists workouts;
drop table if exists users;
