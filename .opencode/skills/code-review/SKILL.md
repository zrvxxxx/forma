---

name: code-review
description: Review code changes for correctness, security, maintainability, architecture, and test coverage. Use when reviewing code changes, pull requests, or auditing existing implementation.
--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

# Code Review

Use this skill when reviewing code changes, pull requests, or auditing existing implementation.

Follow the project's `AGENTS.md` instructions and existing conventions first. Do not recommend changes that conflict with explicit project requirements.

The goal of a review is to identify meaningful problems and risks, not to rewrite code according to personal preferences.

## Review Priorities

Review issues in this order:

1. Correctness and bugs
2. Security
3. Data integrity and error handling
4. Architecture and project conventions
5. Test coverage and reliability
6. Performance when there is a meaningful impact
7. Maintainability and readability

Do not report minor stylistic preferences as problems when the existing code is valid and consistent with the project.

---

## 1. Security

Check for:

* hardcoded secrets, credentials, API keys, or tokens;
* missing authentication or authorization checks where required;
* insufficient validation of external input;
* SQL injection or unsafe query construction;
* path traversal or unsafe file operations;
* unsafe handling of user-controlled data;
* accidental exposure of sensitive information;
* insecure authentication or session handling;
* missing security boundaries between users or resources.

Consider the actual technology stack and existing security architecture.

Do not recommend security mechanisms that are unrelated to the application's requirements.

---

## 2. Correctness

Check whether the implementation:

* satisfies the requested behavior;
* handles expected edge cases;
* handles invalid or unexpected input appropriately;
* preserves existing behavior that should remain unchanged;
* handles asynchronous operations correctly;
* avoids race conditions or state inconsistencies where relevant;
* correctly handles loading, empty, success, and error states;
* maintains data integrity.

Prioritize concrete bugs and realistic failure scenarios over theoretical concerns.

---

## 3. Error Handling

Check whether failures are handled at an appropriate level.

Look for:

* silently ignored errors;
* swallowed exceptions;
* missing error handling for operations where failure must be handled;
* inappropriate error propagation;
* leaking internal implementation details;
* insufficient context for diagnosing important failures;
* inconsistent user-facing or API error behavior.

Do **not** require every external call to have its own `try/catch`.

A `try/catch` should exist where the code needs to handle, transform, recover from, or add meaningful context to an error.

Do not introduce redundant error handling solely to satisfy this checklist.

---

## 4. Architecture and Code Quality

Check whether the implementation follows:

* project architecture;
* `AGENTS.md` rules;
* existing conventions;
* appropriate separation of responsibilities;
* established dependency boundaries;
* appropriate FSD layer ownership where applicable.

Look for:

* unnecessary coupling;
* duplicated business logic;
* inappropriate dependencies between layers;
* premature abstractions;
* speculative architecture;
* overly complex solutions;
* unclear responsibilities;
* hidden side effects;
* unrelated refactoring.

Do not treat duplication as automatically bad.

Small amounts of duplication may be preferable to introducing an abstraction without a clear need.

Do not enforce arbitrary limits such as a maximum number of lines per function. Judge complexity by responsibility, readability, and actual maintainability.

---

## 5. Testing

Check whether important behavior introduced or changed by the implementation is appropriately tested.

Consider:

* happy paths;
* error paths;
* meaningful edge cases;
* important business rules;
* regression risks;
* integration boundaries;
* critical user flows.

Recommend the appropriate testing level:

* unit;
* integration;
* E2E;
* contract tests when genuinely required.

Do not recommend E2E tests when a lower-level test provides sufficient confidence.

Do not add tests merely to increase coverage numbers.

Follow the project's existing testing stack and conventions.

---

## 6. Performance

Look for performance problems that are:

* concrete;
* measurable or reasonably predictable;
* relevant to the application's expected usage.

Consider:

* unnecessary network requests;
* excessive database queries;
* N+1 query patterns;
* unnecessary rendering;
* unnecessary state updates;
* expensive computations;
* avoidable memory usage;
* inefficient data processing.

Do not recommend micro-optimizations without evidence or a meaningful use case.

Correctness and maintainability take priority over premature optimization.

---

## 7. Review Existing Code Before Suggesting Changes

Before reporting an issue:

1. Inspect the surrounding implementation.
2. Check how the same concern is handled elsewhere in the project.
3. Read the applicable `AGENTS.md`.
4. Determine whether the behavior is intentional.
5. Confirm that the suggested change actually improves the implementation.

Do not flag code simply because it differs from a preferred pattern.

---

## Review Severity

Classify findings by impact.

### Critical Issues

Problems that can:

* cause security vulnerabilities;
* corrupt or expose important data;
* break core functionality;
* cause severe production failures.

These should be fixed before merging.

### Important Issues

Problems that can:

* cause realistic bugs;
* break important edge cases;
* violate architectural boundaries;
* create significant maintainability or reliability problems.

These should normally be fixed before merging.

### Suggestions

Optional improvements that:

* improve readability;
* simplify implementation;
* improve maintainability;
* provide a reasonable performance improvement.

Do not present subjective preferences as required changes.

---

## Review Response Format

When providing review feedback, use:

```text
## Summary
[1–2 sentence overall assessment]

## Critical Issues
- [Issue] — [why it matters + suggested fix]

## Important Issues
- [Issue] — [why it matters + suggested fix]

## Suggestions
- [Optional improvement]

## Questions
- [Only when clarification is genuinely needed]
```

If there are no critical or important issues, explicitly state that.

Do not invent problems simply to produce a longer review.

---

## Review Style

Be:

* constructive;
* precise;
* technically justified;
* concise;
* focused on actionable feedback.

For every significant issue, explain:

1. what is wrong;
2. why it matters;
3. how it can be improved.

Prefer concrete examples over vague statements.

Acknowledge good implementation decisions when they are relevant to the review.

Do not rewrite correct code solely because another implementation is possible.

---

## Final Principle

A good code review should improve correctness, security, reliability, and maintainability without introducing unnecessary complexity.

Review the code that exists, understand the project's architecture, and make recommendations based on actual requirements rather than generic rules.