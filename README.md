<div align="center">

# 🏋️ forma

**Приложение для ведения журнала тренировок и отслеживания прогресса**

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

`forma` — приложение для ведения журнала тренировок и отслеживания прогресса. Пользователь фиксирует выполненные тренировки: упражнения, подходы (вес и повторения), время отдыха, оставляет заметки и просматривает историю.

## Возможности

- Регистрация и вход по логину и паролю
- Создание тренировки: название, дата (не в будущем), упражнения, подходы (вес / повторения), время отдыха. В интерфейсе название можно не указывать; в API поле `name` обязательно, но допускает `null` (см. [docs/api.md](docs/api.md))
- Два режима отдыха: на упражнение (`base`) или на каждый подход (`custom`)
- Заметка «на следующую тренировку» и отзыв о тренировке
- История тренировок: бесконечная подгрузка по курсору, группировка по месяцам и детальная страница `/workouts/[id]` с радар-графиком нагрузки на группы мышц
- Статистика: календарь активности по годам и график прогресса по выбранному упражнению (повторения, вес, эффективность, время) с фильтрами по названию тренировки и дням недели
- Справочник упражнений с переводами (en/ru) в отдельном сервисе: список и карточка упражнения с видео, группами и ролями мышц
- Светлая и тёмная темы, смена языка (en/ru), настройки профиля

## Технологический стек

| Часть | Технологии |
|---|---|
| **Frontend** | Next.js 16 (App Router, React Compiler), React 19, TypeScript, SCSS Modules, TanStack Query, React Hook Form + Zod, next-intl, Feature-Sliced Design |
| **API** | NestJS 12, TypeScript 6, PostgreSQL 16, Redis (сессии, идемпотентность), Zod, Argon2id, CSRF |
| **exercise-library** | NestJS 12, TypeScript 6, отдельный PostgreSQL 16, доступ по `x-secret-key` |
| **Mobile** | Expo 57, React Native 0.86 (стартовый шаблон; состояние — в `docs/architecture.md`, цели — в `mobile/AGENTS.md`) |
| **Инфраструктура** | Docker Compose, GitHub Actions, Vercel, Render, Neon (PostgreSQL), Upstash (Redis) |
| **Тесты** | Vitest, Testing Library, Supertest, Playwright |

> **О хостинге.** Проект развёрнут на бесплатных тарифах, поэтому возможны долгие загрузки, а изредка и недоступность серверов. Подробности — в [docs/ops.md](docs/ops.md#бесплатные-тарифы).

## Архитектура

Браузер общается только с Next.js. Next.js проксирует API-запросы на основной API, а API обращается к exercise-library по HTTP с секретным ключом.

Упрощённая схема (полная версия с портами и SSR-запросами — в [docs/architecture.md](docs/architecture.md)):

```mermaid
flowchart LR
  Web["frontend (Next.js)"] -->|"/api/v1/*"| API["API (NestJS)"]
  Mob["mobile (Expo, заготовка)"] -.-> API
  API --> PG[("PostgreSQL")]
  API --> R[("Redis")]
  API -->|"HTTP + x-secret-key"| EL["exercise-library (NestJS)"]
  EL --> ELPG[("PostgreSQL")]
```

**Принципы:**

- **Database per service** — у каждого сервиса своя БД, общих таблиц нет;
- сервисы общаются только по HTTP, без прямых обращений к чужим БД;
- exercise-library не знает про тренировки, а API не хранит названия упражнений;
- справочник — источник истины для `slug`, переводов `en/ru`, мышц, групп, ролей и медиа;
- API обогащает тренировки названиями упражнений и группами мышц из exercise-library.

Подробности — в [docs/architecture.md](docs/architecture.md).

## Структура репозитория

```text
/
├── frontend/                 # Next.js веб-приложение
├── mobile/                   # Expo / React Native (стартовый шаблон)
├── services/
│   ├── api/                  # основной backend API (NestJS)
│   └── exercise-library/     # справочник упражнений (NestJS, своя БД)
├── docs/                     # architecture.md, api.md, ops.md
├── docker-compose.yml        # dev-инфраструктура
├── docker-compose.test.yml   # окружение для интеграционных тестов в CI
├── .github/workflows/        # CI/CD
└── AGENTS.md                 # правила для агентов / разработки
```

Каждый проект самостоятелен: свой `package.json`, `pnpm-lock.yaml` и скрипты. Корневого `package.json` нет, и это не workspace-монорепа. Пакетный менеджер — **pnpm** (`pnpm@12.16.1`).

## Быстрый старт

### Требования

Node.js 22+, pnpm 12 (`corepack enable pnpm`), Docker и Docker Compose.

> Создайте `.env` в `services/api`, `services/exercise-library` и `frontend` по таблице в разделе «Конфигурация». Без `frontend/.env` с `API_URL` не работают rewrite и серверный `getMe`.

### Запуск

```bash
# 1. Инфраструктура
docker compose up -d postgres exercise-library-postgres redis

# 2. API (создайте .env)
cd services/api
pnpm install
pnpm migrate:up
pnpm start:dev

# 3. exercise-library (создайте .env)
cd services/exercise-library
pnpm install
pnpm migrate:up
pnpm seed
pnpm start:dev

# 4. frontend (создайте .env)
cd frontend
pnpm install
pnpm dev
```

### Порты

| Компонент | Порт |
|---|---|
| frontend | `3000` |
| API | `3001` |
| exercise-library | `3002` |
| PostgreSQL (API) | `5432` |
| PostgreSQL (exercise-library) | `5433` |
| Redis | `6379` |

Swagger вне production: `/api/v1/docs` у каждого backend-сервиса (подключается отдельно от маршрутов Nest, поэтому `x-secret-key` для него не нужен).

После запуска всех сервисов приложение откроется на `http://localhost:3000`.

## Конфигурация

Единая таблица переменных окружения. Значения в колонке «Пример» подходят для локальной разработки, плейсхолдеры в `<...>` замените своими.

| Сервис | Переменная | Назначение | Пример |
|---|---|---|---|
| frontend | `API_URL` | Базовый URL API вместе с `/api/v1` (rewrite и серверный `getMe`) | `http://localhost:3001/api/v1` |
| api | `NODE_ENV` | `development` / `production` / `test` | `development` |
| api | `PORT` | Порт приложения. По умолчанию 3000; локально задайте 3001, как в docker-compose | `3001` |
| api | `POSTGRES_URL` | Подключение к PostgreSQL | `postgresql://<user>:<password>@localhost:5432/<db>` |
| api | `REDIS_URL` | Подключение к Redis. Локально `redis://`, в production (Upstash) `rediss://` с TLS | `redis://:<password>@localhost:6379` |
| api | `SESSION_SECRET` | Секрет сессий | `<random-string>` |
| api | `CURSOR_KEY` | base64-ключ, 32 байта, для AES-256-GCM | `openssl rand -base64 32` |
| api | `EXERCISE_LIBRARY_URL` | URL exercise-library | `http://localhost:3002` |
| api | `EXERCISE_LIBRARY_KEY` | Общий секрет, уходит в `x-secret-key` | `<shared-secret>` |
| api | `FRONTEND_URL` | Origin для CORS | `http://localhost:3000` |
| api | `GLITCHTIP_DSN` | DSN Sentry / GlitchTip, опционально | — |
| api | `APP_VERSION` | Release для Sentry, опционально | — |
| exercise-library | `NODE_ENV` | Режим работы | `development` |
| exercise-library | `PORT` | Порт приложения. По умолчанию 3000; локально задайте 3002 | `3002` |
| exercise-library | `POSTGRES_URL` | Подключение к отдельной БД | `postgresql://<user>:<password>@localhost:5433/<db>` |
| exercise-library | `SECRET_SERVICE_KEY` | Ожидаемое значение `x-secret-key`, должно совпадать с `EXERCISE_LIBRARY_KEY` | `<shared-secret>` |
| exercise-library | `MEDIA_URL` | Базовый URL медиа упражнений (без завершающего `/`); к нему добавляется ключ объекта видео | `<media-base-url>` |
| exercise-library | `GLITCHTIP_DSN` | DSN Sentry / GlitchTip, опционально | — |
| exercise-library | `APP_VERSION` | Release для Sentry, опционально | — |

API проверяет переменные при старте через Zod (`validateEnv`). В exercise-library такой проверки нет, поэтому опечатки там проявляются уже в работе.

## Основные команды

| | frontend | services/api | services/exercise-library |
|---|---|---|---|
| Запуск в dev | `pnpm dev` | `pnpm start:dev` | `pnpm start:dev` |
| Сборка | `pnpm build` | `pnpm build` | `pnpm build` |
| Линт | `pnpm lint` | `pnpm lint` | `pnpm lint` |
| Unit-тесты | `pnpm vitest run` | `pnpm test` | `pnpm test` |
| Интеграционные / E2E | `pnpm test` (Playwright) | `pnpm test:e2e` | `pnpm test:e2e` |
| Миграции | — | `pnpm migrate:up` | `pnpm migrate:up` |

Полный список скриптов смотрите в `package.json` каждого проекта.

## Troubleshooting

| Симптом | Вероятная причина |
|---|---|
| Страницы не получают данные, запросы на `/api/v1/*` падают | Не создан `frontend/.env` или в нём неверный `API_URL` |
| 400 при регистрации или создании тренировки вручную (curl, Postman) | Не передан обязательный заголовок `Idempotency-Key` |
| Ошибка на `POST /workouts` при ручном запросе | Не передан `x-csrf-token`; токен приходит в ответах `login`, `register` и `GET /auth/me` |
| 500 «Ошибка конфигурации сервиса» при загрузке упражнений | `EXERCISE_LIBRARY_KEY` в API не совпадает с `SECRET_SERVICE_KEY` в exercise-library |
| 502 или 504 при загрузке упражнений | exercise-library недоступна или не ответила за 5 секунд |
| Видео упражнения не загружается | Неверный или недоступный `MEDIA_URL` в exercise-library либо отсутствует объект по ключу из `exercise_media` |
| API не подключается к Redis | В dev Redis запущен с паролем (`--requirepass`), значение смотрите в `docker-compose.yml` и укажите его в `REDIS_URL`. Для Upstash нужен адрес со схемой `rediss://` |
| CORS-ошибка при прямом запросе к API из браузера | `origin` в API ограничен значением `FRONTEND_URL`, другие origin не пройдут |
| Долгая загрузка или временно нет ответа от серверов | Бесплатные тарифы хостинга: после простоя сервисы запускаются не сразу. Подождите и повторите запрос |
| Порт 3000 занят или сервисы конфликтуют | Задайте `PORT` в `.env` сервисов (3001 для API, 3002 для exercise-library) |

## Участие в разработке

- Правила и архитектурные соглашения — в `AGENTS.md` корня и каждого проекта.
- Основная ветка разработки — `dev` (на неё настроен Renovate), деплой идёт из `main`.
- Перед коммитом запускайте `pnpm lint` и тесты затронутого проекта.
- Изменения схемы БД оформляйте миграциями (`pnpm migrate:create`).

## Документация

- [docs/architecture.md](docs/architecture.md) — архитектура, взаимодействие сервисов, frontend, backend, схемы БД, карта файлов
- [docs/api.md](docs/api.md) — контракт API: эндпоинты, заголовки, форматы ответов и ошибок
- [docs/ops.md](docs/ops.md) — Docker Compose, CI/CD, деплой, бэкапы
