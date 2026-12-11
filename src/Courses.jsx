import React, { useEffect, useRef, useState } from 'react';
import CourseTracks from './CourseTracks';
import CourseDetail from './CourseDetail';
import { courses } from './courseData';
import { tracks } from './trackData';

export default function Courses({ courseId = null, trackId = null }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const selectedTrack = tracks.find(track => track.id === trackId)?.name || null;
  const selectedCourse = courses.find(course => course.id === courseId);
  const catalogHeading = useRef(null);
  const returnFocus = useRef(false);
  useEffect(() => {
    if (!selectedCourse && returnFocus.current) {
      catalogHeading.current?.focus();
      returnFocus.current = false;
    }
  }, [selectedCourse]);
  const filtered = courses.filter(course => course.title.toLowerCase().includes(search.trim().toLowerCase()) && (category === 'All' || course.category === category));
  return <section className="page">
    {selectedCourse ? <CourseDetail course={selectedCourse} onBack={() => { returnFocus.current = true; location.hash = '#courses'; }} /> : <>
      <CourseTracks selected={selectedTrack} onSelect={name => { const track = tracks.find(item => item.name === name); location.hash = track ? `#courses/track/${track.id}` : '#courses'; }} />
      {!selectedTrack && <>
        <div className="catalog-heading"><span className="section-label">MORE TO EXPLORE</span><h2 ref={catalogHeading} tabIndex={-1}>Browse the sample catalog.</h2><p>Explore ideas and build skills at your own pace.</p></div>
        <div className="catalog-toolbar"><label><span className="sr-only">Search courses</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search courses..." /></label><label><span className="sr-only">Filter by category</span><select value={category} onChange={event => setCategory(event.target.value)}><option>All</option><option>Development</option><option>Design</option></select></label></div>
        <p className="catalog-note">Illustrative course listings and prices, pending approval.</p>
        {filtered.length ? <div className="course-grid">{filtered.map((course, index) => <article className="course-card" key={course.id}><div className="course-art"><span>0{index + 1} / {course.category.toUpperCase()}</span><b aria-hidden="true">✳</b></div><div className="course-body"><div className="course-meta">{course.level} <span>•</span> {course.duration}</div><h3>{course.title}</h3><p>{course.description}</p><div className="course-bottom"><strong>{course.price}</strong><a className="course-details-link" href={'#courses/' + course.id}>View details <span aria-hidden="true">↗</span></a></div></div></article>)}</div> : <div className="state" role="status"><h3>No courses found</h3><p>Try another search or clear your filters.</p><button className="outline-button" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button></div>}
      </>}
    </>}
  </section>;
}
