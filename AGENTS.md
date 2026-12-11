# Repository Guidelines

## Project Structure & Scope

This repository currently contains planning documents, not an application implementation:

- `LMSPRD.pdf` is the draft product requirements document and source of detailed acceptance criteria.
- `Project-scope.md` summarizes the MVP, deferred features, dependencies, and release criteria.
- `tmp/` contains temporary PDF-reading dependencies; it is not application source.

Read the PRD and scope before proposing or implementing features. Keep deferred features out of the MVP unless the scope is explicitly changed. Course names, prices, durations, and success targets in the PRD are illustrative and require approval.

## Build, Test, and Development

The application uses React, Node.js, Express, and PostgreSQL. Install dependencies with `npm install`, run locally with `npm run dev`, build with `npm run build`, and run tests with `npm test`. Database-backed commands and environment prerequisites are documented in [README.md](README.md).

For every new or changed code file, run `npm run lint` and refresh the root `codeQuality.html` report before completing the change. The command checks all project JavaScript and JSX files, including new files, and returns a failing exit status for lint errors. `npm test` runs the same check first. When delegation is available and requested, use the Quality checker sub-agent for this task; otherwise run the command directly. The sub-agent is a review role, while the command and this instruction provide the repeatable project workflow.

## Code Lifecycle

For every new or changed code file, run `npm run quality` before completing the work. It lints, refreshes `codeQuality.html`, runs the application tests, and builds production assets. Review the change for errors, security, accessibility, performance and behavior-preserving refactoring; apply improvements appropriate to the change. Automated checks do not establish production readiness. Use the additional integration and release checks relevant to the change. Hook setup and limitations are documented in [hooks/README.md](hooks/README.md).

## Coding Style & Organization

No language-specific formatter, linter, indentation rule, or source layout has been established. Follow the conventions of existing code when adding modules; introduce and document shared formatting rules with the implementation. Use descriptive names and keep related tests and assets easy to locate. Write documentation in Markdown with clear headings and relative links to repository files.

## Responsive Design

Every new website page, form, image, and video must be responsive using Bootstrap. Use Bootstrap's responsive grid, utilities, form styles, fluid images, and aspect-ratio helpers as appropriate; add custom styles only where needed. Preserve accessibility, image and video proportions, and usable controls across mobile, tablet, and desktop. Check new content at the supported widths in `Project-scope.md` and avoid horizontal page scrolling.

## Testing & Release

When the application exists, add tests for meaningful behavior and document the framework and commands used. Validate the critical purchase and failure paths, payment-confirmed access, persistent progress, quizzes, and certificates. Check responsive layouts, accessibility, security, recovery, and monitoring before launch. The scope requires all must-have acceptance criteria to pass and business-owner launch approval.

## Security & Configuration

Keep credentials and secrets out of source control. The PRD calls for HTTPS, hashed passwords, server-side authorization, secure sessions, rate limits, and verified payment webhooks; do not store card details. Process payment events idempotently to prevent duplicate orders or enrollments. Confirm privacy, tax, refund, and revocation rules with the business before implementing those policies.

## Commits & Pull Requests

No Git history is available here, so no established commit convention can be inferred. Use concise, descriptive commit subjects. For pull requests, explain the change and validation performed, link the relevant issue when available, and include screenshots for user-facing changes.
