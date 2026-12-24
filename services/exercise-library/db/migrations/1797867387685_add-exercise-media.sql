-- Up Migration
create table exercise_media (
    id integer generated always as identity primary key,
    exercise_type_slug varchar(50) not null
        references exercise_types(slug)
        on update cascade
        on delete cascade,
    type varchar(20) not null check (type in ('video')),
    object_key text not null unique check (length(trim(object_key)) > 0),
    sort_order integer not null default 0,
    created_at timestamptz not null default current_timestamp
);

create index exercise_media_exercise_type_idx
    on exercise_media (exercise_type_slug, sort_order);

-- Down Migration
drop table if exists exercise_media;
