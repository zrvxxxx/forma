# Инфраструктура и эксплуатация forma

Docker Compose, CI/CD, деплой и бэкапы. Ссылка на этот документ — в [README](../README.md); сервисы и схемы БД описаны в [architecture.md](architecture.md).

## docker-compose.yml (dev)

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

## docker-compose.test.yml (CI)

- отдельные тестовые БД: `api_test` (5432), `exercise_test` (5433);
- Redis без volume;
- API стартует командой `pnpm run migrate:prod:up && node dist/main.js`, exercise-library — `migrate:prod:up && seed:prod && node dist/main.js`;
- тестовые env прокидываются в контейнеры, `depends_on` с `condition: service_healthy`.

## CI/CD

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

## Схема деплоя

```mermaid
flowchart LR
  GH["GitHub Actions"] -->|"build"| GHCR["GitHub Container Registry"]
  GHCR -->|"image"| Render["Render (API)"]
  GHCR -->|"image"| RenderEL["Render (exercise-library)"]
  GH -->|"vercel build/deploy"| Vercel["Vercel (frontend)"]
  GH -->|"migrations"| Neon[("Neon PostgreSQL")]
  Render --> Neon
  Render --> Upstash[("Redis (Upstash)")]
  Render -->|"HTTP"| RenderEL
  RenderEL --> NeonEL[("Neon PostgreSQL (exercise-library)")]
```

| Платформа | Назначение |
|---|---|
| Vercel | frontend |
| Render | API и exercise-library (деплой по webhook) |
| GitHub Container Registry | Docker-образы |
| Neon | production PostgreSQL для обоих сервисов |
| Upstash | production Redis (сессии и идемпотентность API) |
| GitHub Actions Artifacts | ночные бэкапы БД |
| GlitchTip / Sentry | мониторинг ошибок (опционально, через DSN) |

## Бесплатные тарифы

Все платформы выше используются на бесплатных тарифах. Практические последствия:

- первый запрос после простоя может выполняться долго, пока сервис запускается;
- возможна кратковременная недоступность серверов, но на практике это случается редко;
- на ограничения тарифов стоит ориентироваться и при планировании нагрузки, бэкапов и размера баз данных.
