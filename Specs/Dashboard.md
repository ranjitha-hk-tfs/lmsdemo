# Registration Requirements

## Database

Use the existing local PostgreSQL database at `localhost:5432`, database `LMS`, user `postgres`. Keep the password in the `DB_PASSWORD` environment variable or a local, untracked `.env` file. The `registration` table has an automatically generated `id` and required `name`, `email`, `course`, and `location` fields. Provide a migration to create it.

## Registration Form

The Registration navigation option opens a responsive form for Name, Email, Course, and Location. Validate all fields and email format, and show field errors, submission progress, and success or error messages. A registration records interest; it does not create an account or grant paid course access.

## Backend and Integration

A Node.js and Express API validates registration input and inserts it into PostgreSQL with a parameterized query. The React form calls this endpoint. Database credentials come from environment variables; provide an example configuration without a real password. Preserve existing functionality and design.

## Verification

Run relevant checks and verify a valid submission creates a database row while invalid submissions are rejected. Report setup, results, and any remaining limitations.
