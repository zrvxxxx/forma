# API forma

Актуальный контракт основного backend-сервиса `services/api`. Документ дополняет [README](../README.md) и [architecture.md](architecture.md): здесь собраны эндпоинты, заголовки, форматы ответов и особенности.

## База

- Префикс всех маршрутов: `/api/v1`.
- Локальный адрес API: `http://localhost:3001/api/v1`.
- Браузер обращается к Next.js по `/api/v1/*`, Next.js проксирует запрос на `API_URL`.
- Content-Type запросов и ответов: `application/json`, кроме `DELETE /workouts/:id` (`204 No Content`).
- Swagger UI доступен только вне production: `/api/v1/docs`.

## Формат ответов

Успешный ответ:

```json
{
  "success": true,
  "data": {}
}
```

Для операций без данных:

```json
{
  "success": true
}
```

Ошибка:

```json
{
  "statusCode": 400,
  "code": "BAD_REQUEST",
  "message": "Неизвестное упражнение",
  "timestamp": "2026-12-11T10:00:00.000Z"
}
```

Ошибка Zod-валидации дополнительно содержит `issues`:

```json
{
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Validation failed",
  "issues": [
    {
      "path": "exercises.0.slug",
      "message": "Too small: expected string to have >=1 characters"
    }
  ],
  "timestamp": "2026-12-11T10:00:00.000Z"
}
```

Коды ошибок:

| HTTP | `code` | Когда |
|---|---|---|
| `400` | `VALIDATION_ERROR` | Не прошла Zod-валидация |
| `400` | `BAD_REQUEST` | Некорректный курсор, неизвестный `slug`, отсутствует `Idempotency-Key`, null-байты |
| `401` | `UNAUTHORIZED` | Нет сессии |
| `401` | `INVALID_CREDENTIALS` | Неверный логин или пароль |
| `404` | `NOT_FOUND` | Тренировка не найдена или принадлежит другому пользователю |
| `409` | `USER_ALREADY_EXISTS` | Имя пользователя занято |
| `409` | `CONFLICT` | Запрос с тем же `Idempotency-Key` ещё выполняется |
| `429` | `TOO_MANY_REQUESTS` | Превышен лимит запросов |
| `500` | `INTERNAL_SERVER_ERROR` | Ошибка 500, выброшенная приложением как HTTP-исключение (например, ошибка конфигурации exercise-library) |
| `500` | `INTERNAL_ERROR` | Необработанное исключение, не являющееся HTTP-ошибкой |
| `502` | `BAD_GATEWAY` | exercise-library недоступна или вернула некорректный ответ |
| `504` | `GATEWAY_TIMEOUT` | exercise-library не ответила за 5 секунд |

Типичные сценарии для двух кодов `500`:

- ошибка конфигурации exercise-library (например, не совпадают ключи `x-secret-key`) → `INTERNAL_SERVER_ERROR`;
- необработанное исключение в контроллере или сервисе → `INTERNAL_ERROR`.

## Аутентификация и сессия

- Используется серверная сессия в Redis, а не JWT. Cookie: `connect.sid`.
- Cookie: `httpOnly`, срок жизни 1 день, `sameSite: none` и `secure: true` в production; в development `sameSite: lax` и `secure: false`.
- Защищённые маршруты требуют активную сессию; иначе `401`.
- CSRF-токен возвращается в `data.csrfToken` ответов `POST /auth/register`, `POST /auth/login`, `GET /auth/me`.
- Для небезопасных запросов, кроме логина и регистрации, нужен заголовок `x-csrf-token`.
- `POST /auth/register` и `POST /workouts` требуют `Idempotency-Key`.
- `POST /auth/login` принимает `Idempotency-Key`, но не использует его.

## Идемпотентность

Применяется к `POST /auth/register` и `POST /workouts`.

- Заголовок `Idempotency-Key` обязателен, иначе `400 BAD_REQUEST`.
- Ключ хранится в Redis как `idempotency:<key>` без привязки к пользователю. Используйте UUID, чтобы избежать коллизий.
- Пока первый запрос выполняется, запись имеет значение `IN_PROGRESS` и TTL 30 секунд. Повторный запрос в это время получает `409 CONFLICT`.
- Успешный ответ сохраняется на 24 часа и возвращается повторно.
- При ошибке ключ удаляется, запрос можно повторить.

## Ограничения запросов

- Глобальный rate limit: 100 запросов за 60 секунд.
- Отдельные лимиты аутентификации: `POST /auth/register` — 5 запросов за час, `POST /auth/login` — 10 запросов за 60 секунд.
- Тело и query проходят проверку на null-байты и глубину вложенности до 32 уровней.
- `x-request-id` принимается снаружи, иначе генерируется UUID; значение возвращается в ответе и передаётся в exercise-library.
- CORS разрешает только origin из `FRONTEND_URL`, с credentials и заголовками `Content-Type`, `x-csrf-token`, `idempotency-key`.

## Эндпоинты

Все пути ниже указаны относительно префикса `/api/v1`, включая `GET /health`. Например, `POST /auth/login` доступен по адресу `/api/v1/auth/login`.

### `POST /auth/register`

Регистрация пользователя, создание сессии и CSRF-токена.

- CSRF: не требуется.
- `Idempotency-Key`: обязателен.
- Статус: `201`.

```json
{
  "name": "alice",
  "password": "secret123",
  "confirmPassword": "secret123"
}
```

Ответ:

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "c9d0f4e5-9b2a-4b8a-9f0e-1f2a3b4c5d6e",
      "name": "alice"
    },
    "csrfToken": "..."
  }
}
```

Валидация:

- `name`: 3–50 символов, один алфавит (Latin, Cyrillic, Greek, Arabic, Hebrew, Armenian, Georgian, Devanagari, Bengali, Tamil, Thai, Hangul или Han/Hiragana/Katakana), цифры и `_`; NFKC-нормализация.
- `password`: 8–128 символов.
- `confirmPassword` должен совпадать с `password`.

Ошибки: `400` (валидация или отсутствует ключ идемпотентности), `409 USER_ALREADY_EXISTS`, `429 TOO_MANY_REQUESTS` (5 запросов в час).

### `POST /auth/login`

Вход по логину и паролю, создание сессии и CSRF-токена.

- CSRF: не требуется.
- `Idempotency-Key`: не обязателен.
- Статус: `200`.

```json
{
  "login": "alice",
  "password": "secret123"
}
```

Ответ совпадает по структуре с регистрацией: `data.user` и `data.csrfToken`.

Валидация: `login` 1–50, `password` 1–128. Ошибки: `401 INVALID_CREDENTIALS`, `429 TOO_MANY_REQUESTS` (10 запросов в минуту).

### `GET /auth/me`

Текущий пользователь и CSRF-токен.

- Сессия: обязательна.
- Статус: `200`.

```json
{
  "success": true,
  "data": {
    "user": {
      "name": "alice"
    },
    "csrfToken": "..."
  }
}
```

В отличие от ответа регистрации, `user` здесь содержит только `name`, без `id`.

Ошибка: `401 UNAUTHORIZED`.

### `GET /workouts`

История тренировок пользователя с cursor-пагинацией.

- Сессия: обязательна.
- Статус: `200`.

Query:

| Параметр | Тип | По умолчанию | Ограничения |
|---|---|---|---|
| `limit` | integer | `20` | 1–100 |
| `cursor` | string | — | 1–512 символов; шифруется AES-256-GCM |
| `lang` | `en` \| `ru` | `en` | Язык названий упражнений |

Ответ:

```json
{
  "success": true,
  "data": {
    "workouts": [
      {
        "id": "9b3b...",
        "name": "Leg day",
        "review": "Felt strong",
        "nextNote": "Add weight",
        "date": "2026-09-12",
        "exercises": [
          {
            "id": "5a1c...",
            "name": "Squat",
            "restType": "base",
            "restTime": 180,
            "sets": [
              {
                "id": "41de...",
                "weight": 60,
                "repetitions": 10,
                "restTime": null
              }
            ]
          },
          {
            "id": "7f2d...",
            "name": "Plank",
            "restType": "custom",
            "sets": [
              {
                "id": "8e3a...",
                "weight": null,
                "repetitions": 60,
                "restTime": 30
              }
            ]
          }
        ]
      }
    ],
    "next_cursor": "base64url..."
  }
}
```

Особенности:

- `next_cursor` присутствует, когда длина страницы достигла `limit`, даже если следующая страница может оказаться пустой.
- `restTime` у упражнения возвращается только для `restType: "base"`; для `custom` время отдыха находится в подходах.
- `weight` и `repetitions` в подходе могут быть `null`, но хотя бы одно из них задано.
- Названия упражнений берутся из exercise-library по `slug` и выбранному `lang`.
- Невалидный или подделанный курсор: `400 BAD_REQUEST`.
- Сортировка: `performed_on DESC, created_at DESC, id DESC`.

### `GET /workouts/:id`

Детальная информация о тренировке пользователя.

- Сессия: обязательна.
- `id`: UUID; некорректный UUID → `400`.
- Query `lang`: `en` | `ru`, по умолчанию `en`.
- Статус: `200`.
- Чужая или несуществующая тренировка: `404 NOT_FOUND`.

```json
{
  "success": true,
  "data": {
    "name": "Leg day",
    "review": "Felt strong",
    "nextNote": "Add weight",
    "date": "2026-09-12",
    "exercises": [
      {
        "id": "5a1c...",
        "name": "Squat",
        "restType": "base",
        "restTime": 180,
        "sets": [
          {
            "id": "41de...",
            "weight": 60,
            "repetitions": 10,
            "restTime": null
          }
        ],
        "groups": [
          { "group": "legs", "role": "agonist" }
        ]
      }
    ]
  }
}
```

Особенности:

- `name`, `review` и `nextNote` могут быть `null`.
- `exercises` и их `sets` отсортированы по `position`; для `restType: "base"` возвращается `restTime` упражнения, для `custom` — время отдыха в подходах.
- `groups` содержит группы мышц упражнения с ролью. На одну группу приходится одна запись; если у упражнения в этой группе есть несколько ролей, выбирается старшая роль (`agonist` → `synergist` → `stabilizer` → `antagonist`).
- В `data` нет `id` тренировки, `slug` упражнений и `next_cursor`.

### `GET /workouts/dates`

Уникальные даты тренировок пользователя, по убыванию.

- Сессия: обязательна.
- Статус: `200`.

```json
{
  "success": true,
  "data": [
    { "date": "2026-09-12" },
    { "date": "2026-09-10" }
  ]
}
```

Нет пагинации, фильтра по датам и названий упражнений.

### `GET /workouts/exercises/:slug`

История одного упражнения за последний год.

- Сессия: обязательна.
- Path-параметр `slug`: обязателен.
- Статус: `200`.

```json
{
  "success": true,
  "data": [
    {
      "date": "2026-09-12",
      "slug": "squat",
      "name": "Leg day",
      "restType": "base",
      "restTime": 180,
      "sets": [
        {
          "weight": 60,
          "repetitions": 10,
          "restTime": null
        }
      ]
    }
  ]
}
```

Особенности:

- Маршрут с query-параметром `GET /workouts/exercises?slug=` удалён; используется только path-параметр.
- `slug` проверяется по английскому справочнику exercise-library. Неизвестный slug: `400 BAD_REQUEST`.
- `name` — название тренировки (может быть `null`), используется для фильтра по названию на странице статистики.
- Учитываются тренировки с `performed_on` от текущей даты минус 1 год до текущей даты включительно.
- Сортировка: дата по убыванию, затем позиция упражнения в тренировке.
- `repetitions: null` в БД превращается в `0` в ответе.
- Это отдельный от `GET /workouts` формат: без `id`, названия упражнения (оно берётся из справочника) и `next_cursor`.

### `POST /workouts`

Создание тренировки.

- Сессия: обязательна.
- CSRF: обязателен.
- `Idempotency-Key`: обязателен.
- Статус: `201`.
- Ответ не содержит `id` созданной тренировки: только `{ "success": true }`.

```json
{
  "name": "Leg day",
  "date": "2026-09-12",
  "review": "Felt strong",
  "nextNote": "Add weight",
  "exercises": [
    {
      "slug": "squat",
      "timeMode": "base",
      "restTime": "03:00",
      "sets": [
        { "repetitions": 10, "weight": 60 },
        { "repetitions": 8, "weight": 65 }
      ]
    }
  ]
}
```

Если название не нужно, передавайте `"name": null`: поле должно присутствовать в теле запроса, даже когда значение пустое.

Валидация:

| Поле | Правила |
|---|---|
| `name` | Обязательное поле, но значение может быть `null`. Строка обрезается, 1–40 символов; пустая строка запрещена. |
| `date` | `YYYY-MM-DD`, существующая дата, не в будущем (с допуском до `UTC+14`). |
| `review`, `nextNote` | До 500 символов, обрезаются, пустые строки превращаются в `null`. |
| `exercises` | 1–50 элементов. |
| `exercises[].slug` | 1–50 символов; должен существовать в exercise-library. |
| `exercises[].timeMode` | `base` или `custom`. |
| `exercises[].sets` | 1–50 элементов. |
| `sets[].repetitions` | `null` или целое 1–32767. |
| `sets[].weight` | `null` или число 0–99999.99, не более 2 знаков после запятой. |
| `sets[].restTime` | Строка `m:ss`, максимум `59:59`; переводится в секунды. |

Правила отдыха:

- `base`: `restTime` обязателен у упражнения; у подходов его быть не должно.
- `custom`: `restTime` обязателен у каждого подхода; у упражнения его быть не должно.
- В каждом подходе должен быть задан `weight` или `repetitions`.

Ошибки: `400` (валидация, неизвестный slug, отсутствует ключ идемпотентности), `401`, `409` (повторный запрос во время выполнения).

### `DELETE /workouts/:id`

Удаление тренировки пользователя.

- Сессия: обязательна.
- CSRF: обязателен.
- `id`: UUID.
- Статус: `204 No Content`.
- Тело ответа отсутствует.

Удаление каскадное: упражнения и подходы удаляются вместе с тренировкой. Если тренировка не найдена или принадлежит другому пользователю: `404 NOT_FOUND`. Некорректный UUID: `400`.

### `GET /users/me/exercises?lang=`

Упражнения, которые встречаются в тренировках пользователя.

- Сессия: обязательна.
- Query `lang`: `en` или `ru`, по умолчанию `en`.
- Статус: `200`.

```json
{
  "success": true,
  "data": [
    { "slug": "squat", "name": "Squat" },
    { "slug": "plank", "name": "Plank" }
  ]
}
```

Особенности:

- Возвращаются уникальные `slug` из тренировок пользователя, обогащённые переводами.
- Если `slug` отсутствует в exercise-library, соответствующий элемент массива может быть `null`.
- Это не список всех доступных упражнений; полный справочник — `GET /exercises`.

### `GET /exercises?lang=&include=groups`

Публичный справочник упражнений из exercise-library.

- Сессия: не требуется.
- Query `lang`: обязателен, `en` или `ru`.
- Query `include`: необязателен; единственное допустимое значение — `groups`.
- Статус: `200`.
- Ошибка: `400`, если `lang` не передан или не равен `en` / `ru`, либо `include` имеет недопустимое значение.
- Заголовок ответа: `Cache-Control: public, max-age=3600`.

Без `include`:

```json
{
  "success": true,
  "data": [
    { "slug": "squat", "name": "Squat" }
  ]
}
```

С `include=groups`:

```json
{
  "success": true,
  "data": [
    { "slug": "squat", "name": "Squat", "group": "legs", "role": "agonist" }
  ]
}
```

Особенности:

- В отличие от `/workouts` и `/users/me/exercises`, у `lang` нет значения по умолчанию: без параметра вернётся `400`.
- С `include=groups` возвращается по одной записи на каждую группу мышц упражнения; при нескольких ролях в одной группе выбирается старшая роль (`agonist` → `synergist` → `stabilizer` → `antagonist`).
- Ответ кэшируется в памяти процесса на 60 000 000 мс (около 16,7 часов); ключ кэша учитывает `lang` и `include`.
- Ошибки exercise-library: `401/403` от внешнего сервиса → `500 INTERNAL_SERVER_ERROR` (ошибка конфигурации), прочие не-2xx и сетевые ошибки → `502 BAD_GATEWAY`, таймаут 5 секунд → `504 GATEWAY_TIMEOUT`.

### `GET /exercises/:slug?lang=`

Детальная информация об упражнении из exercise-library.

- Сессия: не требуется.
- `slug`: slug упражнения в path.
- Query `lang`: обязателен, `en` или `ru`.
- Статус: `200`.
- Заголовок ответа: `Cache-Control: public, max-age=3600`.
- Ошибка: `400`, если `lang` не передан или не равен `en` / `ru`.

```json
{
  "success": true,
  "data": {
    "slug": "wide-pull-up",
    "name": "Подтягивания широким хватом",
    "media": "exercises/wide-pull-up/video-v1.mp4",
    "videoUrl": "<MEDIA_URL>/exercises/wide-pull-up/video-v1.mp4",
    "muscles": [
      {
        "muscle": "latissimus-dorsi",
        "name": "Широчайшая мышца спины",
        "group": "back",
        "role": "agonist"
      }
    ]
  }
}
```

Особенности:

- `media` — ключ первого объекта из `exercise_media` в порядке `sort_order`; если видео нет, `media` и `videoUrl` равны `null`.
- `videoUrl` формируется exercise-library как `<MEDIA_URL>/<media>`.
- `muscles` содержит локализованные названия мышц, группу и роль (`agonist`, `synergist`, `stabilizer`, `antagonist`).
- Ответ кэшируется в памяти процесса API на 60 000 000 мс (около 16,7 часов); ключ кэша учитывает `lang` и `slug`.
- Неизвестный `slug` в exercise-library возвращает `404`; основной API из-за общей обработки не-2xx ответов внешнего сервиса преобразует его в `502 BAD_GATEWAY`. `401/403` от exercise-library → `500 INTERNAL_SERVER_ERROR`, таймаут 5 секунд → `504 GATEWAY_TIMEOUT`.

### `GET /health`

Проверка PostgreSQL и Redis через Terminus.

- Сессия: не требуется.
- Статус: `200`, если оба сервиса доступны; иначе `503`.

```json
{
  "status": "ok",
  "info": {
    "postgres": { "status": "up" },
    "redis": { "status": "up" }
  },
  "error": {},
  "details": {
    "postgres": { "status": "up" },
    "redis": { "status": "up" }
  }
}
```

При ошибке индикатор возвращает `down` с сообщением, например `База не отвечает` или `Redis client is not connected`.

## Переменные окружения

Полная таблица переменных всех сервисов — в [README](../README.md). Для API важно:

- `CURSOR_KEY` — base64-ключ ровно на 32 байта, иначе приложение не стартует;
- `EXERCISE_LIBRARY_URL` — базовый URL exercise-library без `/api/v1`;
- `FRONTEND_URL` — единственный разрешённый CORS origin;
- `POSTGRES_URL` — `postgres://` или `postgresql://`, `REDIS_URL` — `redis://` или `rediss://`;
- `GLITCHTIP_DSN` и `APP_VERSION` необязательны, читаются Sentry напрямую и не входят в Zod-схему `validateEnv`;
- exercise-library обязателен `MEDIA_URL` — базовый URL медиа без завершающего `/`, к которому добавляется ключ объекта видео.
