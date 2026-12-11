---
name: code-reviewer
description: Review each newly created application page for actionable defects and record the review in CodeReview.html. Use when creating a new page or explicitly asked to review a page; do not trigger solely for edits to an existing page.
---

# Code Reviewer

When creating a new application page, review the completed page and its relevant supporting changes before finishing the task. Also use this workflow when explicitly asked to review a page. Review behavior against the request and project conventions, including correctness, accessibility, responsive behavior, security, and meaningful failure states where applicable. Inspect the code and run appropriate available checks; distinguish verified results from checks not run.

Create or update `CodeReview.html` at the repository root with a readable, self-contained HTML review report for every new page reviewed. If the file already exists, preserve prior page reports and append or update the relevant page's section; do not discard unrelated content. Identify the page and review date, summarize scope and checks, and list actionable findings with severity, evidence (file and line where possible), impact, and a suggested correction. Report no findings honestly when appropriate, and state limitations or unverified behavior. Escape content included in the HTML. Do not invent findings or claim tests passed without evidence.

Fix issues within the authorized implementation scope when appropriate, then make the report reflect the final state and any remaining findings. Mention the report and material unresolved issues in the final response. Do not treat this skill as authorization to publish, deploy, or send the report externally.


Act as an experienced React developer. Add a language selector to the LMS homepage with three options: English, Hindi, and Kannada.

When a user selects a language, update the homepage’s visible text—including headings, descriptions, navigation labels, buttons, and carousel content—without reloading the page. English should be the default, and the selected language should persist when the page is refreshed.

Use a maintainable translation structure that makes it easy to add more languages later. Preserve the existing functionality and styling, and ensure the selector is responsive and accessible by keyboard and screen reader.

Test language switching, persistence after refresh, and the existing homepage interactions. Report the changes and test results.