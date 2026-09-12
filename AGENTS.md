# AGENTS.md

## Repository Structure

This repository contains three parts:

* `frontend/` — Next.js web application;
* `mobile/` — Expo mobile application;
* `services/` — backend services.

The repository structure is:

```text
/
├── frontend/       # Next.js web application
├── mobile/         # Expo mobile application
└── services/       # Backend services
    └── api/        # Main backend API
```

The web and mobile applications are located in separate directories within the same repository.

Each application and backend service has its own:

* `package.json`;
* `pnpm-lock.yaml`;
* dependencies;
* configuration;
* scripts;
* project conventions.

The web and mobile applications are **not a monorepo workspace** and must not be treated as a shared package/workspace structure.

Do not use pnpm workspaces unless explicitly requested.

When working on an application or backend service, use only that project's:

* `package.json`;
* `pnpm-lock.yaml`;
* dependencies;
* configuration;
* scripts;
* project conventions.

Do not assume that a dependency, script, configuration, or implementation from another application or service exists in the current project.

Do not modify another application or backend service unless explicitly requested.

---

## Project Context

This project is a workout creation and progress tracking application.

The backend is developed by the user.

Do not implement speculative functionality or prepare architecture for future features unless explicitly requested.

---

## Backend Structure

All backend services are located under:

```text
services/
```

The main backend API is currently located at:

```text
services/api/
```

`services/` is intended to contain multiple independent backend services as the project grows.

Currently, `services/api/` is the only backend service.

Do not assume that `services/` is itself a single backend application.

When working on a backend-related task, determine which service the task belongs to before making changes.

Do not modify or refactor one backend service because of a task belonging to another service unless explicitly required.

---

## Backend Restriction

The backend must **not** be modified unless explicitly requested by the user.

Do not modify, implement, or refactor backend functionality without an explicit request.

This includes:

* API behavior;
* business logic;
* database structure;
* backend architecture;
* routes;
* services;
* middleware;
* configuration;
* infrastructure;
* backend dependencies.

The only exception is backend tests when explicitly requested by the user.

If a frontend or mobile task requires backend functionality that does not currently exist, do not implement it automatically.

Instead, clearly identify the missing backend requirement and ask the user whether the backend should be changed.

---

## Rule Priority

When rules conflict, follow this priority:

1. Explicit user request for the current task;
2. Project-specific instructions in the applicable `AGENTS.md`;
3. Applicable technology-specific rules;
4. Existing project conventions;
5. General best practices.

More specific `AGENTS.md` files apply to the directories within their scope.

---

## Package Manager

This repository uses **pnpm 12.3.4**.

The same pnpm version is used by:

* `frontend/`;
* `mobile/`;
* `services/api/`;
* other backend services added under `services/`.

Always use pnpm for package management and project commands.

Do not use:

* npm;
* yarn;
* bun.

Each application and backend service has its own `package.json` and `pnpm-lock.yaml`.

Do not create lockfiles for other package managers.

---

## Project Structure and FSD

Both web and mobile applications use **Feature-Sliced Design**.

Create files, folders, slices, and segments only when they are required by actual functionality.

Do not create empty or speculative architecture.

Before adding or changing code:

1. Inspect the relevant existing code.
2. Understand the current architecture and conventions.
3. Determine which FSD layer owns the functionality.
4. Check whether suitable functionality already exists.
5. Make the smallest necessary change.
6. Verify that the change respects FSD boundaries.

Avoid:

* circular dependencies;
* unnecessary cross-layer coupling;
* premature abstractions;
* abstractions created only for possible future reuse;
* duplicating existing functionality;
* unrelated refactoring.

Reuse existing functionality when appropriate.

---

## Code Quality

Write clean, readable, maintainable, and type-safe code.

Follow practical Clean Code principles with engineering judgment.

Prefer:

* clear and meaningful names;
* focused responsibilities;
* explicit side effects;
* simple and understandable solutions;
* existing project patterns;
* appropriate reuse;
* strong typing.

Avoid:

* unnecessary duplication;
* premature abstraction;
* unnecessary complexity;
* speculative architecture;
* weak typing;
* `any` unless unavoidable and justified;
* unrelated refactoring;
* commented-out obsolete code.

Do not apply Clean Code rules mechanically when doing so makes the implementation worse.

---

## Working With Existing Code

Modify only what is necessary to complete the user's request.

Preserve:

* existing architecture;
* existing conventions;
* existing project patterns;
* unrelated functionality.

Do not:

* refactor unrelated code;
* introduce speculative improvements;
* change architecture without a concrete requirement;
* modify another application without being asked;
* modify the backend unless explicitly allowed by the Backend Restriction.

---

## Commands

Always inspect the relevant `package.json` before running or recommending project commands.

Use the project's **actual scripts**.

Always run commands using pnpm.

Run commands from the appropriate application or service directory.

Typical commands may include:

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm test
```

These are examples only.

**Do not invent commands.**

If a required validation script does not exist in `package.json`, do not assume its name.

---

## Verification

Before considering a task complete, verify:

* the requested functionality is implemented;
* only necessary files were modified;
* the correct application or service was modified;
* FSD boundaries are respected;
* existing project conventions are preserved;
* other applications and services were not modified unnecessarily;
* backend files were not modified unless explicitly requested;
* relevant linting was run when available;
* relevant type checking was run when available;
* relevant tests were run when available.

Fix issues caused by your changes before considering the task complete.

---

## Final Principle

Optimize for the **simplest correct solution** that fits:

* the user's request;
* the current application or service;
* the existing architecture;
* the technology stack;
* long-term maintainability.

Do not optimize for the largest, most abstract, or most sophisticated solution.

Do not add complexity without a concrete requirement.