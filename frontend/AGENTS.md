# AGENTS.md

## Technology Stack

The frontend uses:

* Next.js;
* TypeScript;
* React;
* App Router;
* SCSS Modules;
* Feature-Sliced Design;
* TanStack Query;
* Zustand;
* React Hook Form;
* Zod.

Do not introduce alternative libraries when the existing stack already provides an appropriate solution.

---

## Project Structure and FSD

The frontend uses **Feature-Sliced Design**.

Create files, folders, slices, and segments only when they are required by actual functionality.

Do not create empty or speculative architecture.

Before adding or changing code:

1. Inspect the relevant existing code.
2. Understand the current frontend architecture and conventions.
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

## Next.js Architecture

The frontend uses **Next.js App Router**.

`src/app` is responsible for:

* Next.js routing;
* framework infrastructure;
* functionality specifically related to Next.js.

The main implementation of application pages belongs to the FSD `pages` layer.

Keep application business logic out of `src/app` unless it is specifically related to Next.js framework concerns.

---

## Server and Client Components

Use Server Components by default.

Add `'use client'` only when client-side functionality is required, including:

* event handlers;
* React hooks;
* browser APIs;
* React Hook Form;
* Zustand;
* TanStack Query client hooks.

Do not convert an entire page into a Client Component when only a small interactive part requires client-side functionality.

Keep Client Component boundaries as small as reasonably possible.

---

## State Management

Choose state management based on the type of state.

### TanStack Query

Use TanStack Query for:

* server state;
* API data;
* caching;
* queries;
* mutations;
* synchronization.

### Zustand

Use Zustand for:

* global client state.

### Local React State

Use local React state for:

* component-local state;
* temporary UI state that does not need global access.

Do not store server state in Zustand without a clear reason.

Avoid unnecessary duplication of the same state across:

* TanStack Query;
* Zustand;
* local state.

Use React Hook Form for forms and Zod for validation.

---

## Styling

The frontend uses **SCSS Modules**.

Do not introduce:

* Tailwind CSS;
* CSS-in-JS;

unless explicitly requested.

Use **CSS Custom Properties** for all theme-dependent values.

Do not use SCSS variables for values that must dynamically change when switching themes.

SCSS variables may be used for static compile-time values when appropriate and consistent with existing project conventions.

---

## Frontend-Specific Code Quality

Follow the repository-wide code quality rules from the root `AGENTS.md`.

Additionally:

* keep components focused on their responsibilities;
* avoid introducing abstractions without a concrete frontend use case;
* do not refactor unrelated frontend code unless required by the current task.

---

## Scope

These instructions apply only to `frontend/`. Do not apply them to `mobile/` or `services/` without an explicit request.