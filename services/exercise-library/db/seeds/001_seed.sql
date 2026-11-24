insert into exercise_types (slug) values
    ('wide-pull-up'),
    ('medium-pull-up'),
    ('wide-push-up'),
    ('medium-push-up'),
    ('military-push-up'),
    ('diamond-push-up'),
    ('squat'),
    ('forward-lean-dip'),
    ('upright-dip')
on conflict (slug) do nothing;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('wide-pull-up',      'ru', 'Широкие подтягивания'),
    ('medium-pull-up',    'ru', 'Средние подтягивания'),
    ('wide-push-up',      'ru', 'Широкие отжимания'),
    ('medium-push-up',    'ru', 'Средние отжимания'),
    ('military-push-up',  'ru', 'Армейские отжимания'),
    ('diamond-push-up',   'ru', 'Алмазные отжимания'),
    ('squat',             'ru', 'Приседания'),
    ('forward-lean-dip',  'ru', 'Брусья с наклоном вперёд'),
    ('upright-dip',       'ru', 'Брусья без наклона')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;

insert into exercise_type_translations (exercise_type_slug, lang, name) values
    ('wide-pull-up',      'en', 'Wide pull-up'),
    ('medium-pull-up',    'en', 'Medium pull-up'),
    ('wide-push-up',      'en', 'Wide push-up'),
    ('medium-push-up',    'en', 'Medium push-up'),
    ('military-push-up',  'en', 'Military push-up'),
    ('diamond-push-up',   'en', 'Diamond push-up'),
    ('squat',             'en', 'Squat'),
    ('forward-lean-dip',  'en', 'Forward-lean dip'),
    ('upright-dip',       'en', 'Upright dip')
on conflict (exercise_type_slug, lang) do update set name = excluded.name;

