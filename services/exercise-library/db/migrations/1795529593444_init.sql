-- Up Migration
create extension if not exists citext;

create table exercise_types (
    slug varchar(50) primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$')
);

create table exercise_type_translations (
    exercise_type_slug varchar(50) not null
        references exercise_types(slug)
        on update cascade
        on delete cascade,
    lang varchar(5) not null check (lang in ('ru', 'en')),
    name citext not null check (length(trim(name)) > 0 and length(trim(name)) < 100),

    primary key (exercise_type_slug, lang),
    unique (lang, name)
);

-- Down Migration
drop table if exists exercise_type_translations;
drop table if exists exercise_types;

