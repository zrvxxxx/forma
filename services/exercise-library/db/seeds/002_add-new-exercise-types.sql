insert into exercise_types (slug) values
    ('goblet-squat'),
    ('kettlebell-romanian-deadlift'),
    ('dead-hang'),
    ('hand-gripper'),
    ('kettlebell-swing'),
    ('crunch'),
    ('plank'),
    ('jump-rope')
on conflict (slug) do nothing;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('goblet-squat',                  'ru', 'Гоблет-приседания'),
    ('kettlebell-romanian-deadlift',  'ru', 'Румынская тяга гирей'),
    ('dead-hang',                     'ru', 'Вис на турнике'),
    ('hand-gripper',                  'ru', 'Сжимание эспандера'),
    ('kettlebell-swing',              'ru', 'Махи гирей'),
    ('crunch',                        'ru', 'Скручивания'),
    ('plank',                         'ru', 'Планка'),
    ('jump-rope',                     'ru', 'Прыжки на скакалке')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('goblet-squat',                  'en', 'Goblet squat'),
    ('kettlebell-romanian-deadlift',  'en', 'Kettlebell Romanian deadlift'),
    ('dead-hang',                     'en', 'Dead hang'),
    ('hand-gripper',                  'en', 'Hand gripper squeeze'),
    ('kettlebell-swing',              'en', 'Kettlebell swing'),
    ('crunch',                        'en', 'Crunch'),
    ('plank',                         'en', 'Plank'),
    ('jump-rope',                     'en', 'Jump rope')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;
