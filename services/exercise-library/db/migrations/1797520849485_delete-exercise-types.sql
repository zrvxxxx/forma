-- Up Migration
delete from exercise_types
    where slug in ('weighted-medium-pull-up', 'weighted-dip');

-- Down Migration
insert into exercise_types (slug) values
    ('weighted-medium-pull-up'),
    ('weighted-dip')
on conflict (slug) do nothing;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('weighted-medium-pull-up', 'ru', 'Подтягивания с жилетом, средний хват'),
    ('weighted-dip',            'ru', 'Брусья с жилетом'),
    ('weighted-medium-pull-up', 'en', 'Weighted medium-grip pull-up'),
    ('weighted-dip',            'en', 'Weighted dip')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;
