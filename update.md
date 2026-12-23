# Обновления проекта forma

Список изменений, улучшений и новых структур, появившихся в проекте после последнего обновления `README.md` и `docs/` (11.12.2026).

## Новые структуры

- Frontend-маршруты: `/exercises`, `/exercises/[slug]`, `/workouts/[id]`.
- Frontend-страницы: `exercisePage`, `exercisesPage`, `workoutInfoPage`.
- Frontend-виджеты: `exercisesList`, `exerciseOverview`, `exerciseMuscles`, `exerciseGroupDistribution`, `exerciseRoleDistribution`.
- Frontend-сущности и UI:
  - `entities/exercise/ui/exerciseCard`;
  - `entities/exercise/model/useExerciseQuery.ts`;
  - `entities/exercise/model/useExercisesWithGroupsQuery.ts`;
  - `entities/exercise/model/muscleDistribution.ts`;
  - `entities/exercise/lib/muscleRoleStyles.ts`;
  - `shared/ui/exerciseMedia`.
- Новые модели/DTO на backend: `services/api/src/modules/exercises/dto/get-exercise.ts`, `services/api/src/modules/workouts/dto/get-workout.ts`, `services/exercise-library/src/modules/exercises/dto/getInfo.ts`.
- Модуль `services/exercise-library/src/modules/translations` заменён на `services/exercise-library/src/modules/exercises`.
- Новые миграции exercise-library: `add-muscles`, `delete-exercise-types`, `add-exercise-media`.
- Новые сиды exercise-library: `004_add-muscles`, `005_exercise-type-muscles`, `006_add-wide-pull-up-media`.

## Frontend: изменения и улучшения

- Добавлен справочник упражнений со списком упражнений и переходом на карточку упражнения.
- Добавлена страница упражнения с:
  - видео упражнения;
  - основной группой мышц и количеством задействованных мышц;
  - распределением нагрузки по группам мышц;
  - распределением мышц по ролям (`agonist`, `synergist`, `stabilizer`, `antagonist`);
  - полным списком мышц, сгруппированным по ролям;
  - локализацией RU/EN.
- Добавлена детальная страница тренировки `/workouts/[id]` с:
  - датой, количеством упражнений и подходов;
  - суммарным временем отдыха;
  - списком упражнений и подходов;
  - радарным графиком нагрузки на группы мышц;
  - кнопкой удаления тренировки.
- Карточка тренировки в истории теперь является ссылкой на детальную страницу `/workouts/[id]` вместо открытия модального окна.
- В статистике упражнения добавлены:
  - фильтр по названию тренировки;
  - фильтр по дням недели;
  - сброс выбранного периода при изменении фильтров;
  - пустое состояние, если после фильтрации осталось меньше 5 тренировочных дней;
  - название тренировки в данных истории упражнения.
- В навигацию добавлен переход к разделу упражнений.
- Добавлены/обновлены переводы RU/EN для упражнений, детальной тренировки, статистики и навигации.
- API-клиент упражнений поддерживает `include=groups` и получение упражнения по `slug`.
- API-клиент тренировок разделён на получение списка и получение тренировки по `id`.
- Улучшено кэширование запросов упражнений: ключ учитывает локаль, время жизни кэша уменьшено до 5 минут.
- `DeleteWorkout` сделан клиентским компонентом.
- В `ExerciseAddModal` добавлен безопасный fallback на `slug`, если название упражнения не найдено.
- Актуализированы типы упражнений и тренировок под новые ответы API.

## Backend API: изменения и улучшения

- Добавлен эндпоинт `GET /exercises/:slug?lang=ru|en` для получения детальной информации об упражнении.
- `GET /exercises?lang=` теперь возвращает переведённые названия упражнений и поддерживает `include=groups`.
- `GET /exercises?lang=&include=groups` возвращает упражнения с группами мышц и ролями: `slug`, `name`, `group`, `role`.
- Добавлен эндпоинт `GET /workouts/:id?lang=ru|en` для получения тренировки пользователя по `id`.
- `GET /workouts` теперь сохраняет в ответе `name`, `review`, `nextNote` и данные упражнений.
- История упражнения перенесена с `GET /workouts/exercises?slug=` на `GET /workouts/exercises/:slug`.
- Ответ истории упражнения дополнен `slug` и названием тренировки `name`.
- Детальная тренировка обогащается названиями упражнений и группами мышц с ролями.
- Обновлены ключи кэша упражнений с учётом языка, `include` и `slug`.
- Усилена безопасность аутентификации:
  - rate limit для регистрации — 5 запросов в час;
  - rate limit для входа — 10 запросов в минуту;
  - для несуществующего пользователя выполняется проверка пароля по dummy-хешу для снижения timing-утечки.
- Cookie сессии в development теперь использует `sameSite: 'lax'`, в production остаётся `sameSite: 'none'`.

## exercise-library и база данных

- Модуль `translations` объединён с модулем `exercises`; старые маршруты `/api/v1/translations` удалены.
- `GET /api/v1/exercises` поддерживает `lang` и `include=groups`.
- Добавлен `GET /api/v1/exercises/:slug` с названием, мышцами, группами, ролями и медиа.
- Для неизвестного `slug` возвращается `404 NotFoundException`.
- В ответе упражнения формируется `videoUrl` на основе `MEDIA_URL` и ключа объекта из `exercise_media`.
- Добавлены таблицы и типы для мышц:
  - `muscle_role`;
  - `muscle_groups`;
  - `muscle_group_translations`;
  - `muscles`;
  - `muscle_translations`;
  - `exercise_type_muscles`;
  - `exercise_media`.
- Добавлены сиды с группами мышц, мышцами, переводами, связями упражнение–мышца–роль и видео для `wide-pull-up`.
- Удалены дублирующиеся типы упражнений `weighted-medium-pull-up` и `weighted-dip`.
- Добавлен интеграционный тест для маршрутов упражнений.

## Тесты и качество

- Frontend: добавлено и расширено покрытие тестами страниц, виджетов, сущностей, фич, маршрутов приложения, layout, API-хуков и графиков.
- Frontend coverage: ~98.5% statements/lines, ~93.3% branches, ~97.6% functions.
- `services/api`: актуализированы unit-тесты под новые методы и DTO, добавлены проверки детальной тренировки, групп мышц, `getInfo`-сценариев и ошибок `404`.
- `services/api`: исправлены интеграционные URL под новые маршруты `/workouts/exercises/:slug`.
- `services/exercise-library`: добавлены/расширены unit- и интеграционные тесты для `get`, `getWithGroups`, `getInfo`, `existsBySlug` и обработки отсутствующего упражнения.
- Обновлены E2E-сценарии истории тренировок под новую навигацию и отображение.
- Исправлены устаревшие моки, форматирование и проверки TypeScript/ESLint в затронутых проектах.

## Примечание

`README.md` и `docs/` пока описывают состояние до перечисленных изменений, в частности старый маршрут `GET /workouts/exercises?slug=` и модуль `translations`. Актуальные изменения отражены в этом файле.
