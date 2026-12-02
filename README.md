<div align="center">

# 🏋️ forma

**Приложение для создания тренировок и отслеживания прогресса**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![NestJS](https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-8-DC382D?logo=redis&logoColor=white)
![Expo](https://img.shields.io/badge/Expo-57-000020?logo=expo&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-compose-2496ED?logo=docker&logoColor=white)

</div>

---

## 📑 Содержание

1. [О проекте](#-о-проекте)
2. [Возможности](#-возможности)
3. [Структура репозитория](#-структура-репозитория)
4. [Технологический стек](#-технологический-стек)
5. [Архитектура](#-архитектура)
6. [Взаимодействие сервисов](#-взаимодействие-сервисов)
7. [Frontend](#-frontend)
8. [Сервис API](#-сервис-api)
9. [Сервис exercise-library](#-сервис-exercise-library)
10. [Mobile](#-mobile)
11. [Инфраструктура и CI/CD](#-инфраструктура-и-cicd)
12. [Быстрый старт](#-быстрый-старт)
13. [Переменные окружения](#-переменные-окружения)
14. [Пользовательские сценарии](#-пользовательские-сценарии)
15. [Известные особенности и план улучшений](#-известные-особенности-и-план-улучшений)
16. [Карта ключевых файлов](#-карта-ключевых-файлов)

---

## 🎯 О проекте

`forma` — приложение для планирования тренировок и отслеживания прогресса. Пользователь фиксирует упражнения, подходы (вес и повторения), время отдыха, оставляет заметки и просматривает историю.

Проект состоит из независимых частей: веб-клиента, мобильного клиента (пока заготовка) и двух backend-сервисов, каждый со своей базой данных.

## ✨ Возможности

- 🔐 Регистрация и вход по логину и паролю
- 📝 Создание тренировки: дата, упражнения, подходы (вес / повторения), время отдыха
- ⏱️ Два режима отдыха: на упражнение (`base`) или на каждый подход (`custom`)
- 💬 Заметка «на следующую тренировку» и отзыв о тренировке
- 📜 История тренировок: бесконечная подгрузка по курсору и группировка по месяцам
- 📚 Справочник упражнений с переводами (en/ru) в отдельном сервисе
- 🌗 Светлая и тёмная темы, смена языка (en/ru), настройки профиля

## 📁 Структура репозитория

```text
/
├── frontend/                 # Next.js веб-приложение
├── mobile/                   # Expo / React Native (пока заготовка)
├── services/
│   ├── api/                  # основной backend API (NestJS)
│   └── exercise-library/     # справочник упражнений (NestJS, своя БД)
├── docker-compose.yml        # dev-инфраструктура
├── docker-compose.test.yml   # окружение для интеграционных тестов в CI
├── .github/workflows/        # CI/CD
├── AGENTS.md                 # правила для агентов / разработки
├── opencode.jsonc            # конфиг opencode (MCP: context7, playwright)
└── renovate.json             # Renovate, baseBranches: dev
```

Каждый проект (`frontend`, `mobile`, `services/api`, `services/exercise-library`) самостоятелен:

- свой `package.json` и `pnpm-lock.yaml`;
- свой `pnpm-workspace.yaml` (только настройки `allowBuilds`, это **не** монорепа на workspace);
- свои скрипты, зависимости и конфигурация.

Пакетный менеджер — **pnpm** (`pnpm@12.16.1`).

---

## 🧰 Технологический стек

### Frontend

| Категория | Технологии |
|---|---|
| Фреймворк | Next.js `16.3.4`, App Router, React Compiler |
| UI | React `19.2.8`, Server Components по умолчанию |
| Язык | TypeScript 5, strict, `verbatimModuleSyntax`, `erasableSyntaxOnly` |
| Стили | SCSS Modules, CSS Custom Properties, mobile-first |
| Server state | TanStack Query `5.107.1` |
| Формы и валидация | React Hook Form `7.88.0` + Zod `4.6.2` |
| i18n | `next-intl` `4.15.1` (ru/en, cookie `NEXT_LOCALE`) |
| Тема | `next-themes` (атрибут `data-theme`, по умолчанию dark) |
| Архитектура | Feature-Sliced Design (FSD) |
| Тесты | Vitest 5 + Testing Library + jsdom, Playwright для e2e |
| Линт / формат | ESLint 9, Prettier 3 |

### services/api

| Категория | Технологии |
|---|---|
| Фреймворк | NestJS 12, `NodeAdapter` (`trustProxy: true`) |
| Язык | TypeScript 6, ESM (импорты с `.js`) |
| Валидация | Zod 4 + `nestjs-zod` |
| БД | PostgreSQL 16, `pg` (Pool), миграции `node-pg-migrate` |
| Кэш и сессии | Redis, `express-session` + `connect-redis` |
| Безопасность | Argon2id, CSRF (`csrf-sync`), `@nestjs/throttler` (100 req / 60 с), security headers в prod |
| Логирование | `nestjs-pino`, `x-request-id`, redact cookie/password |
| Ошибки | `AllExceptionsFilter`, Sentry / GlitchTip |
| Health | `@nestjs/terminus` (Postgres + Redis) |
| Документация | Swagger на `/api/v1/docs` (не в production) |
| Тесты | Vitest (unit + integration), Supertest |

### services/exercise-library

| Категория | Технологии |
|---|---|
| Фреймворк | NestJS 12, TypeScript 6, ESM |
| Валидация | Zod 4 + `nestjs-zod` |
| БД | Отдельный PostgreSQL 16, `pg`, `node-pg-migrate` |
| Защита | Глобальный `ApiKeyGuard` (`x-secret-key`) + Throttler |
| Прочее | `nestjs-pino`, Sentry / GlitchTip, Terminus (Postgres), Swagger, сиды |
| Тесты | Vitest (unit + integration), Supertest |

> Redis в exercise-library **не используется**.

### Mobile

Expo `~57.0.22`, React Native `0.86.3`, Expo Router `~57.0.21`, React `19.2.3`, TypeScript `~6.0.3`.

---

## 🏗 Архитектура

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

---

## 🔄 Взаимодействие сервисов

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
  A->>E: GET /translations?lang=en (x-secret-key)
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
  A->>E: GET /translations?lang=ru (или in-memory кэш)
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
    A->>E: GET /translations?lang=en (x-secret-key, x-request-id, timeout 5s)
    E-->>A: { success, data: [{ slug, name }] }
    A->>A: CacheService.set(..., ~16.7 ч)
    A-->>C: { success, data: [...] }
  end
```

---

## 🖥 Frontend

### Слои FSD

```mermaid
flowchart TD
  App["src/app — только Next.js routing"] --> Pages["src/_pages — реализация страниц"]
  Pages --> Widgets["src/widgets — композиция блоков"]
  Widgets --> Features["src/features — пользовательские действия"]
  Features --> Entities["src/entities — доменные сущности"]
  Entities --> Shared["src/shared — UI, api, lib, config, styles"]
```

Каталог страниц называется `_pages`, чтобы не конфликтовать с зарезервированным `pages` в Next.js. В `src/app` лежат только тонкие route-файлы.

### Роутинг

| URL | Файл в `src/app` | Страница в `src/_pages` |
|---|---|---|
| `/` | `page.tsx` | `homePage` |
| `/settings` | `settings/page.tsx` | `settingsPage` |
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
   - вместо `throw` возвращается `{ success, ... }`; сетевые ошибки, таймауты и не-JSON превращаются в объект с `code` (`NETWORK_ERROR`, `ABORT_ERROR`, `SERVER_ERROR`).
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
- `useWorkoutsQuery` — `useInfiniteQuery(['workouts'])`, `getNextPageParam` из `next_cursor`;
- при смене языка инвалидируется `['exercises']`.

### Сущности, фичи, виджеты

| Слой | Содержимое |
|---|---|
| **entities** | `exercise` (типы, API, `useExercisesQuery`, модалка, блок), `set` (схема, `SetInput`, парсер `повторения!вес`, таймер отдыха), `rest` (модалка времени отдыха), `workout` (типы, API, карточка, модалка деталей), `user` (`userApi.me`, `getMe`) |
| **features** | `signIn`, `signUp`, `createWorkout`, `changeLocale` (server action `setUserLocale`), `themeSwitch` |
| **widgets** | `homeNavigation`, `workoutHistory` (IntersectionObserver + бесконечная подгрузка), `profileSettings`, `themeSettings`, `localeSettings` |
| **shared** | `api`, `config/i18n`, `lib` (`ApiError`, парсеры), `model/useIdempotentKey`, `styles`, `ui` |

### Формы и валидация

- все формы: React Hook Form + `zodResolver`;
- схемы создаются фабриками, принимающими `t` для локализованных сообщений: `createSignInSchema`, `createSignUpSchema`, `createWorkoutDateSchema`, `createExerciseAddModalSchema`, `createSetInputSchema`, `createRestTimeAddModalSchema`;
- логин: 3–32 символа (на бэкенде до 50), один алфавит + цифры + `_`, NFKC-нормализация;
- пароль: 8–128 символов;
- подход вводится строкой `повторения!вес`, например `12!80`;
- дата вводится тремя полями (день / месяц / год) и проверяется на реальность.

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
- E2E: Playwright, `tests/e2e/*.spec.ts` (`home`, `sign-in`, `sign-up`, `workout-create`), `playwright.config.ts` поднимает `pnpm dev` на `http://localhost:3000`.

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

Дополнительно: в `next.config.ts` настроен rewrite `/api/v1/:path*` → `${API_URL}/:path*`, alias `@/*` → `./src/*`.

---

## ⚙️ Сервис API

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

Все пути под глобальным префиксом `/api/v1`.

| Метод | Путь | Особенности | Описание |
|---|---|---|---|
| `POST` | `/auth/register` | `Idempotent`, CSRF исключён | Регистрация, создаёт сессию |
| `POST` | `/auth/login` | CSRF исключён | Вход, создаёт сессию |
| `GET` | `/auth/me` | `SessionAuthGuard` | Текущий пользователь + CSRF-токен |
| `GET` | `/workouts` | `SessionAuthGuard` | История, cursor-пагинация, `lang` |
| `POST` | `/workouts` | `Idempotent`, `SessionAuthGuard`, CSRF | Создание тренировки |
| `GET` | `/exercises` | — | Список упражнений из exercise-library |
| `GET` | `/health` | — | Terminus: Postgres + Redis |
| `GET` | `/docs` | только non-production | Swagger UI |

Успешный ответ: `{ success: true, data: ... }`.
Ошибка: `{ statusCode, code, message, timestamp }`, для Zod дополнительно `issues: [{ path, message }]`.

### Pipeline запроса

1. `NodeAdapter({ trustProxy: true })`
2. `nestjs-pino` — request id (`x-request-id`) и логирование
3. CORS: `origin: [FRONTEND_URL]`, `credentials: true`
4. `express-session`: Redis (prefix `sess:`), cookie `connect.sid`, `httpOnly`, `maxAge` 1 день, `secure` в production, `sameSite: 'none'`
5. `csrf-sync`: токен из `x-csrf-token`, исключены `/auth/login` и `/auth/register`
6. Глобальный `ZodValidationPipe`
7. Глобальный `ThrottlerGuard` (100 запросов / 60 с)
8. Глобальный `AllExceptionsFilter`
9. В production — security headers, вне production — Swagger
10. Graceful shutdown: закрытие Redis (таймаут 3 с → `destroy()`) и `pg.Pool.end()`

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
- внутри JSON `{ date, createdAt }`; невалидный или подделанный курсор → 400;
- сортировка `performed_on DESC, created_at DESC`, фильтр `(performed_on, created_at) < (cursor.date, cursor.createdAt)`.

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

**Ключевые ограничения:**

- `users.name` — `citext`, уникальный, 1–50 символов;
- `workouts.review` / `next_note` — до 500 символов, если заданы — не пустые;
- `exercises.slug` — `^[a-z0-9]+(-[a-z0-9]+)*$`, до 50;
- `exercises`: `base` требует `rest_time`, `custom` его запрещает; в `sets` наоборот;
- `sets` ссылается на `exercises (id, rest_type)` составным FK;
- уникальные позиции: `(workout_id, position)` и `(exercise_id, position)`;
- каскадное удаление: пользователь → тренировки → упражнения → подходы;
- индекс `workouts_owner_performed_id_idx (owner_id, performed_on, id)`.

### Валидация DTO (Zod)

| Схема | Правила |
|---|---|
| `RegisterSchema` | `name` 3–50, один алфавит + цифры + `_`, NFKC; `password` 8–128; `confirmPassword` совпадает |
| `LoginSchema` | `login` 1–50, NFKC; `password` 1–128 |
| `GetWorkoutsSchema` | `limit` 1–100 (по умолчанию 20), `cursor` 1–512, `lang` `en\|ru` (по умолчанию `en`) |
| `CreateWorkoutSchema` | `date` в формате `YYYY-MM-DD` и существующая; `review`, `nextNote` до 500 (trim, пустое → `null`); `exercises` 1–50; `slug` 1–50; `timeMode` `base\|custom`; `sets` 1–50; `repetitions` 1–32767; `weight` 0–99999.99 (до 2 знаков, nullable); время отдыха строкой `m:ss` (до 59:59) → секунды |

Для `base` время отдыха задаётся у упражнения, для `custom` — у каждого подхода (`superRefine`).

### Ошибки и логирование

- `AllExceptionsFilter` обрабатывает `AppError`, `ZodValidationException`, `HttpException`;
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

---

## 📚 Сервис exercise-library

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
│   ├── seeds/001_seed.sql      # 9 упражнений + переводы
│   └── seed.ts                 # запуск сидов
├── test/integration/
└── Dockerfile
```

Глобальные провайдеры: `ZodValidationPipe`, `ThrottlerGuard`, `ApiKeyGuard`.

### Эндпоинты

Все пути под `/api/v1` и защищены заголовком `x-secret-key`.

| Метод | Путь | Описание |
|---|---|---|
| `GET` | `/exercises` | Список `slug` из `exercise_types` |
| `GET` | `/translations?lang=en\|ru` | Список `{ slug, name }`, `lang` по умолчанию `en` |
| `GET` | `/health` | Terminus: Postgres |
| `GET` | `/docs` | Swagger (non-production) |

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

`db/seeds/001_seed.sql` создаёт 9 упражнений с переводами ru/en: `wide-pull-up`, `medium-pull-up`, `wide-push-up`, `medium-push-up`, `military-push-up`, `diamond-push-up`, `squat`, `forward-lean-dip`, `upright-dip`.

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

---

## 📱 Mobile

Текущее состояние — стартовый шаблон Expo без бизнес-логики.

**Настроено:**

- Expo Router (`main: expo-router/entry`);
- `app.json`: `scheme: mobile`, typed routes, React Compiler;
- TypeScript strict, alias `@/*` → `./src/*`, `@/assets/*` → `./assets/*`;
- скрипты `start`, `android`, `ios`, `web`, `lint`, `format`;
- `scripts/reset-project.js` для сброса шаблона.

**Пока отсутствует:** каталог `src/` и экраны, API-клиент и TanStack Query, Zustand, скрипт `test` (хотя `vitest` и `@testing-library/react-native` установлены).

Целевая архитектура (FSD, Expo Router в `src/app`, TanStack Query, Zustand, RHF, Zod) описана в `AGENTS.md`.

---

## 🐳 Инфраструктура и CI/CD

### docker-compose.yml (dev)

| Сервис | Образ / сборка | Порты | Особенности |
|---|---|---|---|
| `frontend` | `./frontend` | `3000:3000` | volume `./frontend:/app`, `env_file` |
| `api` | `./services/api` (target `developments`) | `3001:3000` | healthcheck `/api/v1/health` |
| `exercise-library` | `./services/exercise-library` | `3002:3000` | healthcheck с `x-secret-key` |
| `postgres` | `postgres:16-alpine` | `5432:5432` | volume `pg_data` |
| `exercise-library-postgres` | `postgres:16-alpine` | `5433:5432` | volume `exercise_library_pg_data` |
| `redis` | `redis:8.10-alpine` | `6379:6379` | `--requirepass`, volume `redis_data` |
| `autoheal` | `willfarrell/autoheal` | — | перезапуск unhealthy-контейнеров |

Dockerfile’ы построены на `node:22-alpine` + `corepack enable pnpm`. У API и exercise-library multi-stage сборка `developments` → `builder` → `production`; production-образ запускается от пользователя `node` и содержит `dist` и `db`.

### docker-compose.test.yml (CI)

- отдельные тестовые БД: `api_test` (5432), `exercise_test` (5433);
- Redis без volume;
- API стартует командой `pnpm run migrate:prod:up && node dist/main.js`, exercise-library — `migrate:prod:up && seed:prod && node dist/main.js`;
- тестовые env прокидываются в контейнеры, `depends_on` с `condition: service_healthy`.

### CI/CD

```mermaid
flowchart TD
  Push["push / pull_request"] --> F["frontend-deploy.yml"]
  Push --> A["api-deploy.yml"]
  Push --> E["exercise-library-deploy.yml"]

  F --> F1["lint → vitest run"]
  F1 --> F2["docker compose test up --wait"]
  F2 --> F3["Playwright (chromium)"]
  F3 --> F4["Vercel: pull / build / deploy --prod"]

  A --> A1["lint + unit-тесты"]
  A1 --> A2["docker compose test up --wait"]
  A2 --> A3["migrate:up + test:e2e"]
  A3 --> A4["migrate:up на Neon"]
  A4 --> A5["build & push ghcr.io/…/api:latest"]
  A5 --> A6["Render deploy hook"]

  E --> E1["lint + unit-тесты"]
  E1 --> E2["exercise-library-postgres up --wait"]
  E2 --> E3["migrate:up + seed:prod + test:e2e"]
  E3 --> E4["migrate + seed на Neon"]
  E4 --> E5["build & push ghcr.io/…/exercise-library:latest"]
  E5 --> E6["Render deploy hook"]

  Cron["schedule: 0 3 * * *"] --> B1["pg_dump API DB"]
  Cron --> B2["pg_dump EL DB"]
  B1 --> B3["upload-artifact (14 дней)"]
  B2 --> B3
```

Ветка деплоя — `main`, Renovate настроен на `dev`.

### Схема деплоя

```mermaid
flowchart LR
  GH["GitHub Actions"] -->|"build"| GHCR["GitHub Container Registry"]
  GHCR -->|"image"| Render["Render (API)"]
  GHCR -->|"image"| RenderEL["Render (exercise-library)"]
  GH -->|"vercel build/deploy"| Vercel["Vercel (frontend)"]
  GH -->|"migrations"| Neon[("Neon PostgreSQL")]
  Render --> Neon
  Render --> RedisCloud[("Redis (внешний)")]
  Render -->|"HTTP"| RenderEL
  RenderEL --> NeonEL[("Neon PostgreSQL (exercise-library)")]
```

| Платформа | Назначение |
|---|---|
| Vercel | frontend |
| Render | API и exercise-library (деплой по webhook) |
| GitHub Container Registry | Docker-образы |
| Neon | production PostgreSQL для обоих сервисов |
| GitHub Actions Artifacts | ночные бэкапы БД |
| GlitchTip / Sentry | мониторинг ошибок (опционально, через DSN) |

---

## 🚀 Быстрый старт

### Требования

- Node.js 22+
- pnpm 12 (`corepack enable pnpm`)
- Docker и Docker Compose

Корневого `package.json` нет — команды запускаются из каталогов проектов.

### Запуск

```bash
# 1. Инфраструктура
docker compose up -d postgres exercise-library-postgres redis

# 2. API
cd services/api
pnpm install
cp .env.example .env       # если файла нет — заполните переменные вручную
pnpm migrate:up
pnpm start:dev

# 3. exercise-library
cd services/exercise-library
pnpm install
pnpm migrate:up
pnpm seed
pnpm start:dev

# 4. frontend
cd frontend
pnpm install
pnpm dev

# 5. mobile (опционально)
cd mobile
pnpm install
pnpm start
```

### Порты по умолчанию

| Компонент | Порт |
|---|---|
| frontend | `3000` |
| API | `3001` |
| exercise-library | `3002` |
| PostgreSQL (API) | `5432` |
| PostgreSQL (exercise-library) | `5433` |
| Redis | `6379` |

Swagger (вне production): `/api/v1/docs` у каждого backend-сервиса.

---

## 🔧 Переменные окружения

Все backend-переменные валидируются Zod-схемой при старте.

### Frontend

| Переменная | Назначение |
|---|---|
| `API_URL` | Базовый URL API, включая `/api/v1` (rewrite и серверный `getMe`) |

### services/api

| Переменная | Назначение |
|---|---|
| `NODE_ENV` | `development` / `production` / `test` |
| `PORT` | Порт (по умолчанию 3000) |
| `POSTGRES_URL` | `postgresql://...` |
| `REDIS_URL` | `redis://...` / `rediss://...` |
| `SESSION_SECRET` | Секрет сессий |
| `CURSOR_KEY` | base64-ключ, 32 байта, для AES-256-GCM |
| `EXERCISE_LIBRARY_URL` | URL exercise-library |
| `EXERCISE_LIBRARY_KEY` | Общий секрет (`x-secret-key`) |
| `FRONTEND_URL` | Origin для CORS |
| `GLITCHTIP_DSN` | DSN Sentry / GlitchTip (опционально) |
| `APP_VERSION` | Release для Sentry (опционально) |

### services/exercise-library

| Переменная | Назначение |
|---|---|
| `POSTGRES_URL` | Подключение к отдельной БД |
| `SECRET_SERVICE_KEY` | Ожидаемое значение `x-secret-key` |
| `PORT` | Порт (по умолчанию 3000) |
| `GLITCHTIP_DSN` | DSN Sentry / GlitchTip (опционально) |
| `APP_VERSION` | Release (опционально) |

---

## 🧭 Пользовательские сценарии

```mermaid
flowchart TD
  Start["/"] -->|"нет пользователя"| SignIn["/sign-in?redirectTo=..."]
  Start -->|"есть пользователь"| Actions

  SignIn -->|"успех"| Actions["Действия"]
  SignIn -->|"нет аккаунта"| SignUp["/sign-up"]
  SignUp -->|"успех"| Actions

  Actions --> New["/workouts/new — создание"]
  Actions --> Hist["/workouts — история"]
  Actions --> Set["/settings — профиль, тема, язык"]

  New -->|"POST /workouts"| Hist
  Hist -->|"GET /workouts + cursor"| Hist
```

**Создание тренировки:**

1. При желании включить дату и ввести день / месяц / год.
2. Добавить упражнение через модалку (выбор из `useExercisesQuery`).
3. Выбрать режим отдыха: `base` (на упражнение) или `custom` (на подход).
4. Вводить подходы строкой `повторения!вес` (например `12!80`) и подтверждать.
5. При желании добавить заметку «на следующую тренировку» и отзыв.
6. Нажать «Создать тренировку» — отправится `POST /workouts` с CSRF-токеном и idempotency key.
7. При успехе произойдёт переход на `/`.

---

## 📝 Известные особенности и план улучшений

| # | Область | Описание |
|---|---|---|
| 1 | Кэш | `CacheService` хранит данные в памяти процесса; при нескольких инстансах API кэш не общий (возможный переход на Redis) |
| 2 | CSRF | `login` и `register` исключены из CSRF-проверки |
| 3 | Идемпотентность | `login` не идемпотентен, `register` и создание тренировки — идемпотентны |
| 4 | CORS | `allowedHeaders: ['Content-Type']`; для прямых cross-origin вызовов нужно добавить `x-csrf-token` и `idempotency-key` (через Next.js rewrite проблемы нет) |
| 5 | Защита маршрутов | Нет `middleware.ts`: страницы опираются на `getMe` в layout, а авторизация — на API |
| 6 | Индекс и курсор | Сортировка по `(performed_on, created_at)`, индекс — `(owner_id, performed_on, id)`; стоит выровнять |
| 7 | Переводы | `TranslationsRepository` использует `LEFT JOIN`, поэтому `name` может быть `null`, хотя тип ожидает `string` |
| 8 | Frontend CI | Используется `pnpm vitest run` без отдельного скрипта `vitest` в `package.json` |
| 9 | Lint | В exercise-library `lint` запускается с `--fix`, в API — без |
| 10 | Mobile | Нет `src/`, TanStack Query, Zustand и скрипта `test` |
| 11 | Документация | Расхождения в `AGENTS.md`: упоминаются JWT (фактически сессии), Zustand (не используется) и pnpm `12.3.4` (в проектах и CI — `12.16.1`) |
| 12 | `.env.example` | Корневой файл содержит устаревшие переменные (`POSTGRES_*`, `POSTGRES_PROTOKOL`, `POSTGRES_CONNECT`), сервисы используют `POSTGRES_URL` |

---

## 🗺 Карта ключевых файлов

| Что | Где |
|---|---|
| Rewrite и SCSS-настройки | `frontend/next.config.ts` |
| Провайдеры и layout | `frontend/src/app/layout.tsx`, `frontend/src/app/_providers/*` |
| Браузерный API-клиент | `frontend/src/shared/api/api.ts` |
| Серверный `getMe` | `frontend/src/entities/user/lib/getMe.ts` |
| TanStack Query хуки | `frontend/src/entities/exercise/model/useExercisesQuery.ts`, `frontend/src/widgets/workoutHistory/model/useWorkoutsQuery.ts` |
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
| Сиды | `services/exercise-library/db/seeds/001_seed.sql` |
| API-ключ exercise-library | `services/exercise-library/src/common/guards/api-key.ts` |
| Dev-инфраструктура | `docker-compose.yml` |
| Test-инфраструктура | `docker-compose.test.yml` |
| CI/CD | `.github/workflows/*.yml` |
