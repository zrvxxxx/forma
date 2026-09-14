# AGENTS.md

## Technology Stack

The `services/api/` service uses:

* NestJS;
* TypeScript;
* Zod;
* PostgreSQL;
* Redis;
* RxJS;
* JWT;
* Argon2id;
* HTTP-only cookies.

Use the existing stack when implementing functionality.

Do not introduce alternative libraries or infrastructure when the existing stack already provides an appropriate solution.

---

## NestJS Architecture

Follow NestJS conventions and the existing project structure.

Keep responsibilities separated between:

* controllers;
* services;
* repositories;
* modules;
* infrastructure.

Controllers should handle transport-level concerns and delegate business logic to application services.

Keep business logic out of controllers.

Services should contain application and business logic rather than database-specific implementation details.

Repositories should handle data access and persistence concerns.

Keep modules focused on a coherent area of functionality.

Do not introduce abstractions or layers that are not required by the actual functionality.

---

## DTOs and Validation

Use DTOs for API input and output contracts where appropriate.

Use **Zod** for validation according to the existing project conventions.

Validate external input at the application boundary.

Do not rely on TypeScript types alone for runtime validation.

Keep validation schemas focused on the data they validate.

Avoid duplicating validation logic across controllers, services, and repositories.

---

## Authentication

Use **JWT** for authentication according to the existing authentication architecture.

Store authentication tokens in **HTTP-only cookies**.

Use **Argon2id** for password hashing and verification.

Do not store plaintext passwords or reversible password data.

Do not expose authentication tokens or password hashes to client-side JavaScript or API responses.

Keep authentication and authorization concerns separated from unrelated business logic.

Do not introduce a different authentication mechanism or password-hashing algorithm without an explicit requirement.

---

## PostgreSQL

Use **PostgreSQL** as the primary relational database.

Keep database access inside the repository/data-access layer.

Do not place raw database queries directly inside controllers or business services.

Follow the existing database schema and query conventions.

Do not modify the database structure without a concrete requirement.

When retrieving related data, follow the backend-wide data composition rules defined in the parent `AGENTS.md`.

---

## Redis

Use **Redis** only for functionality that benefits from temporary, fast-access, or shared in-memory data.

Examples may include:

* caching;
* temporary authentication data;
* rate limiting;
* short-lived application state;
* other explicitly required use cases.

Do not introduce Redis merely because it is available.

Define appropriate expiration behavior for temporary data.

Keep Redis-specific implementation details inside the appropriate infrastructure/data-access layer.

---

## RxJS

Use **RxJS** when the functionality benefits from reactive streams or event-driven processing.

Appropriate use cases may include:

* WebSocket communication;
* microservice communication;
* event streams;
* asynchronous data streams;
* composing, transforming, filtering, or combining multiple asynchronous events.

Prefer `async/await` for ordinary request/response business logic when reactive streams do not provide a clear benefit.

Do not introduce Observables or RxJS operators unnecessarily.

Do not rewrite existing Promise-based code to RxJS without a concrete architectural or functional reason.

---

## API Design

Keep API contracts explicit and predictable.

Use appropriate HTTP methods and status codes.

Keep controllers thin and delegate application logic to services.

Do not expose database-specific implementation details directly through API responses.

Keep response structures consistent with the existing API conventions.

Do not introduce new API patterns when an existing project convention already solves the problem.

---

## TypeScript

Use TypeScript's type system to make contracts explicit.

Prefer:

* explicit domain types;
* narrow types;
* discriminated unions where appropriate;
* type-safe function boundaries.

Avoid:

* unnecessary type assertions;
* `any`;
* duplicated types;
* overly generic types that hide the actual domain model.

Use runtime validation where external data enters the application.

---

## Code Quality

Follow the general backend code-quality rules from the parent `AGENTS.md`.

Additionally:

* keep NestJS modules focused;
* keep controllers thin;
* keep business logic in services;
* keep persistence logic in repositories;
* keep infrastructure concerns isolated;
* avoid abstractions without a concrete use case;
* do not refactor unrelated API code unless required by the current task.

---

## Commands

Follow the root `AGENTS.md` command rules.

Run commands from this service's directory.

---

## Scope

These instructions apply only to `services/api/`.

Do not apply them to `frontend/`, `mobile/`, or other services under `services/` without an explicit request.