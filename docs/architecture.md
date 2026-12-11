# Архитектура forma

Подробное описание устройства проекта: сервисы, взаимодействие, frontend, backend, схемы БД. Краткая версия — в [README](../README.md).

## Общая схема

Браузер общается только с Next.js. Next.js проксирует API-запросы на основной API, а API обращается к exercise-library по HTTP с секретным ключом.

```mermaid
flowchart LR
  subgraph Clients["Клиенты"]
    Web["frontend (Next.js) :3000"]
    Mob["mobile (Expo) — заготовка"]
  end

  subgraph Backend["Backend-сервисы"]
    API["services/api (NestJS) :3001"]
    EL["services/exercise-library (NestJS) :3002"]
  end

  subgraph Data["Данные"]
    PG[("PostgreSQL forma_db :5432")]
    R[("Redis :6379")]
    ELPG[("PostgreSQL exercise-library :5433")]
  end

  Web -->|"браузер: /api/v1/* (rewrite)"| API
  Web -.->|"SSR: getMe напрямую в API_URL"| API
  Mob -.->|"ещё не подключён"| API
  API -->|"pg Pool"| PG
  API -->|"сессии + идемпотентность"| R
  API -->|"HTTP + x-secret-key"| EL
  EL -->|"pg Pool"| ELPG
```

**Принципы:**

- **Database per service** — у каждого сервиса своя БД, общих таблиц нет;
- сервисы общаются только по HTTP, без прямых обращений к чужим БД;
- exercise-library не знает про тренировки, а API не хранит названия упражнений;
- справочник — источник истины для `slug` и переводов `en/ru`;
- API обогащает тренировки названиями упражнений из exercise-library.

## Взаимодействие сервисов

### Регистрация

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant N as Next.js
  participant A as API
  participant R as Redis
  participant P as PostgreSQL

  B->>N: форма регистрации (React Hook Form + Zod)
  N->>A: POST /api/v1/auth/register (Idempotency-Key)
  A->>R: SET idempotency:<key> NX EX 30
  A->>P: SELECT EXISTS user by name
  alt имя занято
    A-->>N: 409
  else имя свободно
    A->>A: Argon2id hash(password)
    A->>P: INSERT INTO users
    A->>R: создать сессию sess:<sid>
    A-->>N: 201 { user, csrfToken } + Set-Cookie connect.sid
    N-->>B: setUser + redirect
  end
```

### Вход и получение текущего пользователя

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant N as Next.js
  participant A as API
  participant R as Redis
  participant P as PostgreSQL

  B->>N: форма входа
  N->>A: POST /api/v1/auth/login
  A->>P: SELECT user by name
  A->>A: argon2.verify
  A->>R: сессия sess:<sid>
  A-->>N: 200 { user, csrfToken } + cookie
  N-->>B: setUser + redirect

  Note over N,A: При SSR layout вызывает getMe()
  N->>A: GET /api/v1/auth/me (Cookie: connect.sid)
  A->>R: сессия
  A->>P: SELECT name FROM users
  A-->>N: { user, csrfToken }
  N-->>B: UserProvider(initialData) + syncCsrfToken()
```

### Создание тренировки

```mermaid
sequenceDiagram
  autonumber
  participant C as Client
  participant A as API
  participant R as Redis
  participant E as exercise-library
  participant P as PostgreSQL

  C->>A: POST /api/v1/workouts (x-csrf-token, Idempotency-Key)
  A->>A: SessionAuthGuard + проверка CSRF
  A->>R: idempotency lock (NX EX 30)
  A->>E: GET /api/v1/translations?lang=en (x-secret-key)
  E-->>A: [{ slug, name }]
  A->>A: проверить, что все slug известны
  A->>P: BEGIN
  A->>P: INSERT workouts → exercises → sets (unnest)
  A->>P: COMMIT
  A->>R: сохранить успешный ответ (EX 86400)
  A-->>C: 201 { success: true }
```

### История тренировок

```mermaid
sequenceDiagram
  autonumber
  participant C as Client (useInfiniteQuery)
  participant A as API
  participant P as PostgreSQL
  participant E as exercise-library

  C->>A: GET /api/v1/workouts?limit=20&cursor=...&lang=ru
  A->>A: SessionAuthGuard + дешифровка cursor
  A->>P: SELECT workouts + json_agg(exercises + sets)
  P-->>A: строки с вложенным JSON
  A->>E: GET /api/v1/translations?lang=ru (или in-memory кэш)
  E-->>A: [{ slug, name }]
  A->>A: подставить name вместо slug
  A->>A: закодировать next_cursor (AES-256-GCM)
  A-->>C: { success, data: { workouts, next_cursor? } }
```

### Список упражнений

```mermaid
sequenceDiagram
  autonumber
  participant C as Client (useExercisesQuery)
  participant A as API
  participant E as exercise-library

  C->>A: GET /api/v1/exercises?lang=en
  A->>A: CacheService.get("translations:lang=en")
  alt есть в кэше
    A-->>C: данные из кэша
  else нет
    A->>E: GET /api/v1/translations?lang=en (x-secret-key, x-request-id, timeout 5s)
    E-->>A: { success, data: [{ slug, name }] }
    A->>A: CacheService.set(..., ~16.7 ч)
    A-->>C: { success, data: [...] }
  end
```

## Frontend

### Слои FSD

```mermaid
flowchart TD
  App["src/app — routing, layout, providers"] --> Pages["src/_pages — реализация страниц"]
  Pages --> Widgets["src/widgets — композиция блоков"]
  Widgets --> Features["src/features — пользовательские действия"]
  Features --> Entities["src/entities — доменные сущности"]
  Entities --> Shared["src/shared — UI, api, lib, config, styles"]
```

Каталог страниц называется `_pages`, чтобы не конфликтовать с зарезервированным `pages` в Next.js. В `src/app` лежат тонкие route-файлы, а также `layout.tsx` и `_providers/*` (`QueryProvider`, `UserProvider`) — инфраструктура фреймворка.

### Роутинг

| URL | Файл в `src/app` | Страница в `src/_pages` |
|---|---|---|
| `/` | `page.tsx` | `homePage` |
| `/settings` | `settings/page.tsx` | `settingsPage` |
| `/statistics` | `statistics/page.tsx` | `statisticsPage` |
| `/workouts` | `workouts/page.tsx` | `workoutHistoryPage` |
| `/workouts/new` | `workouts/new/page.tsx` | `workoutCreatePage` |
| `/sign-in` | `(auth)/sign-in/page.tsx` | `signInPage` |
| `/sign-up` | `(auth)/sign-up/page.tsx` | `signUpPage` |
| `*` | `not-found.tsx` | `notFound` |

`(auth)` — route group, на URL не влияет.

### Провайдеры

`src/app/layout.tsx` (Server Component) получает `getLocale()`, `getMessages()` и `getMe()`, затем строит дерево:

```text
QueryProvider (TanStack Query)
└── NextIntlClientProvider
    └── ThemeProvider (next-themes)
        └── UserProvider (user + csrfToken)
            └── {children}
```

### Слой API

1. **Браузерные запросы** (`src/shared/api/api.ts`)
   - всегда `fetch('/api/v1/...')` на тот же origin, дальше работает Next.js rewrite на `API_URL`;
   - `credentials: 'include'` для cookie сессии;
   - для `POST/PUT/PATCH/DELETE` добавляется `x-csrf-token`;
   - `AbortSignal.timeout(10000)`;
   - вместо `throw` возвращается `{ success, ... }`; сетевые ошибки, таймауты и не-JSON превращаются в объект с `code` (`NETWORK_ERROR`, `ABORT_ERROR`, `SERVER_ERROR`);
   - ответы `204`, `205` и с `content-length: 0` считаются успешными и возвращаются как `{ success: true, data: null, status }` (нужно для `DELETE`).
2. **Серверный `getMe`** (`src/entities/user/lib/getMe.ts`)
   - `import 'server-only'`, читает cookie `connect.sid`;
   - обращается к `${API_URL}/auth/me` напрямую, обёрнут в React `cache()`.

`ApiError` (`message`, `code`, `status`) используется в мутациях `useSignIn`, `useSignUp`, `useCreateWorkout`: ответ `{ success: false }` превращается в ошибку и показывается пользователю в виде перевода по `code`.

### Аутентификация и CSRF на клиенте

- сервер передаёт `user` и `csrfToken` в `UserProvider`;
- `syncCsrfToken(...)` сохраняет токен в module-level переменную `shared/api/api.ts`, и каждая мутация отправляет `x-csrf-token` автоматически;
- `useIdempotentKey()` генерирует стабильный `crypto.randomUUID()` на время жизни компонента (регистрация, создание тренировки);
- ссылки навигации без пользователя ведут на `/sign-in?redirectTo=...`;
- `middleware.ts` нет — реальная проверка сессии происходит на API.

### Состояние

| Тип | Инструмент |
|---|---|
| Server state (API, кэш, мутации) | TanStack Query |
| Текущий пользователь | React Context (`UserProvider`) |
| Локальное состояние и формы | `useState` + React Hook Form |

- `useExercisesQuery` — `useQuery(['exercises'])`, `staleTime` 1 час;
- `useWorkoutsQuery` — `useInfiniteQuery(['workouts', 'me', locale])`, `getNextPageParam` из `next_cursor`, `staleTime` и `gcTime` 5 минут;
- `useMyWorkoutDatesQuery`, `useMyExercisesQuery` (`['exercises', 'me', locale]`) и `useMyExerciseHistoryQuery` (`['exercise', 'me', slug]`) обслуживают страницу статистики;
- при смене языка инвалидируется `['exercises']`.

### Сущности, фичи, виджеты

| Слой | Содержимое |
|---|---|
| **entities** | `exercise` (типы, API, `useExercisesQuery`, модалка, блок), `set` (схема, `SetInput`, парсер `повторения!вес`, таймер отдыха), `rest` (модалка времени отдыха), `workout` (типы с обязательным `id`, API, карточка с названием тренировки, модалка деталей), `user` (`userApi.me`, `getMe`) |
| **features** | `signIn`, `signUp`, `createWorkout`, `deleteWorkout`, `changeLocale` (вызывает server action `setUserLocale` из `shared/config/i18n/actions.ts`), `themeSwitch` |
| **widgets** | `homeNavigation`, `workoutHistory` (IntersectionObserver + бесконечная подгрузка), `activityCalendar`, `exerciseProgress`, `profileSettings`, `themeSettings`, `localeSettings` |
| **shared** | `api`, `config/i18n`, `lib` (`ApiError`, парсеры), `model/useIdempotentKey`, `styles`, `ui` (в том числе общий `LoadingSpinner`) |

### Страница статистики

Страница `/statistics` (`_pages/statisticsPage`) собрана из двух независимых виджетов: `activityCalendar` и `exerciseProgress`. В `HomeNavigation` есть ссылка на неё; без авторизации она ведёт на `/sign-in?redirectTo=/statistics`.

**ActivityCalendar**

- даты тренировок приходят из `GET /workouts/dates` и группируются по годам; по умолчанию выбран последний год с тренировками;
- календарь показывает выбранный год (дни с тренировками отмечены одним уровнем активности), неделя начинается с понедельника, подписаны дни `mon`, `wed`, `fri`;
- метрики: всего активных дней, тренировок за год, среднее число тренировок в неделю (`тренировки за год / 52`, округление);
- размер блоков и отступы пересчитываются через `ResizeObserver` под ширину контейнера, цвета заданы отдельно для тёмной и светлой тем;
- во время загрузки показывается `LoadingSpinner`, без данных виджет не рендерится.

**ExerciseProgress**

- `ExerciseSelect` загружает упражнения пользователя через `GET /users/me/exercises?lang=<locale>` (query key `['exercises', 'me', locale]`) и передаёт выбранный `slug` в график;
- `ExerciseStatsChart` загружает историю через `GET /workouts/exercises?slug=<slug>` (query key `['exercise', 'me', slug]`; пока `slug` не выбран, запрос не выполняется);
- для графика нужно минимум 5 разных дней с упражнением, иначе показывается состояние «недостаточно данных»;
- периоды: месяц (30 дней), полгода (183), год (365). Для полугода нужно минимум 31 день данных, для года — 184. Период по умолчанию выбирается автоматически по объёму данных;
- серии: повторения, средний вес, эффективность, затраченное время. Серии без данных (например, вес у упражнения без веса) скрыты, а остальными можно управлять через легенду-переключатель;
- на каждой сессии считаются суммарные повторения и вес, объём (`weight × repetitions`), средний вес, время отдыха (для `base` — `restTime × число подходов`, для `custom` — сумма `restTime` подходов) и время выполнения (отдых + 3 секунды на повторение);
- эффективность — `объём или повторения / затраченное время`, нормализованная к 100% по максимуму в выборке;
- кроме графика показываются метрики: число сессий, лучший вес, средняя эффективность.

Все запросы статистики кэшируются на 5 минут (`staleTime` и `gcTime`).

### Удаление тренировки

Feature `deleteWorkout` вызывает `DELETE /workouts/:id`. Кнопка находится в футере `WorkoutInfoModal`. После успеха выполняется переход на `/workouts` и инвалидируется `['workouts', 'me', locale]`; при ошибке показывается перевод по `err.code` (запасной вариант — `SERVER_ERROR`).

На API удаление требует `SessionAuthGuard`, `id` проверяется `ParseUUIDPipe`, ответ — `204 No Content`. Удаление выполняется по паре `owner_id` и `id`, поэтому чужая или несуществующая тренировка даёт `404`.

### Формы и валидация

- все формы: React Hook Form + `zodResolver`;
- схемы создаются фабриками, принимающими `t` для локализованных сообщений: `createSignInSchema`, `createSignUpSchema`, `createWorkoutDateSchema`, `createExerciseAddModalSchema`, `createSetInputSchema`, `createRestTimeAddModalSchema`;
- **регистрация:** имя 3–50 символов (как на бэкенде и в БД), один алфавит + цифры + `_`, NFKC-нормализация; пароль 8–128 символов;
- **вход:** логин и пароль — минимум 1 символ, проверки алфавита нет (на бэкенде `LoginSchema`: логин 1–50, пароль 1–128);
- подход вводится строкой `повторения!вес`, например `12!80`;
- дата вводится тремя полями (день / месяц / год) и проверяется на реальность и на то, что она не в будущем (ошибка выводится на уровне формы у всех трёх полей); если переключатель даты выключен, подставляется сегодняшняя;
- название тренировки необязательно: включается переключателем «Указать название тренировки», 1–40 символов после trim.

### Стили и темы

- SCSS Modules для компонентов; глобальные `_reset.scss`, `_themes.scss`, `_utilities.scss`;
- `_mixins.scss`, `_variables.scss`, `_breakpoints.scss` подключаются во все SCSS через `sassOptions.additionalData`;
- тема через `data-theme="light" | "dark"` и CSS Custom Properties; по умолчанию `dark`, поддерживается системная тема;
- mobile-first.

### i18n

- локали `ru`, `en`, `defaultLocale = 'en'`;
- локаль хранится в cookie `NEXT_LOCALE` (server action `setUserLocale`, срок — год);
- `request.ts` подгружает `messages/<locale>.json`;
- сообщения разложены по неймспейсам `common`, `pages`, `features`, `widgets`, `entities`;
- в URL нет префикса локали.

### Тесты

- Unit/component: Vitest + jsdom + Testing Library, файлы рядом с кодом;
- `tests/setup.ts` мокает `next/navigation`, `next-intl`, `IntersectionObserver`;
- E2E: Playwright, `tests/e2e/*.spec.ts` — 6 спек (`home`, `sign-in`, `sign-up`, `workout-create`, `workout-history`, `settings`) и общий `support.ts`; `playwright.config.ts` поднимает `pnpm dev` на `http://localhost:3000`.

### Скрипты

```bash
pnpm dev         # next dev
pnpm build       # next build
pnpm start       # next start
pnpm lint        # eslint
pnpm format      # prettier --write src
pnpm test        # playwright test
pnpm test:b      # playwright test --headed
pnpm vitest run  # unit-тесты
```

Дополнительно: в `next.config.ts` настроен rewrite `/api/v1/:path*` → `${API_URL}/:path*`; alias `@/*` → `./src/*` задан в `tsconfig.json` (и дублируется в `vitest.config.ts`).

## Сервис API

### Структура

```text
services/api/
├── src/
│   ├── main.ts                 # bootstrap, сессии, CSRF, CORS, prefix, swagger
│   ├── app.module.ts           # глобальные модули, pipe, filter, guard
│   ├── instrument.ts           # Sentry / GlitchTip
│   ├── swagger.config.ts
│   ├── common/                 # config/env, cursor, decorators, interceptor,
│   │                           # guards, exceptions, filters, utils
│   ├── core/
│   │   ├── cache/              # in-memory Map-кэш
│   │   └── database/           # Postgres Pool + Redis client + shutdown
│   └── modules/
│       ├── auth/
│       ├── users/
│       ├── workouts/
│       ├── exercises/          # клиент exercise-library + прокси-эндпоинт
│       └── health/
├── db/migrations/              # SQL-миграции
├── test/integration/
└── Dockerfile
```

### Граф модулей

```mermaid
flowchart TD
  App["AppModule"] --> Common["CommonModule (global)"]
  App --> Core["CoreModule (global)"]
  App --> Health["HealthModule"]
  App --> Auth["AuthModule"]
  App --> Users["UsersModule"]
  App --> Workouts["WorkoutsModule"]
  App --> Exercises["ExercisesModule"]

  Common --> Cursor["CursorModule"]
  Common --> Guards["GuardsModule"]
  Core --> DB["DatabaseModule"]
  Core --> Cache["CacheModule"]
  DB --> Pg["POSTGRES_POOL"]
  DB --> Redis["REDIS_CLIENT"]

  Auth --> Users
  Workouts --> Exercises
  Exercises --> Cache
  Exercises -->|"HTTP"| EL["exercise-library"]
```

### Эндпоинты

Все пути в таблице ниже указаны относительно глобального префикса `/api/v1` (например, `POST /auth/login` доступен по `/api/v1/auth/login`). Подробный контракт каждого эндпоинта — в [api.md](api.md).

| Метод | Путь | Особенности | Описание |
|---|---|---|---|
| `POST` | `/auth/register` | `Idempotent`, CSRF исключён | Регистрация, создаёт сессию |
| `POST` | `/auth/login` | CSRF исключён | Вход, создаёт сессию |
| `GET` | `/auth/me` | `SessionAuthGuard` | Текущий пользователь + CSRF-токен |
| `GET` | `/workouts` | `SessionAuthGuard` | История, cursor-пагинация, `lang` |
| `GET` | `/workouts/dates` | `SessionAuthGuard` | Уникальные даты тренировок пользователя (`YYYY-MM-DD`, по убыванию) |
| `GET` | `/workouts/exercises?slug=` | `SessionAuthGuard` | История выбранного упражнения за последний год: дата, тип и время отдыха, подходы |
| `POST` | `/workouts` | `Idempotent`, `SessionAuthGuard`, CSRF | Создание тренировки |
| `DELETE` | `/workouts/:id` | `SessionAuthGuard`, CSRF, `ParseUUIDPipe` | Удаление своей тренировки, `204`; чужая или несуществующая — `404` |
| `GET` | `/users/me/exercises?lang=` | `SessionAuthGuard` | Упражнения пользователя с локализованными названиями (используется на странице статистики) |
| `GET` | `/exercises?lang=` | — | Список упражнений из exercise-library; `lang` обязателен (`en\|ru`), значения по умолчанию нет |
| `GET` | `/health` | — | Terminus: Postgres + Redis |

Swagger UI (вне production) доступен по `/api/v1/docs`. Он подключается в `main.ts` и не входит в таблицу как обычный маршрут.

Успешный ответ: `{ success: true, data: ... }`.
Ошибка: `{ statusCode, code, message, timestamp }`, для Zod дополнительно `issues: [{ path, message }]`.

### Pipeline запроса

1. `NodeAdapter({ trustProxy: true })`
2. `nestjs-pino` — request id (`x-request-id`) и логирование
3. CORS: `origin: [FRONTEND_URL]`, `credentials: true`, `allowedHeaders`: `Content-Type`, `x-csrf-token`, `idempotency-key`
4. `express-session`: Redis (prefix `sess:`), cookie `connect.sid`, `httpOnly`, `maxAge` 1 день, `secure` в production, `sameSite: 'none'`
5. `csrf-sync`: токен из `x-csrf-token`, исключены `/auth/login` и `/auth/register`
6. Глобальные pipes: `RejectNullBytesPipe`, затем `ZodValidationPipe`
7. Глобальный `ThrottlerGuard` (100 запросов / 60 с)
8. Глобальный `AllExceptionsFilter`
9. В production — security headers, вне production — Swagger
10. Graceful shutdown: закрытие Redis (таймаут 3 с → `destroy()`) и `pg.Pool.end()`

> Порядок шагов приблизительный: фактически Swagger и security headers настраиваются в `main.ts` раньше CORS, сессий и CSRF; на поведение это не влияет.

### Аутентификация и сессии

- пароли — **Argon2id** (`memoryCost: 19456`, `timeCost: 2`, `parallelism: 1`), в БД хранится только хеш;
- после входа в сессию пишется `session.userId`, который проверяет `SessionAuthGuard`;
- CSRF-токен генерируется `csrf-sync` и возвращается в `data.csrfToken`;
- сессии хранятся в Redis, поэтому перезапуск API не разлогинивает пользователей.

### Идемпотентность

`@Idempotent()` подключает `IdempotencyInterceptor`:

- обязательный заголовок `Idempotency-Key` (иначе 400);
- ключ в Redis: `idempotency:<key>`;
- первый запрос: `SET key IN_PROGRESS NX EX 30`; повторный во время обработки → 409;
- успешный ответ сохраняется на 86400 секунд и возвращается при повторе;
- при ошибке ключ удаляется.

Применяется к `POST /auth/register` и `POST /workouts`.

### Cursor-пагинация

- ключ `CURSOR_KEY` — base64, ровно 32 байта;
- AES-256-GCM, случайный IV (12 байт) и auth tag; формат `base64url(iv + tag + ciphertext)`;
- внутри JSON `{ date, createdAt, id }`; невалидный или подделанный курсор → 400;
- сортировка `performed_on DESC, created_at DESC, id DESC`, фильтр `(performed_on, created_at, id) < (cursor.date, cursor.createdAt, cursor.id)`; `id` служит тай-брейкером.

### Кэш

`CacheService` — in-memory `Map` (не Redis): `get`, `set(key, data, ttlMs = 60_000)`, `del`. Используется для переводов упражнений, ключ `translations:lang=<en|ru>`, TTL из `ExercisesClient` — `60_000_000` мс (~16 ч 40 мин). Кэш живёт в памяти процесса и не разделяется между инстансами.

### Клиент exercise-library

- запрос: `EXERCISE_LIBRARY_URL + /api/v1/translations?lang=<lang>`;
- заголовки: `x-secret-key`, `x-request-id` (из CLS); таймаут 5 секунд;
- маппинг ошибок:

| Ситуация | Ответ API |
|---|---|
| 401 / 403 от сервиса | 500 «Ошибка конфигурации сервиса» |
| Прочие не-2xx | 502 |
| Timeout | 504 |
| Network / parse | 502 |
| Остальное | 500 |

- `getSlugs()` возвращает `Set<slug>` по английским переводам; перед созданием тренировки все `slug` проверяются на принадлежность справочнику.

### Композиция данных в тренировках

- `WorkoutsRepository.get` одним SQL-запросом с `json_agg` / `json_build_object` собирает упражнения и подходы;
- `WorkoutsService.get` подставляет названия из exercise-library вместо `slug`;
- `WorkoutsRepository.create` в транзакции вставляет `workouts`, затем `exercises`, затем `sets` (через `unnest` массивов).

### Схема БД

```mermaid
erDiagram
  users ||--o{ workouts : "owner_id"
  workouts ||--o{ exercises : "workout_id"
  exercises ||--o{ sets : "exercise_id + rest_type"

  users {
    uuid id PK
    citext name UK
    text password
    timestamptz created_at
  }

  workouts {
    uuid id PK
    uuid owner_id FK
    varchar name "nullable, до 40"
    varchar review
    varchar next_note
    date performed_on
    timestamptz created_at
  }

  exercises {
    uuid id PK
    uuid workout_id FK
    varchar slug
    varchar rest_type "base | custom"
    smallint rest_time
    smallint position
  }

  sets {
    uuid id PK
    uuid exercise_id FK
    varchar exercise_rest_type
    numeric weight
    smallint repetitions "nullable"
    smallint rest_time
    smallint position
  }
```

**Ключевые ограничения:**

- `users.name` — `citext`, уникальный, 3–50 символов, без пробелов по краям (`users_name_check`);
- `workouts.name` — `varchar(40)`, nullable, `check (name is null or name ~ '\S')`;
- `workouts.review` / `next_note` — до 500 символов, если заданы — не пустые;
- `exercises.slug` — `^[a-z0-9]+(-[a-z0-9]+)*$`, до 50;
- `exercises`: `base` требует `rest_time`, `custom` его запрещает; в `sets` наоборот;
- `sets` ссылается на `exercises (id, rest_type)` составным FK: колонка `sets.exercise_rest_type` дублирует `exercises.rest_type` и вместе с `exercise_id` гарантирует, что режим отдыха подхода (`rest_time`) согласован с режимом упражнения;
- `sets.repetitions` nullable, но `sets_weight_or_repetitions_check` требует заданный вес или повторения;
- уникальные позиции: `(workout_id, position)` и `(exercise_id, position)`;
- каскадное удаление: пользователь → тренировки → упражнения → подходы;
- индекс по `workouts (owner_id, performed_on, created_at, id)` под сортировку и курсор истории.

### Валидация DTO (Zod)

| Схема | Правила |
|---|---|
| `RegisterSchema` | `name` 3–50, один алфавит + цифры + `_`, NFKC; `password` 8–128; `confirmPassword` совпадает |
| `LoginSchema` | `login` 1–50, NFKC; `password` 1–128 |
| `GetWorkoutsSchema` | `limit` 1–100 (по умолчанию 20), `cursor` 1–512, `lang` `en\|ru` (по умолчанию `en`) |
| `CreateWorkoutSchema` | `name` nullable, trim, 1–40; `date` в формате `YYYY-MM-DD`, существующая и не позже текущей даты с запасом на максимальный часовой пояс `UTC+14`; `review`, `nextNote` до 500 (trim, пустое → `null`); `exercises` 1–50; `slug` 1–50; `timeMode` `base\|custom`; `sets` 1–50; `repetitions` 1–32767 (nullable); `weight` 0–99999.99 (до 2 знаков, nullable); время отдыха строкой `m:ss` (до 59:59) → секунды |

Для `base` время отдыха задаётся у упражнения, для `custom` — у каждого подхода (`superRefine`). Также должно быть задано хотя бы одно из полей: вес или повторения.

### Ошибки и логирование

- `AllExceptionsFilter` обрабатывает `AppError`, `ZodValidationException`, `HttpException`;
- для аутентификации есть собственные ошибки `InvalidCredentialsError` (`INVALID_CREDENTIALS`) и `UserAlreadyExistsError` (`USER_ALREADY_EXISTS`), которые использует `AuthService`;
- 5xx уходят в Sentry (`GLITCHTIP_DSN`), события без `in_app` фреймов отбрасываются; без DSN Sentry выключен;
- `nestjs-pino`: `debug` в dev, `info` в prod; redact `req.headers.cookie`, `req.body.password`;
- `ClsModule` пробрасывает request id, в том числе при вызове exercise-library.

### Скрипты

```bash
pnpm start:dev       # nest start --watch
pnpm start:prod      # node dist/main
pnpm build           # nest build
pnpm lint            # eslint
pnpm test            # vitest run (unit)
pnpm test:watch
pnpm test:cov
pnpm test:e2e        # интеграционные тесты
pnpm migrate:up
pnpm migrate:down
pnpm migrate:create
pnpm migrate:prod:up
```

Unit-тесты покрывают сервисы, DTO и пароли. Интеграционные: `auth.integration.spec.ts`, `workouts.integration.spec.ts`.

## Сервис exercise-library

### Структура

```text
services/exercise-library/
├── src/
│   ├── main.ts / app.module.ts / instrument.ts / swagger.config.ts
│   ├── common/                 # guards/api-key, exceptions, filters, utils
│   ├── core/database/          # только Postgres
│   └── modules/
│       ├── exercises/
│       ├── translations/
│       └── health/
├── db/
│   ├── migrations/             # SQL-миграции
│   ├── seeds/                  # 001_seed.sql, 002_..., 003_add-new-exercise-types.sql (28 упражнений)
│   └── seed.ts                 # запуск сидов
├── test/integration/
└── Dockerfile
```

Глобальные провайдеры: `ZodValidationPipe`, `ThrottlerGuard`, `ApiKeyGuard`.

### Эндпоинты

Все пути контроллеров под `/api/v1` защищены заголовком `x-secret-key` (глобальный `ApiKeyGuard`). Swagger (`/api/v1/docs`) обслуживается middleware и этот guard не проходит.

| Метод | Путь | Описание |
|---|---|---|
| `GET` | `/exercises` | Список `slug` из `exercise_types` |
| `GET` | `/translations?lang=en\|ru` | Список `{ slug, name }`, `lang` по умолчанию `en` |
| `GET` | `/health` | Terminus: Postgres |

Swagger UI (вне production) доступен по `/api/v1/docs`.

### Аутентификация сервис-сервис

`ApiKeyGuard` сравнивает `x-secret-key` с `SECRET_SERVICE_KEY`; при несовпадении — 401. API передаёт `EXERCISE_LIBRARY_KEY`. Healthcheck в docker-compose тоже передаёт ключ.

### Схема БД

```mermaid
erDiagram
  exercise_types ||--o{ exercise_type_translations : "slug"

  exercise_types {
    varchar slug PK
  }

  exercise_type_translations {
    varchar exercise_type_slug PK,FK
    varchar lang PK "ru | en"
    citext name
  }
```

- `slug` — `^[a-z0-9]+(-[a-z0-9]+)*$`, до 50; `lang` — только `ru` / `en`;
- `name` — `citext`, не пустой, короче 100;
- PK `(exercise_type_slug, lang)`, уникальность `(lang, name)`;
- каскадное обновление и удаление по slug.

### Сиды

Сиды лежат в `db/seeds/` и содержат 28 упражнений с переводами ru/en. `001_seed.sql` создаёт базовые 9: `wide-pull-up`, `medium-pull-up`, `wide-push-up`, `medium-push-up`, `military-push-up`, `diamond-push-up`, `squat`, `forward-lean-dip`, `upright-dip`.

`002_add-new-exercise-types.sql` добавляет ещё 8: `goblet-squat`, `kettlebell-romanian-deadlift`, `dead-hang`, `hand-gripper`, `kettlebell-swing`, `crunch`, `plank`, `jump-rope`.

`003_add-new-exercise-types.sql` добавляет ещё 11: `kettlebell-bent-over-row`, `kettlebell-two-hand-biceps-curl`, `dumbbell-lateral-raise`, `kettlebell-sumo-deadlift`, `weighted-medium-pull-up`, `weighted-dip`, `dumbbell-bent-over-reverse-fly`, `chin-up`, `decline-push-up`, `calf-raise`, `kettlebell-overhead-press`.

Сиды идемпотентны (`ON CONFLICT DO NOTHING / DO UPDATE`).

### Скрипты

```bash
pnpm start:dev
pnpm start:prod
pnpm build
pnpm lint
pnpm test
pnpm test:e2e
pnpm migrate:up
pnpm migrate:down
pnpm migrate:create
pnpm seed
pnpm seed:prod
```

## Mobile

Мобильный клиент пока стартовый шаблон Expo Router: каталога `src/` и экранов нет. Установлены `react-hook-form`, `zod`, `@hookform/resolvers`, `vitest` и тестовые библиотеки для React Native. Не установлены TanStack Query и Zustand, скрипта `test` нет. Целевая архитектура описана в `mobile/AGENTS.md`.

## Пользовательские сценарии

```mermaid
flowchart TD
  Start["/"] -->|"нет пользователя"| SignIn["/sign-in?redirectTo=..."]
  Start -->|"есть пользователь"| Actions

  SignIn -->|"успех"| Actions["Действия"]
  SignIn -->|"нет аккаунта"| SignUp["/sign-up"]
  SignUp -->|"успех"| Actions

  Actions --> New["/workouts/new — создание"]
  Actions --> Hist["/workouts — история"]
  Actions --> Stat["/statistics — календарь и график прогресса"]
  Actions --> Set["/settings — профиль, тема, язык"]

  New -->|"POST /workouts"| Hist
  Hist -->|"GET /workouts + cursor"| Hist
  Hist -->|"DELETE /workouts/:id"| Hist
```

**Создание тренировки:**

1. При желании указать название тренировки (до 40 символов).
2. При желании включить дату и ввести день / месяц / год; если не включать — будет сегодняшняя.
3. Добавить упражнение через модалку (выбор из `useExercisesQuery`).
4. Выбрать режим отдыха: `base` (на упражнение) или `custom` (на подход).
5. Вводить подходы строкой `повторения!вес` (например `12!80`) и подтверждать; должен быть задан вес или повторения.
6. При желании добавить заметку «на следующую тренировку» и отзыв.
7. Нажать «Создать тренировку» — отправится `POST /workouts` с CSRF-токеном и idempotency key.
8. При успехе произойдёт переход на `/`.

**Просмотр статистики:** на `/statistics` виден календарь активности по годам; ниже выбирается упражнение и открывается график прогресса за месяц, полгода или год (нужно минимум 5 дней с упражнением).

**Удаление тренировки:** в модалке тренировки на `/workouts` нажать кнопку удаления — после успеха произойдёт переход на `/workouts` и история обновится.

## Карта ключевых файлов

| Что | Где |
|---|---|
| Rewrite и SCSS-настройки | `frontend/next.config.ts` |
| Провайдеры и layout | `frontend/src/app/layout.tsx`, `frontend/src/app/_providers/*` |
| Браузерный API-клиент | `frontend/src/shared/api/api.ts` |
| Серверный `getMe` | `frontend/src/entities/user/lib/getMe.ts` |
| TanStack Query хуки | `frontend/src/entities/exercise/model/useExercisesQuery.ts`, `frontend/src/widgets/workoutHistory/model/useWorkoutsQuery.ts` |
| Страница статистики | `frontend/src/_pages/statisticsPage/`, `frontend/src/widgets/activityCalendar/`, `frontend/src/widgets/exerciseProgress/` |
| Удаление тренировки | `frontend/src/features/deleteWorkout/` |
| Создание тренировки (UI) | `frontend/src/features/createWorkout/ui/WorkoutCreate.tsx` |
| Логика создания | `frontend/src/features/createWorkout/model/useWorkoutCreate.ts`, `useCreateWorkout.ts` |
| i18n | `frontend/src/shared/config/i18n/*` |
| Темы | `frontend/src/shared/styles/_themes.scss`, `frontend/src/features/themeSwitch/ui/ThemeProvider.tsx` |
| Bootstrap API | `services/api/src/main.ts`, `services/api/src/app.module.ts` |
| Сессии / CSRF | `services/api/src/main.ts`, `services/api/src/common/guards/session-auth.ts` |
| Идемпотентность | `services/api/src/common/interceptors/idempotency.ts` |
| Курсор | `services/api/src/common/cursor/cursor.service.ts` |
| Клиент exercise-library | `services/api/src/modules/exercises/exercises.client.ts` |
| Тренировки (логика) | `services/api/src/modules/workouts/workouts.service.ts` |
| Тренировки (SQL) | `services/api/src/modules/workouts/workouts.repository.ts` |
| Схема БД API | `services/api/db/migrations/1795531516179_init.sql` |
| Схема БД exercise-library | `services/exercise-library/db/migrations/1795529593444_init.sql` |
| Сиды | `services/exercise-library/db/seeds/*.sql` |
| API-ключ exercise-library | `services/exercise-library/src/common/guards/api-key.ts` |
| Dev-инфраструктура | `docker-compose.yml` |
| Test-инфраструктура | `docker-compose.test.yml` |
| CI/CD | `.github/workflows/*.yml` |

## Roadmap

- **Mobile-клиент.** Сейчас это стартовый шаблон Expo (см. `mobile/AGENTS.md`). Мобильный клиент пойдёт напрямую в API, минуя Next.js rewrite, CORS уже допускает заголовки `x-csrf-token` и `idempotency-key`, но `origin` ограничен `FRONTEND_URL`. Остаётся продумать хранение cookie сессии и CSRF-токена в мобильном клиенте.
- **Общий кэш переводов.** `CacheService` хранит данные в памяти процесса; при нескольких инстансах API имеет смысл перенести кэш в Redis.

Контракт API (запросы, ответы, ошибки) — в [api.md](api.md). Инфраструктура и CI/CD — в [ops.md](ops.md).
