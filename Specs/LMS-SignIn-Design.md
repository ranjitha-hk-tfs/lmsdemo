# LMS Sign-in and Role Dashboard Design

**Status:** Draft for stakeholder review  
**Date:** 11 December 2026  
**Sources:** User-provided sketch, [sign-in requirements](SignIn.md), and [project scope](../Project-scope.md)  
**Editable diagram:** [LMS-SignIn-Design.drawio](LMS-SignIn-Design.drawio)

## 1. Purpose and scope

Design a sign-in experience and role-based navigation for students, faculty, and administrators. The diagram translates the sketch into a proposed flow; it is a design, not a claim that these capabilities are implemented.

The existing registration form records course interest. It is not a user account, sign-in, or course enrollment. A separate account and authentication system is required.

## 2. User flow

1. A user opens **Sign In** and enters email, password, and user type: Student, Faculty, or Admin.
2. The client validates required fields and email format, then submits credentials to the backend over HTTPS in deployed environments. Show progress and prevent duplicate submissions.
3. The backend verifies the password and the user's assigned role. A selected role alone never grants access.
4. On failure, show a general error and permit retry without revealing whether the account exists. Provide password reset only when that flow is available.
5. On success, establish a secure session and route to the corresponding dashboard. An intended protected page may take precedence only if the verified role is authorized to access it.
6. Provide sign-out, session invalidation, and a sign-in prompt when a session expires.

## 3. Screens and proposed capabilities

| Screen | Design content | Status / boundary |
| --- | --- | --- |
| Login screen | Email, masked password, user-type selector, Sign In button, validation and failure messages. | Required by [SignIn.md](SignIn.md). |
| Student dashboard | Courses and assignments; the sketch also shows **Add Course**. | Course access follows the project's verified-payment rule. Assignment and add-course behavior require definition and approval. |
| Faculty dashboard | Assigned courses and learner progress; the sketch suggests adding students and handling assignments. | Course authoring and progress review are in scope. Student creation and assignment permissions require confirmation. |
| Admin dashboard | User and role management, course review and publishing; the sketch suggests adding faculty, courses, and students. | Administrative actions require server-side authorization. Confirm the exact creation and approval workflows. |
| New user account request | The sketch shows name, email, password, user type, course, remarks, and Submit. | Proposed only. Confirm which fields are needed, who can create accounts, and how roles are assigned. Do not grant Faculty or Admin access through self-selection. |

The sketch does not clearly assign every annotation to a role. The dashboard mapping above is a proposed interpretation for review. **Student/Learner** and **Faculty/Instructor** role mappings also require confirmation.

## 4. Proposed system design

- **React SPA:** Sign-in form, input feedback, role-specific dashboard views, and session-expiry handling. Hide unavailable actions and show loading, empty, and error states.
- **Node.js / Express API:** Validate input; authenticate users; create and invalidate sessions; enforce role and resource permissions on every protected request. Dashboard data must be filtered by the authorized user and role.
- **PostgreSQL:** A dedicated user account and role model is needed. Keep it separate from the existing `registration` table. Course, enrollment, and assignment data models must be agreed before implementation.
- **Session security:** Use secure session handling, salted password hashes, rate limiting, and server-side authorization. Do not log passwords or place credentials in URLs or browser local storage. Keep secrets in environment variables.
- **Course access:** Account creation and sign-in do not grant paid course access. Grant enrollment access only after verified payment, as specified in the project scope.

## 5. New-user flow and open decisions

The sketch's “New User Sign Here” suggests an account-creation path. The current sign-in specification allows an account-creation link only once a real account flow exists. Confirm:

1. Whether students may self-register and how Faculty and Admin accounts are provisioned and approved.
2. Whether course selection and remarks belong in account creation, course-interest registration, or a separate workflow.
3. Whether students may add courses themselves, and whether faculty can add students or create and manage assignments.
4. Dashboard content, data ownership, access rules, landing-page precedence, session expiry, and password-reset process.
5. Whether assignments are part of the MVP; they are depicted in the sketch but not defined in the current project scope.

Until these decisions are made, the dotted account-request flow and starred dashboard items in the diagram are proposals, not approved functionality.

## 6. Experience and acceptance

- The login screen and dashboards adapt to mobile, tablet, and desktop; controls have accessible labels, visible keyboard focus, and sufficient contrast, targeting WCAG 2.2 AA.
- Valid credentials with a matching role open the authorized destination; invalid credentials or a mismatched role do not establish a session.
- Direct navigation or API requests cannot access another role's protected data or actions.
- Failed, loading, empty, and expired-session states are understandable and do not expose sensitive information.
- Verify sign-in, role enforcement, session expiry and sign-out, plus relevant dashboard actions and responsive behavior before release.
