insert into exercise_media (exercise_type_slug, type, object_key, sort_order) values
    ('wide-pull-up', 'video', 'exercises/wide-pull-up/video-v1.mp4', 0)
on conflict (object_key) do nothing;
