import React, { useEffect, useRef } from 'react';

export default function CourseDetail({ course, onBack }) {
  const titleRef = useRef(null);
  useEffect(() => { titleRef.current?.focus(); }, [course.id]);
  return <div className="course-detail">
    <button className="track-back" onClick={onBack}>← Back to courses</button>
    <div className="course-detail-layout">
      <div>
        <div className="page-heading"><span className="section-label">{course.category} / {course.level}</span><h1 ref={titleRef} tabIndex={-1}>{course.title}</h1><p>{course.description}</p></div>
        <p className="catalog-note">This sample course content and price are illustrative and pending approval.</p>
        <section className="detail-section" aria-labelledby="outcomes-heading"><h2 id="outcomes-heading">What you’ll learn</h2><ul>{course.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul></section>
        <section className="detail-section" aria-labelledby="syllabus-heading"><h2 id="syllabus-heading">Course syllabus</h2><ol className="syllabus-list">{course.syllabus.map((section, index) => <li key={section}><span>{String(index + 1).padStart(2, '0')}</span>{section}</li>)}</ol></section>
      </div>
      <aside className="course-summary" aria-label="Course information"><span className="section-label">COURSE OVERVIEW</span><p className="detail-price">{course.price}</p><p className="detail-price-note">Illustrative one-time price; applicable charges not yet confirmed.</p><dl><div><dt>Level</dt><dd>{course.level}</dd></div><div><dt>Duration</dt><dd>{course.duration}</dd></div><div><dt>Instructor</dt><dd>To be announced</dd></div><div><dt>Format</dt><dd>On demand (planned)</dd></div></dl><button className="keycap" disabled>Enrollment coming soon</button><p className="detail-price-note">Checkout is not yet available. You can register your interest using the Registration page.</p></aside>
    </div>
  </div>;
}
