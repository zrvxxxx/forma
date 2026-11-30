## 1. Что это за проект

`forma` — приложение для создания тренировок и отслеживания прогресса.

Основные возможности, которые уже видны в коде:

- регистрация и вход по логину/паролю;
- создание тренировки: дата, упражнения, подходы (вес/повторения), время отдыха;
- режимы отдыха на упражнении (`base`) и на каждом подходе (`custom`);
- заметка «на следующую тренировку» и отзыв о тренировке;
- история тренировок с бесконечной подгрузкой по курсору и группировкой по месяцам;
- справочник упражнений с переводами (en/ru) в отдельном сервисе;
- светлая/тёмная тема, смена языка (en/ru), настройки профиля.

Репозиторий состоит из трёх независимых частей:

```text
/
├── frontend/                 # Next.js веб-приложение
├── mobile/                   # Expo/React Native приложение (пока заготовка)
├── services/
│   ├── api/                  # основной backend API (NestJS)
│   └── exercise-library/     # справочник упражнений (NestJS, отдельный сервис и БД)
├── docker-compose.yml        # dev-инфраструктура
├── docker-compose.test.yml   # окружение для интеграционных тестов в CI
├── .github/workflows/        # CI/CD
├── AGENTS.md                 # правила для агентов/разработки
├── opencode.jsonc            # конфиг opencode (MCP context7, playwright)
├── renovate.json             # Renovate, baseBranches: dev
└── README.ts                 # этот файл
```

Каждый проект (`frontend`, `mobile`, `services/api`, `services/exercise-library`) — самостоятельный:

- свой `package.json`;
- свой `pnpm-lock.yaml`;
- свой `pnpm-workspace.yaml` (только настройки `allowBuilds`, это **не** workspace-монорепа);
- свои скрипты, зависимости и конфигурация.

Пакетный менеджер — **pnpm**. В `packageManager` проектов указан `pnpm@12.16.1`, CI использует `12.16.1` (в корневом `AGENTS.md` при этом написано `12.3.4`).

---

## 2. Технологический стек

### 2.1 frontend (веб)

| Категория | Технологии |
|---|---|
| Фреймворк | Next.js `16.3.4`, App Router, React Compiler (`reactCompiler: true`) |
| UI | React `19.2.8`, Server Components по умолчанию |
| Язык | TypeScript `5`, strict, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnusedLocals/Parameters` |
| Стили | SCSS Modules (`sass`), CSS Custom Properties, mobile-first |
| Server state | TanStack Query `5.107.1` |
| Формы | React Hook Form `7.88.0` + `@hookform/resolvers` |
| Валидация | Zod `4.6.2` |
| i18n | `next-intl` `4.15.1` (ru/en, cookie `NEXT_LOCALE`) |
| Тема | `next-themes` `0.4.6`, атрибут `data-theme`, темы light/dark, по умолчанию dark |
| Архитектура | Feature-Sliced Design (FSD) |
| Тесты | Vitest `5` + Testing Library + jsdom; Playwright `1.63` для e2e |
| Линт/формат | ESLint 9 (`eslint-config-next`), Prettier 3.9.6 |

Особенности:

- rewrites в `next.config.ts`: `/api/v1/:path*` → `${process.env.API_URL}/:path*`;
- SCSS-переменные/миксины/брейкпоинты автоматически подключаются во все SCSS через `sassOptions.additionalData`;
- alias `@/*` → `./src/*`;
- Zustand в `AGENTS.md` заявлен, но в `package.json` **не установлен** и не используется.

### 2.2 services/api (основной backend)

| Категория | Технологии |
|---|---|
| Фреймворк | NestJS `12.x`, `@nestjs/platform-node` (`NodeAdapter`, `trustProxy: true`) |
| Язык | TypeScript `6`, ESM (`type: module`), импорты с `.js` |
| Валидация | Zod 4 + `nestjs-zod` (`ZodValidationPipe`, `createZodDto`) |
| БД | PostgreSQL 16, драйвер `pg` (`Pool`), миграции `node-pg-migrate` (SQL) |
| Кэш/сессии | Redis 6/8 (`redis`), `express-session` + `connect-redis` |
| Аутентификация | сессии в Redis, cookie `connect.sid`, CSRF (`csrf-sync`) |
| Пароли | Argon2id (`argon2`) |
| HTTP-защита | `@nestjs/throttler` (100 req / 60 s), security headers в prod |
| Логирование | `nestjs-pino` + `pino-http`, request-id (`x-request-id`), redact cookie/password |
| Ошибки | глобальный `AllExceptionsFilter`, Sentry (`@sentry/nestjs`) / GlitchTip |
| Health | `@nestjs/terminus` (Postgres + Redis) |
| Документация | Swagger (`@nestjs/swagger`) в non-production на `/api/v1/docs` |
| Тесты | Vitest (unit + integration), Supertest |
| Модули/алиасы | `#database/*`, `#exceptions/*`, `#cursor/*`, `#pipes/*`, `#guards/*`, `#decorators/*` |

### 2.3 services/exercise-library (справочник упражнений)

| Категория | Технологии |
|---|---|
| Фреймворк | NestJS `12.x`, `@nestjs/platform-node` (`NodeAdapter`) |
| Язык | TypeScript `6`, ESM |
| Валидация | Zod 4 + `nestjs-zod` |
| БД | отдельный PostgreSQL 16, драйвер `pg`, миграции `node-pg-migrate` |
| Защита | глобальный `ApiKeyGuard` по заголовку `x-secret-key` + Throttler |
| Логирование | `nestjs-pino`, request-id |
| Ошибки | `AllExceptionsFilter`, Sentry / GlitchTip |
| Health | Terminus (только Postgres) |
| Документация | Swagger в non-production на `/api/v1/docs` |
| Сиды | `db/seed.ts` + `db/seeds/001_seed.sql` |
| Тесты | Vitest (unit + integration), Supertest |

Redis в exercise-library **не используется**.

### 2.4 mobile

Фактически это чистый Expo-стартер, бизнес-кода ещё нет:

- Expo `~57.0.22`, React Native `0.86.3`, Expo Router `~57.0.21`, React `19.2.3`;
- TypeScript `~6.0.3`, strict, alias `@/*` → `./src/*`;
- в `tsconfig` есть `./src/*`, но каталога `src/` в репозитории **нет**;
- есть только `assets/`, `scripts/reset-project.js`, конфиги и `app.json`;
- `app.json`: `scheme: mobile`, typed routes, react compiler;
- в `AGENTS.md` заявлены FSD, TanStack Query, Zustand, React Hook Form, Zod, но в `package.json` **нет** `@tanstack/react-query`, `zustand` и т.п. (есть только `@hookform/resolvers`, `react-hook-form`, `zod`);
- установлены `vitest`, `@testing-library/react-native`, но скрипта `test` нет.

---

## 3. Высокоуровневая архитектура

Проект построен как набор независимых сервисов. Браузер общается только с Next.js;
Next.js проксирует API-запросы к основному API; API ходит в exercise-library по HTTP с секретным ключом.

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
    ELPG[("PostgreSQL exercise_test :5433")]
  end

  Web -->|"браузер: /api/v1/* (rewrite)"| API
  Web -.->|"SSR: getMe напрямую в API_URL"| API
  Mob -.->|"ещё не подключён"| API
  API -->|"pg Pool"| PG
  API -->|"сессии + идемпотентность"| R
  API -->|"HTTP + x-secret-key"| EL
  EL -->|"pg Pool"| ELPG
```

Принципы, которые видны в коде:

- **database per service**: у API своя БД, у exercise-library своя; общих таблиц нет;
- **никаких прямых зависимостей между БД сервисов** — только HTTP;
- exercise-library не знает про тренировки, API не хранит названия упражнений;
- справочник упражнений — источник истины для `slug` и переводов `en/ru`;
- API обогащает тренировки названиями упражнений, полученными из exercise-library.

---

## 4. Как сервисы общаются

### 4.1 Общая схема HTTP-вызовов

```mermaid
flowchart TD
  Browser["Браузер"] -->|"POST /api/v1/auth/*"| Next["Next.js rewrite"]
  Browser -->|"GET/POST /api/v1/workouts"| Next
  Browser -->|"GET /api/v1/exercises"| Next
  Next -->|"API_URL"| API["API"]

  API -->|"GET /api/v1/translations?lang"| EL["exercise-library"]
  API -->|"GET/POST /api/v1/..."| API
  API -->|"Проверка слагов"| EL

  API -->|"users/me"| PG1[("API PostgreSQL")]
  API -->|"sessions, idempotency"| Redis[("Redis")]
  EL -->|"exercise_types, translations"| PG2[("EL PostgreSQL")]
```

### 4.2 Регистрация

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant N as Next.js
  participant A as API
  participant R as Redis
  participant P as PostgreSQL (API)

  B->>N: форма регистрации (React Hook Form + Zod)
  N->>A: POST /api/v1/auth/register (Idempotency-Key)
  A->>R: SET idempotency:<key> NX EX 30
  A->>P: SELECT EXISTS user by name
  alt имя занято
    A-->>N: 409
  else имя свободно
    A->>A: Argon2id hash(password)
    A->>P: INSERT INTO users
    A->>R: создать сессию sess:<sid> (express-session)
    A-->>N: 201 { success, data: { user, csrfToken } } + Set-Cookie connect.sid
    N-->>B: setUser + redirect
  end
```

### 4.3 Вход и получение текущего пользователя

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant N as Next.js
  participant A as API
  participant R as Redis
  participant P as PostgreSQL (API)

  B->>N: форма входа
  N->>A: POST /api/v1/auth/login
  A->>P: SELECT user by name
  A->>A: argon2.verify
  A->>R: сессия sess:<sid>
  A-->>N: 200 { success, data: { user, csrfToken } } + cookie
  N-->>B: setUser + redirect

  Note over N,A: При SSR layout вызывает getMe()
  N->>N: читает cookie connect.sid
  N->>A: GET /api/v1/auth/me (Cookie: connect.sid=...)
  A->>R: сессия
  A->>P: SELECT name FROM users
  A-->>N: { success, data: { user, csrfToken } }
  N-->>B: UserProvider(initialData) + syncCsrfToken()
```

### 4.4 Создание тренировки

```mermaid
sequenceDiagram
  autonumber
  participant C as Client (WorkoutCreate)
  participant A as API
  participant R as Redis
  participant E as exercise-library
  participant P as PostgreSQL (API)

  C->>A: POST /api/v1/workouts (x-csrf-token, Idempotency-Key)
  A->>A: SessionAuthGuard (session.userId)
  A->>A: csrf-sync проверка
  A->>R: idempotency lock (NX EX 30)
  A->>E: GET /api/v1/translations?lang=en (x-secret-key)
  E-->>A: [{ slug, name }]
  A->>A: проверить, что все slug известны
  A->>P: BEGIN
  A->>P: INSERT workouts
  A->>P: INSERT exercises (по позициям)
  A->>P: INSERT sets (unnest-массивами)
  A->>P: COMMIT
  A->>R: сохранить успешный ответ (EX 86400)
  A-->>C: 201 { success: true }
```

### 4.5 История тренировок

```mermaid
sequenceDiagram
  autonumber
  participant C as Client (useInfiniteQuery)
  participant A as API
  participant P as PostgreSQL (API)
  participant E as exercise-library

  C->>A: GET /api/v1/workouts?limit=20&cursor=...&lang=ru
  A->>A: SessionAuthGuard + дешифровка cursor
  A->>P: SELECT workouts + json_agg(exercises + sets)
  P-->>A: строки с nested JSON
  A->>E: GET /api/v1/translations?lang=ru (или in-memory cache)
  E-->>A: [{ slug, name }]
  A->>A: подставить name вместо slug
  A->>A: закодировать next_cursor (AES-256-GCM)
  A-->>C: { success, data: { workouts, next_cursor? } }
  C->>C: select: flatMap(pages), getNextPageParam = next_cursor
```

### 4.6 Получение списка упражнений

```mermaid
sequenceDiagram
  autonumber
  participant C as Client (useExercisesQuery)
  participant A as API
  participant E as exercise-library

  C->>A: GET /api/v1/exercises?lang=en
  A->>A: CacheService.get("translations:lang=en")
  alt есть в памяти и не истекло
    A-->>C: закэшированные данные
  else нет
    A->>E: GET /api/v1/translations?lang=en (x-secret-key, x-request-id, timeout 5s)
    E-->>A: { success, data: [{ slug, name }] }
    A->>A: CacheService.set(..., ~16.7 ч)
    A-->>C: { success, data: [...] }
  end
```

### 4.7 Health-check

```mermaid
flowchart LR
  Probe["Docker / Render healthcheck"] --> APIHealth["GET /api/v1/health"]
  APIHealth --> PGCheck["Postgres: SELECT 1"]
  APIHealth --> RedisCheck["Redis: PING"]
  Probe --> ELHealth["GET /api/v1/health (x-secret-key)"]
  ELHealth --> ELPGCheck["Postgres: SELECT 1"]
```

---

## 5. Frontend

### 5.1 FSD-слои

```mermaid
flowchart TD
  App["src/app — только Next.js routing"] --> Pages["src/_pages — реализация страниц"]
  Pages --> Widgets["src/widgets — композиция блоков"]
  Widgets --> Features["src/features — пользовательские действия"]
  Features --> Entities["src/entities — доменные сущности"]
  Entities --> Shared["src/shared — UI, api, lib, config, styles"]
```

Каталог страниц называется `_pages` (с подчёркиванием), чтобы не конфликтовать с зарезервированным `pages` в Next.js.
В `src/app` находятся только тонкие route-файлы, которые рендерят страницы из `src/_pages`.

### 5.2 Роутинг

| URL | Файл `src/app` | Страница `src/_pages` |
|---|---|---|
| `/` | `page.tsx` | `homePage` |
| `/settings` | `settings/page.tsx` | `settingsPage` |
| `/workouts` | `workouts/page.tsx` | `workoutHistoryPage` |
| `/workouts/new` | `workouts/new/page.tsx` | `workoutCreatePage` |
| `/sign-in` | `(auth)/sign-in/page.tsx` | `signInPage` |
| `/sign-up` | `(auth)/sign-up/page.tsx` | `signUpPage` |
| `*` | `not-found.tsx` | `notFound` |

Группа `(auth)` — route group, на URL не влияет.

### 5.3 Провайдеры (layout)

`src/app/layout.tsx` (Server Component):

1. `getLocale()` / `getMessages()` из next-intl;
2. `getMe()` — серверный запрос в API за текущим пользователем и CSRF-токеном;
3. дерево провайдеров:

```text
QueryProvider (TanStack Query)
└── NextIntlClientProvider (next-intl)
    └── ThemeProvider (next-themes, data-theme)
        └── UserProvider (user + csrfToken в React Context)
            └── {children}
```

### 5.4 Слой API на фронтенде

Два разных пути:

1. **Браузерные запросы** — `src/shared/api/api.ts`:
   - всегда `fetch('/api/v1/...')`, то есть на тот же origin;
   - Next.js rewrite проксирует на `API_URL`;
   - `credentials: 'include'` — cookie сессии;
   - для `POST/PUT/PATCH/DELETE` добавляет `x-csrf-token`;
   - `AbortSignal.timeout(10000)`;
   - возвращает `{ success, ... }` вместо throw;
   - сетевые ошибки/таймауты/не-JSON превращаются в объект с `code` (`NETWORK_ERROR`, `ABORT_ERROR`, `SERVER_ERROR`).

2. **Серверный запрос `getMe`** — `src/entities/user/lib/getMe.ts`:
   - `import 'server-only'`;
   - читает cookie `connect.sid` через `next/headers`;
   - вызывает `${process.env.API_URL}/auth/me` напрямую, передавая `Cookie`;
   - обёрнут в React `cache()`.

`src/shared/lib/ApiError.ts` — типизированная ошибка (`message`, `code`, `status`), используется в мутациях.
Мутации (`useSignIn`, `useSignUp`, `useCreateWorkout`) преобразуют `{ success: false }` в `ApiError` и показывают перевод по `code`.

### 5.5 Аутентификация и CSRF на клиенте

- Сервер получает `user` + `csrfToken` и кладёт их в `UserProvider`;
- `UserProvider` вызывает `syncCsrfToken(...)`, который сохраняет токен в module-level переменную в `shared/api/api.ts`;
- каждая мутация автоматически отправляет `x-csrf-token`;
- `useIdempotentKey()` генерирует стабильный `crypto.randomUUID()` на время жизни компонента и отправляет его в `idempotency-key` (регистрация, создание тренировки);
- ссылки навигации (`HomeNavigation`) при отсутствии пользователя ведут на `/sign-in?redirectTo=...`;
- отдельного `middleware.ts` для защиты маршрутов нет — фактическая проверка сессии происходит на API.

### 5.6 Управление состоянием

| Тип состояния | Инструмент |
|---|---|
| Server state (API, кэш, мутации) | TanStack Query |
| Глобальное клиентское состояние (текущий пользователь) | React Context (`UserProvider`) |
| Локальное состояние компонентов/форм | `useState` + React Hook Form |
| Zustand | заявлен в `AGENTS.md`, но не установлен/не используется |

Запросы:

- `useExercisesQuery` — `useQuery(['exercises'])`, `staleTime` 1 час;
- `useWorkoutsQuery` — `useInfiniteQuery(['workouts'])`, `getNextPageParam` из `next_cursor`;
- при смене языка инвалидируется `['exercises']`.

### 5.7 Сущности, фичи, виджеты

**entities**

- `exercise`: типы, API `GET /exercises`, `useExercisesQuery`, модалка добавления упражнения, блок упражнения;
- `set`: типы, схема ввода подхода, `SetInput`, парсинг строки `повторения!вес`, таймер отдыха;
- `rest`: типы, модалка ввода времени отдыха;
- `workout`: типы, API `GET /workouts`, карточка тренировки, модалка с деталями;
- `user`: `userApi.me`, серверный `getMe`.

**features**

- `signIn`: форма входа, схема Zod, `useSignIn` (mutation);
- `signUp`: форма регистрации, схема Zod, `useSignUp` (mutation + idempotency key);
- `createWorkout`: создание тренировки, управление упражнениями/подходами/датой/заметками, `useCreateWorkout`;
- `changeLocale`: смена языка через server action `setUserLocale`;
- `themeSwitch`: переключатель темы + `ThemeProvider`.

**widgets**

- `homeNavigation` — главное меню;
- `workoutHistory` — история с IntersectionObserver и бесконечной подгрузкой;
- `profileSettings`, `themeSettings`, `localeSettings` — блоки страницы настроек.

**shared**

- `api` — единый fetch-клиент;
- `config/i18n` — локали, сообщения, request config, server actions;
- `lib` — `ApiError`, парсеры;
- `model/useIdempotentKey`;
- `styles` — reset, themes, mixins, variables, breakpoints, utilities;
- `ui` — Container, Header, Input, кнопки, иконки, модальные части, Empty и т.д.

### 5.8 Формы и валидация

- все формы на React Hook Form + `zodResolver`;
- схемы создаются фабриками, принимающими `t` для локализованных сообщений:
  - `createSignInSchema`, `createSignUpSchema`, `createWorkoutDateSchema`,
  - `createExerciseAddModalSchema`, `createSetInputSchema`, `createRestTimeAddModalSchema`;
- логин: 3–32 символа для регистрации (на бэкенде до 50), один алфавит + цифры + `_`, NFKC-нормализация;
- пароль: 8–128;
- подход вводится строкой `повторения!вес` (например `12!80`), парсится `parser`;
- дата тренировки вводится тремя полями (день/месяц/год) и проверяется на реальность даты.

### 5.9 Стили и темы

- SCSS Modules для компонентов;
- глобальные стили: `_reset.scss`, `_themes.scss`, `_utilities.scss`;
- тема через `data-theme="light" | "dark"` и CSS Custom Properties;
- по умолчанию `dark`, поддержка системной темы (`enableSystem`);
- в `next.config.ts` во все SCSS автоматически добавляются `_mixins.scss`, `_variables.scss`, `_breakpoints.scss`;
- mobile-first подход.

### 5.10 i18n

- локали: `ru`, `en`; `defaultLocale = 'en'`;
- текущая локаль хранится в cookie `NEXT_LOCALE`;
- `request.ts` читает cookie и подгружает `messages/<locale>.json`;
- `actions.ts` — server action `setUserLocale` пишет cookie на год;
- сообщения разложены по неймспейсам `common`, `pages`, `features`, `widgets`, `entities`;
- URL не содержит префикса локали (не `/[locale]/...`).

### 5.11 Тесты

- Unit/component: Vitest + jsdom + Testing Library; файлы рядом с кодом (`*.test.ts`, `*.test.tsx`);
- `tests/setup.ts` мокает `next/navigation`, `next-intl`, `IntersectionObserver`;
- E2E: Playwright, `tests/e2e/*.spec.ts` (`home`, `sign-in`, `sign-up`, `workout-create`);
- `playwright.config.ts` поднимает `pnpm dev` на `http://localhost:3000`;
- в CI запускается `pnpm vitest run` (отдельного скрипта `vitest` в `package.json` нет).

### 5.12 Скрипты frontend

```bash
pnpm dev         # next dev
pnpm build       # next build
pnpm start       # next start
pnpm lint        # eslint
pnpm format      # prettier --write src
pnpm test        # playwright test
pnpm test:b      # playwright test --headed
```

### 5.13 Переменные окружения frontend

- `API_URL` — базовый URL API, включая `/api/v1` (используется и в rewrite, и в серверном `getMe`).

---

## 6. services/api

### 6.1 Структура

```text
services/api/
├── src/
│   ├── main.ts                     # bootstrap, сессии, CSRF, CORS, prefix, swagger
│   ├── app.module.ts               # глобальные модули, pipe, filter, guard
│   ├── instrument.ts               # Sentry/GlitchTip
│   ├── swagger.config.ts
│   ├── common/
│   │   ├── config/env.ts           # Zod-валидация env
│   │   ├── common.module.ts
│   │   ├── cursor/                 # AES-256-GCM курсор
│   │   ├── decorators/idempotent.ts
│   │   ├── interceptor/idempotency.ts
│   │   ├── guards/session-auth.ts
│   │   ├── exceptions/app.ts
│   │   ├── filters/all-exceptions.ts
│   │   └── utils/request-id.ts
│   ├── core/
│   │   ├── core.module.ts
│   │   ├── cache/                  # in-memory Map-кэш
│   │   └── database/               # Postgres Pool + Redis client + shutdown
│   └── modules/
│       ├── auth/
│       ├── users/
│       ├── workouts/
│       ├── exercises/              # клиент exercise-library + прокси-эндпоинт
│       └── health/
├── db/migrations/                  # SQL-миграции
├── test/integration/               # integration-тесты
├── Dockerfile
└── package.json
```

### 6.2 Граф модулей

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

### 6.3 Эндпоинты

Все пути под глобальным префиксом `/api/v1`.

| Метод | Путь | Guard / особенности | Описание |
|---|---|---|---|
| `POST` | `/auth/register` | `Idempotent`, CSRF исключён | регистрация, создаёт сессию, возвращает `user` + `csrfToken` |
| `POST` | `/auth/login` | CSRF исключён | вход, создаёт сессию, возвращает `user` + `csrfToken` |
| `GET` | `/auth/me` | `SessionAuthGuard` | текущий пользователь + CSRF-токен |
| `GET` | `/workouts` | `SessionAuthGuard` | история тренировок, cursor-пагинация, `lang` |
| `POST` | `/workouts` | `Idempotent`, `SessionAuthGuard`, CSRF | создание тренировки |
| `GET` | `/exercises` | — | прокси-список упражнений из exercise-library |
| `GET` | `/health` | — | Terminus: Postgres + Redis |
| `GET` | `/docs` | non-production | Swagger UI |

Формат успешного ответа — `{ success: true, data: ... }`.
Формат ошибки — `{ statusCode, code, message, timestamp }`, для Zod — плюс `issues: [{ path, message }]`.

### 6.4 Обработка запроса (middleware / pipeline)

1. `NodeAdapter({ trustProxy: true })`;
2. `nestjs-pino` — request id (`x-request-id`) и логирование;
3. CORS: `origin: [FRONTEND_URL]`, `credentials: true`, `allowedHeaders: ['Content-Type']`;
4. `express-session`:
   - store — Redis (`RedisStore`, prefix `sess:`),
   - cookie `connect.sid`,
   - `httpOnly`, `maxAge` 1 день, `secure` в production, `sameSite: 'none'`;
5. `csrf-sync`:
   - токен из заголовка `x-csrf-token`,
   - исключения: `/api/v1/auth/login`, `/api/v1/auth/register`;
6. глобальный `ZodValidationPipe`;
7. глобальный `ThrottlerGuard` (100 запросов / 60 секунд);
8. глобальный `AllExceptionsFilter`;
9. в production — `app.useSecurityHeaders()`, в dev — Swagger;
10. graceful shutdown: закрытие Redis (таймаут 3 с → `destroy()`) и `pg.Pool.end()`.

### 6.5 Аутентификация и сессии

- пароли хешируются **Argon2id**: `memoryCost: 19456`, `timeCost: 2`, `parallelism: 1`;
- в `users.password` хранится только хеш;
- после регистрации/входа в сессию пишется `session.userId`;
- `SessionAuthGuard` проверяет `req.session.userId`;
- CSRF-токен генерируется `csrf-sync` и возвращается клиенту в `data.csrfToken`;
- сессии хранятся в Redis, поэтому перезапуск API не разлогинивает пользователей.

> Важно: в `AGENTS.md` для API написано «JWT + HTTP-only cookies», но фактическая реализация — **серверные сессии** (`express-session` + Redis), без JWT.

### 6.6 Идемпотентность

`@Idempotent()` вешает `IdempotencyInterceptor`:

- обязательный заголовок `Idempotency-Key` (иначе 400);
- ключ Redis: `idempotency:<key>`;
- первый запрос: `SET key IN_PROGRESS NX EX 30`;
- повторный во время обработки: 409;
- успешный ответ сохраняется на 86400 секунд и возвращается повторно;
- при ошибке ключ удаляется.

Применяется к:

- `POST /auth/register`;
- `POST /workouts`.

`POST /auth/login` — без идемпотентности.

### 6.7 Cursor-пагинация

`Cursor` сервис:

- ключ `CURSOR_KEY` — base64, ровно 32 байта;
- шифрование AES-256-GCM, случайный IV (12 байт), auth tag;
- формат: `base64url(iv + tag + ciphertext)`;
- внутри JSON `{ date, createdAt }`;
- невалидный/подделанный курсор → 400.

Репозиторий тренировок сортирует `performed_on DESC, created_at DESC` и фильтрует
`(performed_on, created_at) < (cursor.date, cursor.createdAt)`.
Индекс в миграции: `workouts (owner_id, performed_on, id)`.

### 6.8 Кэш

`CacheService` — **in-memory** `Map` (не Redis):

- `get`, `set(key, data, ttlMs = 60_000)`, `del`;
- используется для переводов упражнений;
- ключ: `translations:lang=<en|ru>`;
- TTL при сохранении из `ExercisesClient`: `60_000_000` мс (~16 ч 40 мин);
- кэш живёт в памяти процесса API и не шарится между инстансами.

### 6.9 Клиент exercise-library (`ExercisesClient`)

- URL: `EXERCISE_LIBRARY_URL + /api/v1/translations?lang=<lang>`;
- заголовки: `x-secret-key: EXERCISE_LIBRARY_KEY`, `x-request-id` из CLS;
- таймаут 5 секунд;
- маппинг ошибок:
  - 401/403 → 500 «Ошибка конфигурации сервиса»;
  - прочие не-2xx → 502 «сервис не отвечает»;
  - timeout → 504;
  - network/parse → 502;
  - остальное → 500;
- `getSlugs()` берёт английские переводы и возвращает `Set<slug>`;
- перед созданием тренировки все `slug` проверяются на принадлежность справочнику.

### 6.10 Композиция данных в тренировках

Фактически используется не «чистая API Composition», а комбинация:

- репозиторий `WorkoutsRepository.get` делает один SQL-запрос с `json_agg`/`json_build_object`
  и подзапросами по `exercises` и `sets`;
- `WorkoutsService.get` затем обогащает `slug` названиями из exercise-library;
- `WorkoutsRepository.create` выполняет транзакцию: `INSERT workouts`, затем `INSERT exercises`,
  затем `INSERT sets` через `unnest` массивов;
- записи подходов в JSON: `id`, `weight`, `repetitions`, `restTime`.

### 6.11 Схема БД API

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
    smallint repetitions
    smallint rest_time
    smallint position
  }
```

Ключевые ограничения:

- `users.name` — `citext`, уникальный, обрезанный, 1–50 символов;
- `workouts.review` / `next_note` — до 500 символов, если заданы — не пустые;
- `exercises.slug` — `^[a-z0-9]+(-[a-z0-9]+)*$`, до 50;
- `exercises`: `base` требует `rest_time`, `custom` — запрещает;
- `sets`: `custom` требует `rest_time`, `base` — запрещает;
- `sets` ссылается на `exercises (id, rest_type)` составным FK;
- уникальность позиций: `(workout_id, position)` и `(exercise_id, position)`;
- каскадное удаление: пользователь → тренировки → упражнения → подходы;
- индекс `workouts_owner_performed_id_idx (owner_id, performed_on, id)`.

### 6.12 Валидация DTO (Zod)

- `RegisterSchema`: `name` 3–50, один алфавит + цифры + `_`, NFKC; `password` 8–128; `confirmPassword` совпадает;
- `LoginSchema`: `login` 1–50, NFKC; `password` 1–128;
- `GetWorkoutsSchema`: `limit` 1–100 (по умолчанию 20), `cursor` 1–512, `lang` `en|ru` (по умолчанию `en`);
- `CreateWorkoutSchema`:
  - `date` строго `YYYY-MM-DD` и реально существующая;
  - `review`, `nextNote` — до 500, trim, пустое → `null`;
  - `exercises` 1–50;
  - `slug` 1–50;
  - `timeMode` `base|custom`;
  - `sets` 1–50;
  - `repetitions` 1–32767;
  - `weight` 0–99999.99, до 2 знаков, nullable;
  - время отдыха строкой `m:ss` (макс. 59:59) → секунды;
  - `superRefine`: для `base` время задаётся у упражнения, для `custom` — у каждого подхода.

### 6.13 Ошибки и логирование

- `AllExceptionsFilter` обрабатывает `AppError`, `ZodValidationException`, `HttpException`;
- 5xx отправляются в Sentry (`GLITCHTIP_DSN`), фильтр отбрасывает события без `in_app` фреймов;
- `nestjs-pino`: уровень `debug` в dev, `info` в prod; redact `req.headers.cookie`, `req.body.password`;
- `ClsModule` генерирует/пробрасывает request id, используется и при вызове exercise-library;
- заголовок `x-request-id` возвращается клиенту.

### 6.14 Health, Swagger, безопасность

- `/api/v1/health` проверяет Postgres (`SELECT 1`) и Redis (`PING`, проверка `isOpen`);
- Swagger доступен только вне production, `/api/v1/docs`;
- в production включаются security headers;
- `Sentry.init` выключен, если не задан `GLITCHTIP_DSN`.

### 6.15 Переменные окружения API

| Переменная | Назначение |
|---|---|
| `NODE_ENV` | `development` / `production` / `test` |
| `PORT` | порт (по умолчанию 3000) |
| `POSTGRES_URL` | `postgresql://...` |
| `REDIS_URL` | `redis://...` / `rediss://...` |
| `SESSION_SECRET` | секрет сессий |
| `CURSOR_KEY` | base64-ключ 32 байта для AES-256-GCM |
| `EXERCISE_LIBRARY_URL` | URL exercise-library |
| `EXERCISE_LIBRARY_KEY` | общий секрет (`x-secret-key`) |
| `FRONTEND_URL` | origin для CORS |
| `GLITCHTIP_DSN` | Sentry/GlitchTip DSN (опционально) |
| `APP_VERSION` | release для Sentry (опционально) |

Валидируются Zod-схемой `envSchema` при старте.

### 6.16 Тесты и скрипты API

```bash
pnpm start:dev     # nest start --watch
pnpm start:prod    # node dist/main
pnpm build         # nest build
pnpm lint          # eslint
pnpm test          # vitest run (unit)
pnpm test:watch
pnpm test:cov
pnpm test:e2e      # vitest run --config ./vitest.config.integration.ts
pnpm migrate:up
pnpm migrate:down
pnpm migrate:create
pnpm migrate:prod:up
```

Unit-тесты: сервисы, DTO, пароли.
Интеграционные: `test/integration/auth.integration.spec.ts`, `workouts.integration.spec.ts`.

---

## 7. services/exercise-library

### 7.1 Структура

```text
services/exercise-library/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── instrument.ts
│   ├── swagger.config.ts
│   ├── common/
│   │   ├── guards/api-key.ts
│   │   ├── exceptions/app.ts
│   │   ├── filters/all-exceptions.ts
│   │   └── utils/request-id.ts
│   ├── core/database/          # только Postgres
│   └── modules/
│       ├── exercises/
│       ├── translations/
│       └── health/
├── db/
│   ├── migrations/             # SQL-миграции
│   ├── seeds/001_seed.sql      # 9 упражнений + переводы
│   └── seed.ts                 # запуск сидов
├── test/integration/
├── Dockerfile
└── package.json
```

### 7.2 Граф модулей

```mermaid
flowchart TD
  App["AppModule"] --> Health["HealthModule"]
  App --> Core["CoreModule (global)"]
  App --> Exercises["ExercisesModule"]
  App --> Translations["TranslationsModule"]
  Core --> DB["DatabaseModule"]
  DB --> Pg["POSTGRES_POOL"]

  Exercises --> ExerciseRepo["ExercisesRepository"]
  Translations --> TranslationsRepo["TranslationsRepository"]
```

Глобальные провайдеры: `ZodValidationPipe`, `ThrottlerGuard`, `ApiKeyGuard`.

### 7.3 Эндпоинты

Все пути под `/api/v1`, все защищены `x-secret-key` (кроме health — тоже защищён, судя по guard).

| Метод | Путь | Описание |
|---|---|---|
| `GET` | `/exercises` | список `slug` из `exercise_types` |
| `GET` | `/translations?lang=en\|ru` | список `{ slug, name }`; `lang` по умолчанию `en` |
| `GET` | `/health` | Terminus: Postgres |
| `GET` | `/docs` | Swagger (non-production) |

Формат ответа: `{ success: true, data: ... }`.
Ошибки: аналогично API — `{ statusCode, code, message, timestamp }`.

### 7.4 Аутентификация сервис-сервис

- глобальный `ApiKeyGuard` сравнивает `x-secret-key` с `SECRET_SERVICE_KEY`;
- при несовпадении — 401 `secret key is missing`;
- API передаёт `EXERCISE_LIBRARY_KEY` в заголовке;
- healthcheck в docker-compose также передаёт `x-secret-key`.

### 7.5 Схема БД exercise-library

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

- `slug` — `^[a-z0-9]+(-[a-z0-9]+)*$`, до 50;
- `lang` — только `ru`/`en`;
- `name` — `citext`, не пустой, короче 100;
- PK `(exercise_type_slug, lang)`, уникальность `(lang, name)`;
- каскадное обновление/удаление по slug.

`TranslationsRepository` делает `LEFT JOIN`, поэтому упражнение без перевода для языка
вернётся с `name = null`.

### 7.6 Сиды

`db/seeds/001_seed.sql` создаёт 9 упражнений и переводы на ru/en:

- `wide-pull-up`, `medium-pull-up`;
- `wide-push-up`, `medium-push-up`, `military-push-up`, `diamond-push-up`;
- `squat`;
- `forward-lean-dip`, `upright-dip`.

Сиды идемпотентны (`ON CONFLICT DO NOTHING` / `DO UPDATE`), запускаются `pnpm seed` (dev) и `pnpm seed:prod`.

### 7.7 Переменные окружения exercise-library

| Переменная | Назначение |
|---|---|
| `POSTGRES_URL` | подключение к отдельной БД |
| `SECRET_SERVICE_KEY` | ожидаемый `x-secret-key` |
| `PORT` | порт (по умолчанию 3000) |
| `GLITCHTIP_DSN` | Sentry/GlitchTip (опционально) |
| `APP_VERSION` | release (опционально) |

### 7.8 Скрипты exercise-library

```bash
pnpm start:dev
pnpm start:prod
pnpm build
pnpm lint          # eslint --fix
pnpm test
pnpm test:e2e
pnpm migrate:up
pnpm migrate:down
pnpm migrate:create
pnpm seed
pnpm seed:prod
```

---

## 8. mobile

Текущее состояние — стартовый шаблон Expo, без `src/` и бизнес-логики.

Что уже настроено:

- Expo Router (`main: expo-router/entry`);
- `app.json` с `scheme: mobile`, typed routes, React Compiler;
- TypeScript strict, alias `@/*` → `./src/*` и `@/assets/*` → `./assets/*`;
- скрипты `start`, `android`, `ios`, `web`, `lint`, `format`;
- `scripts/reset-project.js` — утилита сброса шаблона.

Чего пока нет:

- каталога `src/` и экранов;
- API-клиента и TanStack Query;
- Zustand;
- тестового скрипта (хотя vitest/testing-library установлены).

`AGENTS.md` для mobile описывает целевую архитектуру (FSD, Expo Router в `src/app`,
TanStack Query, Zustand, RHF, Zod), но код её пока не реализует.

---

## 9. Инфраструктура

### 9.1 docker-compose.yml (dev)

| Сервис | Образ / сборка | Порты | Особенности |
|---|---|---|---|
| `frontend` | `./frontend` | `3000:3000` | volume `./frontend:/app`, `env_file ./frontend/.env` |
| `api` | `./services/api`, target `developments` | `3001:3000` | healthcheck `/api/v1/health` |
| `exercise-library` | `./services/exercise-library` | `3002:3000` | healthcheck с `x-secret-key` |
| `postgres` | `postgres:16-alpine` | `5432:5432` | volume `pg_data` |
| `exercise-library-postgres` | `postgres:16-alpine` | `5433:5432` | volume `exercise_library_pg_data` |
| `redis` | `redis:8.10-alpine` | `6379:6379` | `--requirepass`, volume `redis_data` |
| `autoheal` | `willfarrell/autoheal` | — | перезапуск unhealthy-контейнеров |

Volumes: `pg_data`, `redis_data`, `exercise_library_pg_data`.

Dockerfile’ы (frontend, api, exercise-library) собраны на `node:22-alpine` + `corepack enable pnpm`.
API и exercise-library имеют multi-stage: `developments` → `builder` → `production`.
Production-образ запускается от пользователя `node` и содержит `dist` и `db` (миграции/сиды).

### 9.2 docker-compose.test.yml (CI)

Отличия от dev:

- отдельные тестовые БД: `api_test` (5432), `exercise_test` (5433);
- Redis без volume, пароль `12345`;
- API собирается из `./services/api` и стартует: `pnpm run migrate:prod:up && node dist/main.js`;
- exercise-library: `pnpm run migrate:prod:up && pnpm run seed:prod && node dist/main.js`;
- проброшены тестовые env (`POSTGRES_URL`, `REDIS_URL`, `SESSION_SECRET`, `CURSOR_KEY`, `EXERCISE_LIBRARY_URL`, `EXERCISE_LIBRARY_KEY`, `FRONTEND_URL`);
- healthcheck’и и `depends_on` с `condition: service_healthy`.

### 9.3 CI/CD

```mermaid
flowchart TD
  Push["push / pull_request"] --> F["frontend-deploy.yml"]
  Push --> A["api-deploy.yml"]
  Push --> E["exercise-library-deploy.yml"]

  F --> F1["pnpm lint"]
  F1 --> F2["pnpm vitest run"]
  F2 --> F3["docker compose -f docker-compose.test.yml up --build --wait"]
  F3 --> F4["Playwright chromium + pnpm test"]
  F4 --> F5["Vercel: pull / build / deploy --prod"]

  A --> A1["pnpm lint + pnpm test"]
  A1 --> A2["docker compose test up --wait"]
  A2 --> A3["migrate:up + test:e2e"]
  A3 --> A4["migrate:up на Neon (secret API_PROD_POSTGRES_URL)"]
  A4 --> A5["build & push ghcr.io/<repo>/api:latest"]
  A5 --> A6["Render deploy hook"]

  E --> E1["pnpm lint + pnpm test"]
  E1 --> E2["exercise-library-postgres up --wait"]
  E2 --> E3["migrate:up + seed:prod + test:e2e"]
  E3 --> E4["migrate:up + seed:prod на Neon"]
  E4 --> E5["build & push ghcr.io/<repo>/exercise-library:latest"]
  E5 --> E6["Render deploy hook"]

  Cron["schedule: 0 3 * * *"] --> B1["pg_dump API DB"]
  Cron --> B2["pg_dump EL DB"]
  B1 --> B3["upload-artifact (14 дней)"]
  B2 --> B3
```

Ветка деплоя — `main`; Renovate настроен на `dev`.

### 9.4 Схема деплоя

```mermaid
flowchart LR
  GH["GitHub Actions"] -->|"build"| GHCR["GitHub Container Registry"]
  GHCR -->|"image"| Render["Render"]
  GH -->|"vercel build/deploy"| Vercel["Vercel (frontend)"]
  GH -->|"migrations"| Neon[("Neon PostgreSQL")]
  Render -->|"runtime"| Neon
  Render -->|"runtime"| RedisCloud[("Redis (внешний)")]
  Render -->|"HTTP"| RenderEL["Render (exercise-library)"]
  RenderEL --> NeonEL[("Neon PostgreSQL (exercise-library)")]
```

Фактические платформы, которые видны в workflow:

- **Vercel** — frontend;
- **Render** — API и exercise-library (деплой по webhook);
- **GitHub Container Registry (ghcr.io)** — Docker-образы;
- **Neon** — production PostgreSQL для обоих сервисов;
- **GitHub Actions Artifacts** — ночные бэкапы;
- **GlitchTip/Sentry** — ошибки (через DSN, опционально);
- **Swagger** — только вне production.

---

## 10. Основные пользовательские сценарии

```mermaid
flowchart TD
  Start["/"] -->|"нет пользователя"| SignIn["/sign-in?redirectTo=..."]
  Start -->|"есть пользователь"| Actions

  SignIn -->|"успех"| Actions["Действия"]
  SignIn -->|"нет аккаунта"| SignUp["/sign-up"]
  SignUp -->|"успех"| Actions

  Actions --> New["/workouts/new — создание тренировки"]
  Actions --> Hist["/workouts — история"]
  Actions --> Set["/settings — профиль, тема, язык"]

  New -->|"POST /workouts"| Hist
  Hist -->|"GET /workouts + cursor"| Hist
```

Создание тренировки в UI:

1. опционально включить дату → ввести день/месяц/год;
2. добавить упражнение из модалки (поиск/выбор из `useExercisesQuery`);
3. выбрать режим отдыха `base` (на упражнение) или `custom` (на подход);
4. вводить подходы строкой `повторения!вес` и подтверждать;
5. опционально включить заметку «на следующую тренировку» и отзыв;
6. нажать «Создать тренировку» → `POST /workouts` с CSRF и idempotency key;
7. при успехе — переход на `/`.

---

## 11. Быстрый старт

Корневого `package.json` нет, команды запускаются из каталогов проектов.

```bash
# инфраструктура
docker compose up -d postgres exercise-library-postgres redis

# API
cd services/api
pnpm install
cp .env.example .env       # если есть; иначе заполнить переменные вручную
pnpm migrate:up
pnpm start:dev

# exercise-library
cd services/exercise-library
pnpm install
pnpm migrate:up
pnpm seed
pnpm start:dev

# frontend
cd frontend
pnpm install
pnpm dev

# mobile
cd mobile
pnpm install
pnpm start
```

Порты по умолчанию:

- frontend — `3000`;
- API — `3001`;
- exercise-library — `3002`;
- PostgreSQL API — `5432`;
- PostgreSQL exercise-library — `5433`;
- Redis — `6379`.

---

## 12. Наблюдения и расхождения (для ручной правки)

Ниже — то, что видно по коду и стоит свериться с задумкой:

1. **Аутентификация.** `services/api/AGENTS.md` говорит про JWT и HTTP-only cookies. Фактически используются серверные сессии (`express-session` + Redis) и cookie `connect.sid`. JWT в коде нет.
2. **Zustand.** Заявлен в `frontend/AGENTS.md`, но не установлен и не используется; глобальное состояние — React Context.
3. **Кэш.** `CacheService` — in-memory `Map`, а не Redis; при нескольких инстансах API кэш не общий.
4. **CSRF.** `login` и `register` исключены из CSRF-проверки (`skipCsrfProtection`).
5. **Идемпотентность.** `login` не идемпотентен; `register` и создание тренировки — идемпотентны.
6. **CORS.** `allowedHeaders: ['Content-Type']`, при этом клиент отправляет `x-csrf-token` и `idempotency-key`; для браузерных запросов это не мешает, т.к. они идут на тот же origin через rewrite, но при прямых cross-origin вызовах может понадобиться расширить список.
7. **Защита маршрутов.** В Next.js нет `middleware.ts`; доступность страниц опирается на `getMe` в layout и редиректы в навигации, а реальная авторизация — на API.
8. **Композиция данных.** В `AGENTS.md` по умолчанию рекомендуется API Composition, но чтение тренировок реализовано SQL-запросом с `json_agg`; это задокументировано как фактическое поведение.
9. **Курсор и индекс.** Сортировка идёт по `(performed_on, created_at)`, а индекс — `(owner_id, performed_on, id)`. Возможно, стоит выровнять.
10. **Frontend CI.** Workflow вызывает `pnpm vitest run`, хотя отдельного скрипта `vitest` в `package.json` нет (команда работает через `pnpm exec`-механику/бинарь, но лучше добавить явный скрипт).
11. **Версия pnpm.** В корневом `AGENTS.md` — `12.3.4`, в проектах/CI — `12.16.1`.
12. **mobile.** Каталог фактически пустой стартер: `src/` нет, TanStack Query/Zustand не установлены, тестового скрипта нет.
13. **.env.example.** В корне перечислены `POSTGRES_*` и опечатка `POSTGRES_PROTOKOL`, `POSTGRES_CONNECT`; реальные сервисы используют `POSTGRES_URL` и другие переменные из своих `.env`.
14. **exercise-library lint.** Скрипт `lint` запускается с `--fix`, в отличие от API (`eslint`).
15. **README.md.** В корне есть пустой `README.md`; он не изменялся, вся документация — в этом `README.ts`.
16. **Переводы упражнений.** `TranslationsRepository` использует `LEFT JOIN`; при отсутствии перевода `name` может быть `null`, хотя типы ожидают `string`.
17. **ExercisesClient.** Значение TTL `60_000_000` мс — примерно 16 часов 40 минут (а не 60 секунд, как значение по умолчанию у `CacheService`).

---

## 13. Карта ключевых файлов

| Что | Где |
|---|---|
| Next.js rewrite и SCSS-настройки | `frontend/next.config.ts` |
| Провайдеры и layout | `frontend/src/app/layout.tsx`, `frontend/src/app/_providers/*` |
| Браузерный API-клиент | `frontend/src/shared/api/api.ts` |
| Серверный `getMe` | `frontend/src/entities/user/lib/getMe.ts` |
| TanStack Query хуки | `frontend/src/entities/exercise/model/useExercisesQuery.ts`, `frontend/src/widgets/workoutHistory/model/useWorkoutsQuery.ts` |
| Создание тренировки (UI) | `frontend/src/features/createWorkout/ui/WorkoutCreate.tsx` |
| Логика создания тренировки | `frontend/src/features/createWorkout/model/useWorkoutCreate.ts`, `useCreateWorkout.ts` |
| i18n | `frontend/src/shared/config/i18n/*` |
| Темы | `frontend/src/shared/styles/_themes.scss`, `frontend/src/features/themeSwitch/ui/ThemeProvider.tsx` |
| Bootstrap API | `services/api/src/main.ts`, `services/api/src/app.module.ts` |
| Сессии/CSRF | `services/api/src/main.ts`, `services/api/src/common/guards/session-auth.ts` |
| Идемпотентность | `services/api/src/common/interceptors/idempotency.ts` |
| Курсор | `services/api/src/common/cursor/cursor.service.ts` |
| Клиент exercise-library | `services/api/src/modules/exercises/exercises.client.ts` |
| Тренировки (бизнес-логика) | `services/api/src/modules/workouts/workouts.service.ts` |
| Тренировки (SQL) | `services/api/src/modules/workouts/workouts.repository.ts` |
| Схема БД API | `services/api/db/migrations/1795531516179_init.sql` |
| Схема БД exercise-library | `services/exercise-library/db/migrations/1795529593444_init.sql` |
| Сиды упражнений | `services/exercise-library/db/seeds/001_seed.sql` |
| API-ключ exercise-library | `services/exercise-library/src/common/guards/api-key.ts` |
| Dev-инфраструктура | `docker-compose.yml` |
| Test-инфраструктура | `docker-compose.test.yml` |
| CI/CD | `.github/workflows/*.yml` |
