# Code lifecycle hooks

`quality.js` runs lint and refreshes `codeQuality.html`, runs the application tests, and builds the production frontend. A failure stops the lifecycle with a nonzero exit code. Run `npm run quality` at any time. `npm run dev` runs it automatically before the development servers start; `npm test` runs lint first; and `npm run build` runs lint and tests before building. The lifecycle avoids recursive npm hooks when running its internal test and build stages.

After this directory is initialized as a Git repository, enable the included pre-commit hook with `git config --local core.hooksPath hooks`. Git for Windows supplies the shell needed by `pre-commit`; on Unix, also make it executable with `chmod +x hooks/pre-commit`. This setting replaces any existing `core.hooksPath`, so inspect existing hooks before enabling it. Git hooks can be bypassed and do not run until installed; configure CI to run `npm run quality` as well if enforcement is required.

Automated checks cannot prove production readiness or safely refactor and optimize arbitrary code. Review each change for correctness, security, accessibility, performance, opportunities for behavior-preserving refactoring, and operational requirements. Run appropriate database integration and other release checks separately; see the root README and repository guidelines.
