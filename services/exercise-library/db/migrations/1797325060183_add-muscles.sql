-- Up Migration
create type muscle_role as enum (
    'agonist',
    'synergist',
    'stabilizer',
    'antagonist'
);

create table muscles (
    slug varchar(50) primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table muscle_translations (
    muscle_slug varchar(50) not null
        references muscles(slug)
        on update cascade
        on delete cascade,
    lang varchar(5) not null check (lang in ('ru', 'en')),
    name citext not null check (length(trim(name)) > 0 and length(trim(name)) < 100),

    primary key (muscle_slug, lang),
    unique (lang, name)
);

create table exercise_type_muscles (
    exercise_type_slug varchar(50) not null
        references exercise_types(slug)
        on update cascade
        on delete cascade,
    muscle_slug varchar(50) not null
        references muscles(slug)
        on update cascade
        on delete restrict,
    role muscle_role not null,

    primary key (exercise_type_slug, muscle_slug)
);

create index exercise_type_muscles_muscle_idx
    on exercise_type_muscles (muscle_slug, role, exercise_type_slug);

-- Down Migration
drop table if exists exercise_type_muscles;
drop table if exists muscle_translations;
drop table if exists muscles;
drop type if exists muscle_role;
