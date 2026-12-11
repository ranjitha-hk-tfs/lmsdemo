# Project Scope: Learning Management System

**Status:** Draft for stakeholder review  
**Source:** LMSPRD.pdf, version 1.0, dated 10 December 2026  
**Product owner:** To be assigned

## LMS portal homepage

- Build the homepage with React and initialize the React project using an `npx` command.
- Make the homepage responsive.
- Build the application as a single-page application (SPA).
- Include navigation options for Home, Courses, Registration, External Data, and Contact Us, with External Data immediately after Registration.

## Course navigation

- When a user hovers over **Courses**, display these course options:
  - MEAN Stack
  - MERN Stack
  - Full Stack
- When a user hover **MEAN Stack**, display the technologies covered:
  - MongoDB
  - Express.js
  - Angular
  - Node.js
- Similarly add other options
- Provide equivalent keyboard and touch access to the menus.
- Make each course option clearly clickable and provide a way to return to the course list.
- Implement the interaction in React and maintain a professional, responsive layout on mobile, tablet, and desktop. Preserve existing functionality and styling.

## Course slider

- Add a responsive Bootstrap carousel to the homepage with four slides presenting course details.
- Show the course name, a short description, and the price on each slide when those details are available.
- Provide carousel navigation controls and indicators, with accessible labels and keyboard support.
- Ensure the carousel works across mobile, tablet, and desktop screen sizes and remains consistent with the existing design.

## External data using Axios

- Add an **External Data** option to the navigation menu immediately after **Registration**.
- Use Axios to fetch user data from `https://jsonplaceholder.typicode.com/users`.
- Display the fetched data in a professionally styled table.
- Make the table responsive across mobile, tablet, and desktop screens.
- Provide clear loading, error, and empty states.

## Purpose and objectives

Deliver a responsive learning platform where visitors can discover and purchase courses, learners can study at their own pace and track progress, instructors can manage assigned course content, and administrators can oversee the catalog, users and transactions.

The initial release aims to make course information and pricing easy to compare, support learning across devices, and provide the controls needed to publish courses and monitor enrollment and completion.

## Users

| Role | Scope of use |
| --- | --- |
| Visitor | Browse, search and filter the catalog; view course details; register or sign in. |
| Learner | Purchase courses, access lessons, resume progress, take quizzes and obtain eligible certificates. |
| Instructor | Create and edit assigned course drafts, organize lessons and quizzes, upload content and review learner progress. |
| Administrator | Manage users and roles, publish or unpublish courses, inspect orders and view basic reports. |

## In scope for the MVP

### Accounts and access

- Email and password registration, sign-in, logout and password reset.
- Role-based access, with protected functions restricted to authorized users.
- Enrollment access granted only after verified payment confirmation.

### Course discovery

- Public, responsive course catalog with title search and category filters. Results show title, level, duration and price; an empty result provides a way to clear filters.
- Course detail pages showing description, learning outcomes, syllabus, instructor, duration and price.
- An unauthenticated visitor who chooses to enroll is directed to sign in and returned to checkout.

### Purchase and enrollment

- Individual course checkout displaying the course, price and applicable charges before payment.
- Payment gateway integration with verified webhooks, order confirmation and purchase confirmation email.
- Failed or cancelled payments do not grant access. Payment events are processed idempotently to prevent duplicate orders or enrollments on retry.

### Learning and completion

- A course player for video or text lessons, eligible lesson completion, persistent progress and resumption from the last saved position.
- Basic quizzes showing score and pass/fail status, with passing thresholds and permitted attempts configurable per course.
- Downloadable certificates available only after required lessons and configured assessments meet completion rules. Certificates identify the learner, course, completion date and unique certificate ID.

### Course and platform administration

- Instructor tools to create course drafts and organize lessons and quizzes.
- Administrator controls to publish and unpublish courses; unpublished courses are excluded from the public catalog.
- Administrator views for users and orders, role changes, and basic enrollment and completion counts.

### Experience, technology and operations

- Fluid layouts for mobile (320–767 px), tablet (768–1023 px) and desktop (1024 px and above), without horizontal scrolling at supported widths. Provide clear navigation, an accessible small-screen menu, and loading, empty and error states.
- Target WCAG 2.2 AA, including keyboard navigation, visible focus, accessible labels, sufficient contrast and captions for video.
- React frontend and Node.js/Express REST API with input validation, server-side authorization and versioned endpoints. Use a relational database for core records and object storage with streaming-capable delivery for course assets.
- Integrate transactional email for password resets and purchase confirmations. Deploy frontend and API through CI/CD with managed secrets, centralized logs, monitoring and backups.
- Apply HTTPS, hashed passwords, secure session handling, rate limits and webhook signature verification. Do not store card details.
- Target 75th-percentile page-load LCP of 2.5 seconds or less on representative mobile connections, measured in production, and 99.5% monthly application availability excluding planned maintenance. Define backup and recovery procedures before launch.
- Collect only necessary personal data; define retention, deletion, consent and applicable legal requirements with the business.

## Out of scope for the MVP

Live classes, subscriptions, instructor payouts, course reviews, discussion forums, native mobile apps, multilingual support and offline learning are deferred pending validation.

## Key business rules and data

- Each enrollment links one learner to one course and is created or enabled after verified payment.
- A course is complete when all required lessons and configured assessments are passed.
- Core records comprise User, Role, Course, Section, Lesson, Quiz, Question, Enrollment, Progress, Order, Payment and Certificate.
- Refund, access revocation and tax rules require product and legal approval.

## Assumptions and decisions required

The PRD assumes a public English-language catalog, on-demand courses, one-time individual purchases and an initial INR price list. The proposed course names, prices, durations and targets are illustrative and are not approved business facts.

Before implementation, stakeholders must confirm the target audience, launch geography, currency, catalog and pricing, tax and refund policies, payment provider, content rights, user roles and course content. A product owner must be assigned. Define privacy requirements and resolve revocation rules with the appropriate business and legal owners.

## Dependencies and risks

- Approved, accessible course content and rights; video captioning and delivery costs may affect scope and schedule.
- Selection and availability of a payment provider, transactional email provider, hosting and media delivery.
- Verified, idempotent payment processing and reconciliation are needed to manage failed payments and duplicate webhooks.
- Timely decisions on commercial, privacy and legal policies are needed to implement and launch the service.

## Delivery phases

1. **Define:** Confirm the catalog, pricing, policies, payment provider, roles and course content.
2. **Build:** Deliver accounts, catalog, checkout, learning player and course administration; integrate payments and email.
3. **Validate and launch:** Test purchase, payment failure, access, progress, quizzes and certificates end to end; test responsive layouts, accessibility and security; validate recovery and monitoring.

## Acceptance and release criteria

All MVP must-have criteria in the source PRD, FR-01 through FR-09, must pass. Payment confirmation and access must be verified; critical security issues must be resolved; approved content must be published; and business owners must approve launch. Validation covers the critical journeys, supported device layouts, accessibility, security, recovery and monitoring.

## Proposed success measures

| Measure | Initial target |
| --- | --- |
| Purchase conversion | Establish a launch baseline; target 3% of course-detail visitors purchasing within 30 days. |
| Course completion | 50% of enrolled learners complete within 90 days. |
| Payment success | At least 95% of initiated payment attempts succeed, excluding user cancellations. |
| Experience | At least 90% of tested critical journeys pass on supported mobile and desktop devices. |

These are planning targets and should be revisited after baseline data is available. Track catalog views, checkout starts, confirmed payments, lesson completion and certificate events while avoiding unnecessary personal data.





