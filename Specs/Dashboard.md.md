Create a responsive dashboard for the LMS application using data from the PostgreSQL `registration` table.

### Dashboard data

Use the existing Node.js and Express backend to retrieve registration data from the `LMS` database. Add an API endpoint that returns:

- The number of registrations grouped by course.
- The number of registrations grouped by location.
- The total number of registrations.

Use parameterized queries where applicable and keep database credentials in environment variables.

### Dashboard display

Build a React dashboard with:

- A colorful bar chart comparing registrations across courses.
- A colorful bar chart comparing registrations across locations.
- A summary showing the total registrations, the course with the most registrations, and the location with the most registrations.

Use clear chart titles, labels, and counts. Handle ties by showing all courses or locations with the highest count. Include loading, error, and empty states. Make the dashboard accessible and responsive on mobile, tablet, and desktop.

### Navigation

Add a **Dashboard** link to the footer. When a user clicks it, display the dashboard within the existing single-page application. Preserve the existing application functionality and styling.

### Verification

Test the API and dashboard against registration records. Confirm that both charts and the summary match the database counts, including ties and an empty table. Report the changes, setup steps, and test results.