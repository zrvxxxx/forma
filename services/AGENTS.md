# AGENTS.md

> These instructions apply only when backend work is explicitly requested by the user. By default, do not modify backend services — see the Backend Restriction in the root `AGENTS.md`.

## Backend Services

The `services/` directory contains multiple independent backend services.

Each service is an independent project with its own dependencies, configuration, scripts, and conventions.

When working on a backend task:

1. Determine which service owns the functionality.
2. Work within that service's architecture and conventions.
3. Do not modify another service unless explicitly requested or required by the task.

Do not assume that dependencies, scripts, configuration, or implementation from one service exist in another service.

---

## Service Boundaries

Keep backend services isolated and focused on their own responsibilities.

Do not introduce direct dependencies between services without a concrete requirement.

Do not move business logic between services simply to avoid duplication.

When communication between services is required, use the existing project mechanism rather than introducing a new communication pattern without a concrete requirement.

Do not prepare architecture for future services or integrations unless explicitly requested.

---

## Backend Architecture

Keep responsibilities separated between:

* transport/API layer;
* business logic;
* data access;
* infrastructure.

Business logic should not depend unnecessarily on transport-specific details.

Data access should remain focused on persistence concerns.

Avoid placing business logic directly inside controllers or route handlers.

Keep side effects explicit and easy to identify.

---

## Data Composition

### Default: API Composition

Use **API Composition** as the default approach when combining data from multiple repositories or tables.

Each repository should generally perform a simple query against its own table.

The service layer combines the required data in application memory.

Example:

```text
Repository A → SELECT from workouts
Repository B → SELECT from exercises
                    ↓
                 Service
                    ↓
             composed result
```

This keeps repositories focused and makes data composition explicit in the business layer.

Unless explicitly requested otherwise, prefer API Composition over cross-table SQL queries.

Do not introduce complex cross-table queries when simple repository queries and service-level composition are sufficient.

### SQL JOIN

SQL `JOIN` may be used as a pragmatic alternative when there is a concrete reason to perform the composition in the database.

The location of the query should be determined by the **base entity of the response** — the entity represented in the query's `FROM` clause.

For example, if the response is fundamentally based on workouts, the query belongs to the workout-related repository even when additional exercise data is joined into the result.

Use SQL `JOIN` only when it provides a clear advantage for the specific task, such as a query that naturally represents a single read result or avoids unnecessary database round trips.

Do not use SQL `JOIN` merely to move business composition into the database.

---

## Code Quality

Write clean, readable, maintainable, and type-safe backend code.

Follow practical Clean Code principles with engineering judgment.

Prefer:

* clear and meaningful names;
* focused responsibilities;
* small and understandable functions;
* explicit side effects;
* strong typing;
* predictable control flow;
* existing project patterns;
* simple solutions over unnecessary abstractions.

Avoid:

* unnecessary duplication;
* premature abstraction;
* unnecessary complexity;
* speculative architecture;
* weak typing;
* `any` unless unavoidable and justified;
* hidden side effects;
* business logic in transport layers;
* unrelated refactoring;
* commented-out obsolete code.

Do not apply Clean Code principles mechanically when doing so makes the implementation more complicated or less readable.

---

## Configuration and Environment

Keep configuration separate from business logic.

Do not hardcode:

* secrets;
* credentials;
* environment-specific URLs;
* connection strings;
* environment-specific configuration.

Use the service's existing configuration approach.

Do not introduce a new configuration mechanism when an existing project convention already provides one.

---

## Error Handling

Use explicit and predictable error handling.

Errors should contain enough information to identify the failure while avoiding unnecessary exposure of internal implementation details.

Do not silently swallow errors.

Do not use generic error handling as a replacement for proper domain or application-level error handling.

Follow the existing error-handling conventions of the service.

---

## Testing

Tests should focus on observable behavior and meaningful application logic.

Prefer testing:

* business logic;
* important data-access behavior;
* API behavior;
* integration points;
* critical edge cases.

Do not add tests solely to increase coverage numbers.

Follow the testing tools and conventions already used by the specific service.

When the user requests tests or asks for test-related changes, modify only the tests and supporting code required for that task.

---

## Working With Existing Services

Before changing backend code:

1. Inspect the relevant service structure.
2. Read its `package.json`.
3. Identify its existing architecture and conventions.
4. Reuse existing implementations when appropriate.
5. Make the smallest necessary change.

Do not refactor unrelated backend code.

Do not introduce a new architectural pattern when the existing pattern already solves the problem.

When the user asks for advice, review, analysis, or a plan, provide that without modifying backend production code unless the user explicitly asks for implementation.

---

## Scope

These instructions apply to backend services under `services/`.

Service-specific `AGENTS.md` files may define additional rules for individual services.

Do not apply service-specific rules to other backend services unless explicitly requested.