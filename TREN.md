# TREN — журнал изменений forma

Документ фиксирует изменения, внесённые в проект 8–10 декабря 2026 года. Существующий `README.md` намеренно не изменялся.

Основные направления изменений:

- полноценная страница статистики;
- календарь активности и график прогресса упражнений;
- обновлённая история тренировок;
- удаление тренировки;
- проверка даты тренировки;
- расширенная обработка ошибок API и i18n;
- новые типы упражнений в справочнике;
- новые и обновлённые тесты.

---

## 1. Страница Statistics

Страница статистики собрана из двух независимых виджетов:

- `ActivityCalendar` — активность по дням;
- `ExerciseProgress` — выбор упражнения и график прогресса.

Файлы:

- `frontend/src/_pages/statisticsPage/ui/StatisticsPage.tsx`
- `frontend/src/_pages/statisticsPage/ui/StatisticsPage.module.scss`
- `frontend/src/widgets/activityCalendar/`
- `frontend/src/widgets/exerciseProgress/`

Страница использует общий `Container` шириной `860px`, `Header` с возвратом на главную, `ambient-glow` и адаптивные отступы между виджетами.

В `HomeNavigation` добавлена ссылка на `/statistics`. Для неавторизованного пользователя ссылка ведёт на `/sign-in` с `redirectTo=/statistics`.

---

## 2. ActivityCalendar

Файлы:

- `frontend/src/widgets/activityCalendar/ui/ActivityCalendar.tsx`
- `frontend/src/widgets/activityCalendar/ui/ActivityCalendar.module.scss`
- `frontend/src/widgets/activityCalendar/model/useMyWorkoutDatesQuery.ts`

Возможности:

- загрузка дат тренировок через `GET /workouts/dates`;
- группировка дат по годам;
- переключатель годов;
- по умолчанию выбирается последний год с тренировками;
- активный год отображается через `aria-pressed`;
- для выбранного года строятся данные календаря;
- дни с тренировками имеют `count: 5`, `level: 1`;
- в данные добавляются первый и последний день года, чтобы календарь отображал полный год;
- тёмная тема: `['#1b1b1b', '#8b5cf6']`;
- светлая тема: `['#ebedf0', '#8b5cf6']`;
- локализованные месяцы, дни недели и подписи легенды;
- отображаются только `mon`, `wed`, `fri`;
- неделя начинается с понедельника (`weekStart={1}`).

Метрики:

- всего активных дней;
- количество тренировок за выбранный год;
- среднее количество тренировок в неделю (`Math.round(yearWorkouts / 52)`);
- отдельный badge с количеством активных дней.

Адаптивность календаря:

- размер и отступ блоков пересчитываются через `ResizeObserver`;
- `blockMargin`: `0`, `1`, `2` или `3` в зависимости от ширины;
- `blockSize`: от `3` до `11`;
- горизонтальный скролл календаря скрыт;
- на узких экранах скрывается каждый второй месяц в легенде, на `sm` и выше возвращается;
- при отсутствии `ResizeObserver` используется однократный расчёт.

Состояния:

- во время загрузки отображается заголовок, `LoadingSpinner` и текст загрузки;
- при отсутствии данных виджет не рендерится.

---

## 3. ExerciseSelect

Файлы:

- `frontend/src/widgets/exerciseProgress/ui/parts/ExerciseSelect.tsx`
- `frontend/src/widgets/exerciseProgress/ui/parts/ExerciseSelect.module.scss`
- `frontend/src/widgets/exerciseProgress/model/useMyExercisesQuery.ts`

Возможности:

- загрузка доступных пользователю упражнений через `GET /users/me/exercises?lang=<locale>`;
- query key учитывает локаль: `['exercises', 'me', locale]`;
- `staleTime` и `gcTime` — 5 минут;
- badge с количеством упражнений;
- нативный `select` с доступной подписью;
- опция «Не выбрано»;
- во время загрузки отображается `LoadingSpinner` и текст загрузки;
- при отсутствии данных виджет не рендерится.

Выбранный slug передаётся в `ExerciseStatsChart`.

---

## 4. ExerciseStatsChart

Файлы:

- `frontend/src/widgets/exerciseProgress/ui/parts/ExerciseStatsChart.tsx`
- `frontend/src/widgets/exerciseProgress/ui/parts/ExerciseStatsChart.module.scss`
- `frontend/src/widgets/exerciseProgress/model/exerciseChartData.ts`
- `frontend/src/widgets/exerciseProgress/model/useMyExerciseHistoryQuery.ts`

### 4.1. Загрузка истории

История упражнения загружается через:

```text
GET /workouts/exercises?slug=<exerciseSlug>
```

Query key: `['exercise', 'me', exerciseSlug]`.

Если slug не выбран, запрос не выполняется (`skipToken`). `staleTime` и `gcTime` — 5 минут.

### 4.2. Минимальные требования

- для графика нужно минимум `5` разных дней с упражнением;
- если упражнение не выбрано — показывается пустое состояние;
- если данных меньше пяти дней — показывается состояние «недостаточно данных».

### 4.3. Периоды

Доступные периоды:

- месяц — 30 дней;
- полгода — 183 дня;
- год — 365 дней.

Минимум дней для периода:

- месяц — 5;
- полгода — 31;
- год — 184.

Период по умолчанию выбирается автоматически:

- 184+ дней — год;
- 31–183 дня — полгода;
- 5–30 дней — месяц.

Если для выбранного периода недостаточно данных, вместо графика показывается отдельное сообщение.

### 4.4. Серии

Поддерживаются четыре серии:

- повторения;
- средний вес;
- эффективность;
- затраченное время.

Серия веса скрывается для упражнений без веса. Серия повторений скрывается, если повторений нет. Эффективность доступна при наличии веса или повторений. Время отображается всегда.

Легенда работает как переключатель серий:

- кнопки с `aria-pressed`;
- скрытая серия визуально приглушается и зачёркивается;
- при наведении или фокусе показывается описание серии.

### 4.5. Расчёт данных

Для каждой сессии:

- суммарные повторения;
- суммарный вес;
- общий объём `weight × repetitions`;
- средний вес:
  - `totalVolume / totalRepetitions`, если есть повторения;
  - `totalWeight / sets.length`, если повторений нет;
- время отдыха:
  - для `base`: `restTime × количество подходов`;
  - для `custom`: сумма `restTime` всех подходов;
- время выполнения: время отдыха + `3 секунды × повторения`;
- эффективность: `effort / timeSpentSeconds`, где `effort` — объём или повторения;
- эффективность нормализуется к `100%` относительно максимума в выборке;
- время переводится в минуты с округлением до одного знака.

### 4.6. Оформление графика

- `LineChart` с `type="monotone"`;
- ось X показывает даты в формате `dd.mm`;
- ось повторений — слева;
- ось веса — справа;
- оси эффективности и времени скрыты, но используются для масштаба;
- максимумы осей рассчитываются с запасом;
- кастомный tooltip и сетка оформлены через CSS-переменные;
- высота графика: `300px`, на `md` — `360px`;
- горизонтальный скролл и scrollbar скрыты;
- метрики: количество сессий, лучший вес, средняя эффективность;
- метрики скрываются, если соответствующая серия недоступна;
- заголовок — название упражнения из библиотеки, при отсутствии — slug.

### 4.7. Состояния

- загрузка библиотеки или истории — placeholder со спиннером и `role="status"`;
- нет выбранного упражнения — пустой placeholder;
- недостаточно данных — placeholder с объяснением;
- нет данных за выбранный период — отдельное сообщение;
- период недоступен — сообщение с минимальным количеством дней.

---

## 5. Общий LoadingSpinner

Добавлен переиспользуемый компонент:

- `frontend/src/shared/ui/loadingSpinner/LoadingSpinner.tsx`
- `frontend/src/shared/ui/loadingSpinner/LoadingSpinner.module.scss`

Компонент принимает размер, по умолчанию `28px`, и экспортируется через `shared/ui`.

Используется в:

- календаре активности;
- выборе упражнения;
- графике прогресса;
- состояниях загрузки статистики.

---

## 6. История тренировок

Файлы:

- `frontend/src/widgets/workoutHistory/ui/WorkoutHistory.tsx`
- `frontend/src/widgets/workoutHistory/ui/WorkoutHistory.module.scss`
- `frontend/src/entities/workout/ui/WorkoutCard.tsx`
- `frontend/src/entities/workout/ui/WorkoutCard.module.scss`

Изменения:

- месяцы группируются по ключу `YYYY-MM`;
- название месяца и год форматируются через `Intl.DateTimeFormat` с учётом локали;
- заголовок месяца состоит из названия месяца и года;
- от названия месяца добавлена горизонтальная линия до конца строки;
- карточка тренировки больше не дублирует месяц;
- в карточке отображаются день и день недели;
- день недели также форматируется с учётом локали;
- добавлен fallback для некорректной или отсутствующей даты;
- длинное название тренировки обрезается через `text-overflow: ellipsis`;
- добавлен chevron;
- уменьшены отступы и размеры для экранов до `360px`;
- бесконечная подгрузка по курсору сохранена через `IntersectionObserver`;
- пустая история отображается через общий `Empty`.

В модели `Workout` поле `id` стало обязательным. Сервер возвращает `id`, карточки используют его как ключ и для удаления тренировки.

Запрос истории:

- query key: `['workouts', 'me', locale]`;
- `staleTime` и `gcTime` — 5 минут;
- при удалении тренировки история инвалидируется по этому же ключу.

---

## 7. Удаление тренировки

### 7.1. Frontend

Добавлена feature `deleteWorkout`:

- `frontend/src/features/deleteWorkout/api/deleteWorkout.ts`
- `frontend/src/features/deleteWorkout/model/useDeleteWorkout.ts`
- `frontend/src/features/deleteWorkout/ui/DeleteWorkout.tsx`
- `frontend/src/features/deleteWorkout/ui/DeleteWorkout.module.scss`
- `frontend/src/features/deleteWorkout/index.tsx`

API-вызов:

```text
DELETE /workouts/:id
```

Хук `useDeleteWorkout`:

- принимает `id` тренировки;
- вызывает API;
- при `success: false` выбрасывает `ApiError`;
- при успехе выполняет `router.push('/workouts')`;
- инвалидирует `['workouts', 'me', locale]`;
- при ошибке использует перевод по `err.code`, иначе `SERVER_ERROR`.

Кнопка:

- содержит иконку корзины и локализованный текст;
- имеет `type="button"`;
- размещена в нижней части `WorkoutInfoModal`;
- использует стили с hover/focus-visible состояниями.

Модальное окно тренировки:

- получило flex-структуру;
- шапка и футер фиксированы;
- тело прокручивается отдельно;
- в футере отображается кнопка удаления;
- `DeleteWorkout` получает `id` текущей тренировки.

### 7.2. Backend

Добавлен endpoint:

```text
DELETE /workouts/:id
```

Особенности:

- требуется `SessionAuthGuard`;
- `id` проверяется через `ParseUUIDPipe`;
- ответ `204 No Content`;
- удаление выполняется по `owner_id` и `id`;
- если тренировка не найдена или принадлежит другому пользователю — `404 Not Found`;
- удаление возвращает `rowCount === 1` только при успешном удалении.

### 7.3. Обработка пустых ответов в API

`frontend/src/shared/api/api.ts` теперь считает успешными ответы:

- `204 No Content`;
- `205 Reset Content`;
- ответы с `content-length: 0`.

Для них возвращается:

```ts
{ success: true, data: null, status }
```

Это позволяет корректно обрабатывать удаление без JSON-тела.

---

## 8. Проверка даты тренировки

### 8.1. Frontend

Файлы:

- `frontend/src/features/createWorkout/model/WorkoutDateSchema.ts`
- `frontend/src/features/createWorkout/ui/parts/WorkoutDate.tsx`

Изменения:

- дата тренировки не может быть в будущем;
- проверка вынесена в `superRefine`, чтобы вернуть ошибку на уровне формы (`root`);
- ошибка отображается у всех трёх полей даты;
- при повторной отправке и изменении полей выполняется повторная валидация;
- добавлена локализованная ошибка для будущей даты.

### 8.2. Backend

В `CreateWorkout` DTO добавлена проверка:

- дата не может быть позже текущей даты с учётом максимального часового пояса `UTC+14`;
- при нарушении возвращается `Дата не может быть в будущем`.

---

## 9. Ошибки API и i18n

Файлы:

- `frontend/src/shared/config/i18n/messages/ru.json`
- `frontend/src/shared/config/i18n/messages/en.json`
- `frontend/src/shared/config/i18n/errors.test.ts`
- `services/api/src/common/exceptions/`
- `services/api/src/modules/auth/auth.service.ts`

В `common` добавлены переводы для основных кодов ошибок:

- `SERVER_ERROR`;
- `ABORT_ERROR`;
- `NETWORK_ERROR`;
- `INVALID_CREDENTIALS`;
- `USER_ALREADY_EXISTS`;
- `BAD_REQUEST`;
- `UNAUTHORIZED`;
- `FORBIDDEN`;
- `NOT_FOUND`;
- `METHOD_NOT_ALLOWED`;
- `REQUEST_TIMEOUT`;
- `CONFLICT`;
- `PAYLOAD_TOO_LARGE`;
- `UNSUPPORTED_MEDIA_TYPE`;
- `UNPROCESSABLE_ENTITY`;
- `TOO_MANY_REQUESTS`;
- `VALIDATION_ERROR`;
- `INTERNAL_ERROR`;
- `INTERNAL_SERVER_ERROR`;
- `BAD_GATEWAY`;
- `SERVICE_UNAVAILABLE`;
- `GATEWAY_TIMEOUT`;
- `HTTP_ERROR`;
- `UNKNOWN_ERROR`.

Хуки используют паттерн:

```ts
if (err.code && t.has(err.code)) {
  return t(err.code)
}

return t('SERVER_ERROR')
```

Backend:

- добавлен `InvalidCredentialsError` с кодом `INVALID_CREDENTIALS`;
- добавлен `UserAlreadyExistsError` с кодом `USER_ALREADY_EXISTS`;
- `AuthService` использует эти ошибки вместо стандартного `UnauthorizedException` для неверного логина или пароля;
- текст `USER_ALREADY_EXISTS` приведён к единому виду.

Тест `errors.test.ts` проверяет наличие каждого основного кода ошибки в обеих локалях.

---

## 10. Справочник упражнений

Добавлен seed:

- `services/exercise-library/db/seeds/003_add-new-exercise-types.sql`

Добавлены типы упражнений:

- `kettlebell-bent-over-row`;
- `kettlebell-two-hand-biceps-curl`;
- `dumbbell-lateral-raise`;
- `kettlebell-sumo-deadlift`;
- `weighted-medium-pull-up`;
- `weighted-dip`;
- `dumbbell-bent-over-reverse-fly`;
- `chin-up`;
- `decline-push-up`;
- `calf-raise`;
- `kettlebell-overhead-press`.

Для каждого добавлены переводы на русский и английский. Вставка использует `ON CONFLICT` и может выполняться повторно.

---

## 11. Backend API статистики и истории

К существующим endpoint-ам истории добавлены/уточнены:

```text
GET /workouts/dates
GET /workouts/exercises?slug=<exerciseSlug>
DELETE /workouts/:id
```

`GET /workouts/dates`:

- возвращает уникальные даты тренировок пользователя;
- формат даты — `YYYY-MM-DD`;
- сортировка по убыванию даты.

`GET /workouts/exercises`:

- принимает обязательный `slug`;
- возвращает историю только по выбранному упражнению;
- ограничивает выборку последним годом;
- возвращает дату, тип отдыха, время отдыха и подходы;
- сортирует по дате и позиции упражнения.

---

## 12. Тесты

Обновлены существующие тесты под обязательное поле `Workout.id`:

- `WorkoutCard.test.tsx`;
- `WorkoutInfoModal.test.tsx`;
- `useCreateWorkout.test.tsx`;
- `WorkoutCreateButton.test.tsx`;
- `useWorkoutCreate.test.ts`;
- `useWorkoutNotes.test.ts`;
- `WorkoutNotes.test.tsx`.

Добавлены новые тесты:

- `ActivityCalendar.test.tsx` — загрузка, метрики, выбор года, данные календаря;
- `useDeleteWorkout.test.tsx` — успешное удаление, редирект, инвалидация, ошибка API;
- `DeleteWorkout.test.tsx` — передача `id`, рендер кнопки, вызов удаления;
- `api.test.ts` — обработка `204` и пустого тела ответа;
- `errors.test.ts` — наличие кодов ошибок в обеих локалях.

Тесты статистики также покрывают:

- состояния загрузки;
- отсутствие выбранного упражнения;
- недостаточное количество дней;
- доступность серий;
- переключение периодов;
- минимальные требования для полугода и года;
- выбор упражнения и передачу slug в график;
- расчёты данных графика.

Также обновлены E2E-тесты серверных ошибок под актуальный текст `SERVER_ERROR`.

Результат проверки:

- unit-тесты — `318/318`;
- E2E-тесты — `36/36`;
- ESLint — `0` ошибок, `10` предупреждений;
- `tsc --noEmit` — одна ошибка в функциональном `WorkoutCreate.tsx` (см. ниже).

---

## 13. Текущее известное замечание

В функциональном файле:

- `frontend/src/features/createWorkout/ui/WorkoutCreate.tsx`

начальное состояние тренировки не содержит обязательное поле `id`, из-за чего `tsc --noEmit` показывает ошибку типа. Файл не изменялся в рамках задачи обновления тестов и документации.

---

## 14. Итог

Проект получил полноценный раздел статистики с реальными данными, адаптивным календарём активности и интерактивным графиком прогресса. История тренировок стала локализованной и более компактной, появилось удаление тренировок с проверкой владельца на уровне API, расширена обработка ошибок и добавлены тесты для новых сценариев.
