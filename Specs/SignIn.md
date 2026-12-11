# Sign-in Page Requirements

**Status:** Draft for review

**Related design:** [LMS sign-in and role dashboard design](LMS-SignIn-Design.md) · [Editable draw.io diagram](LMS-SignIn-Design.drawio) · [Project scope](../Project-scope.md)

## Purpose

Provide a responsive sign-in page for existing LMS accounts. The page must work within the existing React single-page application and preserve its navigation and visual style.

## Page content

- Display the heading **Login screen**.
- Provide required, clearly labeled **Email** and **Password** fields. Mask the password and allow password managers to fill both fields.
- Provide a required **User type** selector with **Student**, **Faculty**, and **Admin** options. Do not preselect a role.
- Place a **Sign In** button below the fields.
- Provide a **Forgot password?** link when the password-reset flow is available. If it is not implemented, clearly indicate that it is unavailable rather than presenting a nonfunctional link.
- Offer a link to account creation only when that flow exists. The current course-interest registration form does not create an account and must not be presented as one.

## Validation and behavior

- Validate that all fields are completed and the email has a valid format. Show actionable messages associated with the relevant fields.
- While sign-in is in progress, show a loading state and prevent duplicate submissions.
- On failure, show a clear, general error without revealing whether an email address exists. Preserve the email and selected user type; do not display the password.
- On success, establish a secure session and navigate to the dashboard for the verified user type:
  - **Student:** Student dashboard.
  - **Faculty:** Faculty dashboard.
  - **Admin:** Admin dashboard.
- If the user was redirected from a protected page, return them to that page only when their verified role is authorized to access it; otherwise show their role-specific dashboard.
- Provide a way to sign out and invalidate the session. Handle expired sessions by requiring sign-in again.

## Dashboard destinations

| Verified user type | Destination | Initial scope |
| --- | --- | --- |
| Student | Student dashboard | Show the user's authorized courses. Course access requires verified payment. The sketch proposes assignments and adding courses; their behavior needs approval. |
| Faculty | Faculty dashboard | Show assigned courses and learner progress. Course authoring is in the project scope; adding students and managing assignments require confirmation. |
| Admin | Admin dashboard | Support authorized user and role management and course review and publishing. Confirm the creation and approval workflows for faculty, courses, and students. |

Dashboard views must show only data the verified user is authorized to access, with loading, empty, and error states. The existing registration analytics dashboard is not automatically a role-specific sign-in dashboard.

## Authentication and authorization

- Authenticate through the backend over HTTPS in deployed environments. Store passwords as secure, salted password hashes; never store or log plaintext passwords.
- Verify credentials and the assigned role on the server. The selected user type must match an authorized role; selecting **Admin** must never grant administrator access.
- Enforce access to protected API operations on the server. Use secure session handling and rate limiting for sign-in attempts.
- Do not place passwords or session credentials in URLs or browser local storage. Do not expose sensitive authentication errors to the user.

## Application integration and data

- Implement the sign-in page and authorized dashboard navigation in the React single-page application, preserving existing functionality and styling.
- Use the Node.js and Express backend for authentication, session creation and invalidation, and authorization of protected requests.
- Use a dedicated PostgreSQL account and role model. The existing `registration` table records course interest and must not be used as an account or credential store.
- Keep database and session secrets in environment variables. Do not store them in source control.
- Account creation or sign-in must not by itself grant access to paid courses; enrollment access is granted only after verified payment.

## Accessibility and responsive design

- Support keyboard navigation, visible focus, accessible labels and error messages, and sufficient contrast, targeting WCAG 2.2 AA.
- Support mobile, tablet, and desktop layouts without horizontal scrolling at supported widths.

## Acceptance criteria

1. A user can open the sign-in page and see the heading, all three fields, and the **Sign In** button.
2. Empty fields and invalid email addresses produce clear validation messages without submitting the form.
3. Valid credentials and a matching assigned role establish a session and open the corresponding Student, Faculty, or Admin dashboard, subject to the authorized return-page rule above.
4. Incorrect credentials or an unauthorized role do not establish a session or grant access.
5. Direct page navigation and API requests cannot access another role's protected data or actions.
6. Loading, error, sign-out, and session-expiry behavior work as described. The page remains usable by keyboard and at supported screen sizes.

## Decisions and dependencies

- Confirm whether **Student** maps to the project's **Learner** role and **Faculty** maps to **Instructor**.
- Define the content and permissions for each dashboard, account provisioning, session expiry, and password-reset behavior before enabling sign-in.
- A user account store, authentication API, and role management are required. The existing `registration` table records course interest and is not an account or credential store.
- Confirm whether students can self-register, how Faculty and Admin accounts are approved, and whether course selection or remarks belong in account creation or a separate process. A user must not obtain a privileged role by selecting it.
- Confirm whether students can add courses, whether faculty can add students, and whether assignments are included in the MVP. The sketch proposes these actions; they are not yet approved requirements.
