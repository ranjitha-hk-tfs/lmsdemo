import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } });
try {
  const { default: Home } = await server.ssrLoadModule('/src/Home.jsx');
  const { default: Courses } = await server.ssrLoadModule('/src/Courses.jsx');
  const { default: CourseDetail } = await server.ssrLoadModule('/src/CourseDetail.jsx');
  const { default: CourseTracks } = await server.ssrLoadModule('/src/CourseTracks.jsx');
  const { default: Registration } = await server.ssrLoadModule('/src/Registration.jsx');
  const { default: SignIn } = await server.ssrLoadModule('/src/SignIn.jsx');
  const { validateSignIn } = await server.ssrLoadModule('/src/signInValidation.js');
  const signInMarkup = renderToString(React.createElement(SignIn));
  for (const expected of ['Login screen', 'Email', 'Password', 'User type', 'Student', 'Faculty', 'Admin', 'Sign In']) if (!signInMarkup.includes(expected)) throw new Error(`Sign-in page missing ${expected}`);
  if (Object.keys(validateSignIn({ email: 'bad', password: '', userType: '' })).length !== 3) throw new Error('Sign-in validation must reject invalid fields');
  if (Object.keys(validateSignIn({ email: 'learner@example.com', password: 'example', userType: 'Student' })).length) throw new Error('Sign-in validation rejected valid fields');
  const { default: CourseMenu } = await server.ssrLoadModule('/src/CourseMenu.jsx');
  const { default: Dashboard } = await server.ssrLoadModule('/src/Dashboard.jsx');
  const { courses } = await server.ssrLoadModule('/src/courseData.js');
  const homeMarkup = renderToString(React.createElement(Home));
  for (const language of ['hi', 'fr', 'kn', 'zh-Hans']) {
    const translated = renderToString(React.createElement(Home, { language }));
    const { translations } = await server.ssrLoadModule('/src/translations.js');
    if (!translated.includes(translations[language].welcomeTitle) || !translated.includes(translations[language].titles[0])) throw new Error(`Home missing ${language} translations`);
    if (!translated.includes('#courses/react-fundamentals')) throw new Error('Translated carousel lost its course link');
  }
  for (const course of courses.slice(0, 4)) {
    if (!homeMarkup.includes(course.title) || !homeMarkup.includes(course.price) || !homeMarkup.includes(`#courses/${course.id}`)) throw new Error(`Carousel is missing details for ${course.title}`);
  }
  if ((homeMarkup.match(/aria-roledescription="slide"/g) || []).length !== 4) throw new Error('Carousel must have four slides');
  console.log('Carousel: four course slides render with prices and links');
  const menuMarkup = renderToString(React.createElement(CourseMenu, { onNavigate() {} }));
  for (const name of ['MEAN Stack', 'MERN Stack', 'Full Stack', 'MongoDB', 'Express.js', 'Angular', 'React', 'Node.js']) {
    if (!menuMarkup.includes(name)) throw new Error(`Course menu missing ${name}`);
  }
  console.log('Course menu: tracks and technology options render');
  const tiedData = { total: 4, courses: [{ name: 'Course A', count: 2 }, { name: 'Course B', count: 2 }], locations: [{ name: 'City X', count: 2 }, { name: 'City Y', count: 2 }] };
  const dashboardMarkup = renderToString(React.createElement(Dashboard, { initialData: tiedData }));
  for (const expected of ['Course A, Course B', 'City X, City Y', 'Registrations by course', 'Registrations by location']) if (!dashboardMarkup.includes(expected)) throw new Error(`Dashboard missing ${expected}`);
  const emptyMarkup = renderToString(React.createElement(Dashboard, { initialData: { total: 0, courses: [], locations: [] } }));
  if (!emptyMarkup.includes('No registrations yet')) throw new Error('Dashboard empty state missing');
  if (!renderToString(React.createElement(Dashboard)).includes('Loading dashboard')) throw new Error('Dashboard loading state missing');
  console.log('Dashboard: tied leaders, charts, empty and loading states render');
  const checks = [
    ['Home', React.createElement(Home), 'React Fundamentals'],
    ['Registration', React.createElement(Registration), 'Submit registration'],
    ['Courses', React.createElement(Courses), 'MEAN Stack'],
    ['Course link destination', React.createElement(Courses, { courseId: 'react-fundamentals' }), 'React Fundamentals'],
    ['Course details', React.createElement(CourseDetail, { course: courses[0], onBack() {} }), 'What you'],
    ['MEAN track', React.createElement(CourseTracks, { selected: 'MEAN Stack', onSelect() {} }), 'MongoDB'],
    ['MEAN navigation destination', React.createElement(Courses, { trackId: 'mean' }), 'Angular'],
    ['MERN navigation destination', React.createElement(Courses, { trackId: 'mern' }), 'React'],
    ['Full Stack navigation destination', React.createElement(Courses, { trackId: 'full-stack' }), 'curriculum is being finalized'],
  ];
  for (const [name, component, expected] of checks) {
    if (!renderToString(component).includes(expected)) throw new Error(`${name} missing expected content`);
    console.log(`${name}: rendered successfully`);
  }
} finally { await server.close(); }
