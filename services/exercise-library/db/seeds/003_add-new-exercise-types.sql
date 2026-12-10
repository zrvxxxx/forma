insert into exercise_types (slug) values
    ('kettlebell-bent-over-row'),
    ('kettlebell-two-hand-biceps-curl'),
    ('dumbbell-lateral-raise'),
    ('kettlebell-sumo-deadlift'),
    ('weighted-medium-pull-up'),
    ('weighted-dip'),
    ('dumbbell-bent-over-reverse-fly'),
    ('chin-up'),
    ('decline-push-up'),
    ('calf-raise'),
    ('kettlebell-overhead-press')
on conflict (slug) do nothing;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('kettlebell-bent-over-row',         'ru', 'Тяга гири в наклоне'),
    ('kettlebell-two-hand-biceps-curl',  'ru', 'Сгибания на бицепс с гирей двумя руками'),
    ('dumbbell-lateral-raise',           'ru', 'Боковые махи с гантелями'),
    ('kettlebell-sumo-deadlift',         'ru', 'Сумо-тяга с гирей'),
    ('weighted-medium-pull-up',          'ru', 'Подтягивания с жилетом, средний хват'),
    ('weighted-dip',                     'ru', 'Брусья с жилетом'),
    ('dumbbell-bent-over-reverse-fly',   'ru', 'Разведения в наклоне с гантелями'),
    ('chin-up',                          'ru', 'Подтягивания обратным хватом'),
    ('decline-push-up',                  'ru', 'Отжимания с ногами на возвышении'),
    ('calf-raise',                       'ru', 'Подъёмы на носки'),
    ('kettlebell-overhead-press',        'ru', 'Жим гири стоя')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('kettlebell-bent-over-row',         'en', 'Kettlebell bent-over row'),
    ('kettlebell-two-hand-biceps-curl',  'en', 'Two-handed kettlebell biceps curl'),
    ('dumbbell-lateral-raise',           'en', 'Dumbbell lateral raise'),
    ('kettlebell-sumo-deadlift',         'en', 'Kettlebell sumo deadlift'),
    ('weighted-medium-pull-up',          'en', 'Weighted medium-grip pull-up'),
    ('weighted-dip',                     'en', 'Weighted dip'),
    ('dumbbell-bent-over-reverse-fly',   'en', 'Dumbbell bent-over reverse fly'),
    ('chin-up',                          'en', 'Chin-up'),
    ('decline-push-up',                  'en', 'Decline push-up'),
    ('calf-raise',                       'en', 'Calf raise'),
    ('kettlebell-overhead-press',        'en', 'Kettlebell overhead press')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;
