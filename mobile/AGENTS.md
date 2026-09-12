# AGENTS.md

## Technology Stack

The mobile application uses:

* React Native;
* Expo;
* Expo Router;
* TypeScript;
* Feature-Sliced Design;
* TanStack Query;
* Zustand;
* React Hook Form;
* Zod.

Do not introduce alternative libraries when the existing stack already provides an appropriate solution.

---

## Project Structure and FSD

The mobile application uses **Feature-Sliced Design**.

Create files, folders, slices, and segments only when they are required by actual functionality.

Do not create empty or speculative architecture.

Before adding or changing code:

1. Inspect the relevant existing code.
2. Understand the current mobile architecture and conventions.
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

## Expo Architecture

The mobile application uses **Expo and Expo Router**.

The Expo Router `app` directory is located at:

```text
src/app
```

`src/app` is responsible for:

* Expo Router routes;
* navigation configuration;
* functionality specifically related to Expo Router.

Keep application business logic out of `src/app` unless it is specifically related to routing or Expo Router.

---

## Platform-Specific Code

Platform-specific implementations are allowed when required by:

* React Native;
* Expo;
* mobile UX;
* platform APIs;
* platform-specific technical limitations.

Do not create fundamentally different architecture from the web application without a platform-specific reason.

Reuse shared architectural principles and patterns where appropriate, while respecting the differences between web and mobile.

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

## Mobile UI and Styling

Follow the existing styling conventions of the mobile application.

Prefer the existing project approach over introducing a new styling solution.

Do not introduce alternative styling libraries unless explicitly requested.

Keep UI components focused on their responsibilities and avoid mixing unrelated business logic into presentation components.

---

## Mobile-Specific Code Quality

Follow the repository-wide code quality rules from the root `AGENTS.md`.

Additionally:

* keep components focused on their responsibilities;
* avoid introducing abstractions without a concrete mobile use case;
* do not refactor unrelated mobile code unless required by the current task.

---

## Scope

These instructions apply only to `mobile/`. Do not apply them to `frontend/` or `services/` without an explicit request.