import React, { useState } from 'react';
import { courses } from './courseData';
import { translations } from './translations';

const highlights = courses.slice(0, 4);

const topics = [
  { number: '01', title: 'MEAN Stack', description: 'Explore MongoDB, Express.js, Angular, and Node.js.' },
  { number: '02', title: 'MERN Stack', description: 'Discover a modern path into full-stack web development.' },
  { number: '03', title: 'Full Stack', description: 'Build an understanding of complete web applications.' },
];

export default function Home({ language = 'en' }) {
  const t = translations[language] || translations.en;
  const [slide, setSlide] = useState(0);
  const moveSlide = offset => setSlide(current => (current + offset + highlights.length) % highlights.length);
  return <>
    <section className="training-hero carousel" aria-label={t.featuredCourses} aria-roledescription="carousel" tabIndex={0} onKeyDown={event => { if (event.target !== event.currentTarget) return; if (event.key === 'ArrowLeft') { event.preventDefault(); moveSlide(-1); } if (event.key === 'ArrowRight') { event.preventDefault(); moveSlide(1); } }}>
      <div className="carousel-inner">
        {highlights.map((course, index) => <div key={course.id} className={'carousel-item' + (slide === index ? ' active' : '')} role="group" aria-roledescription="slide" aria-label={`${index + 1} ${t.of} ${highlights.length}`} aria-hidden={slide !== index}>
          <div className="training-hero-inner">
            <div className="training-copy">
              <span className="training-kicker"><span/> {t.featured} / {t.category}</span>
              <h1>{t.titles[index]}</h1><p>{t.descriptions[index]}</p>
              <p className="slider-course-meta">{course.level === 'Beginner' ? t.beginner : t.intermediate} {'\u00b7'} {parseInt(course.duration, 10)} {t.hours} · <strong>{course.price}</strong></p>
              <p className="slider-course-note">{t.illustration}</p>
              <div className="training-actions"><a className="training-primary" href={'#courses/' + course.id} tabIndex={slide === index ? undefined : -1}>{t.details} <span aria-hidden="true">↗</span></a><a className="training-secondary" href="#courses" tabIndex={slide === index ? undefined : -1}>{t.allCourses} <span aria-hidden="true">→</span></a></div>
            </div>
            <div className="training-visual" aria-hidden="true"><div className="visual-ring ring-one"/><div className="visual-ring ring-two"/><div className="visual-panel"><span className="visual-label">{t.practical}</span><span className="visual-icon">✳</span><strong>{t.learnToday}<br/>{t.createTomorrow}</strong><span className="visual-line"/><span className="visual-caption">{t.nextChapter} ↗</span></div><div className="visual-tag">{t.skills} <span>✦</span></div></div>
          </div>
        </div>)}
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{t.titles[slide]}, {t.slide} {slide + 1} {t.of} {highlights.length}</p>
      <div className="training-slide-controls"><div className="slide-indicators" role="group" aria-label={t.chooseCourse}>{highlights.map((item, index) => <button type="button" key={item.id} aria-label={`${t.show} ${t.titles[index]}, ${t.slide} ${index + 1} ${t.of} ${highlights.length}`} aria-pressed={slide === index} onClick={() => setSlide(index)} />)}</div><div className="slide-arrows"><button type="button" aria-label={t.previous} onClick={() => moveSlide(-1)}>←</button><button type="button" aria-label={t.next} onClick={() => moveSlide(1)}>→</button></div></div>
    </section>
    <section className="training-intro"><div><span className="training-section-label">{t.welcome}</span><h2>{t.welcomeTitle}</h2></div><p>{t.welcomeDesc}</p><a href="#resources">{t.more} <span aria-hidden="true">↗</span></a></section>
    <section className="training-programs"><div className="training-section-heading"><div><span className="training-section-label">{t.explore}</span><h2>{t.pathTitle}</h2><p>{t.pathDesc}</p></div><a href="#courses">{t.viewAll} <span aria-hidden="true">→</span></a></div><div className="training-program-grid">{topics.map((topic, index) => <article className="training-program-card" key={topic.number}><div className="program-card-art"><span>{topic.number} / {t.learningPath}</span><b aria-hidden="true">✳</b></div><div className="program-card-copy"><span>{t.category}</span><h3>{topic.title}</h3><p>{t.topics[index]}</p><a href="#courses">{t.pathLink} <span aria-hidden="true">↗</span></a></div></article>)}</div><p className="training-disclaimer">{t.disclaimer}</p></section>
    <section className="training-about"><div className="about-emblem" aria-hidden="true"><span>✦</span><small>{t.keep}</small></div><div><span className="training-section-label">{t.about}</span><h2>{t.aboutTitle}</h2><p>{t.aboutDesc}</p><a href="#resources">{t.resources} <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
