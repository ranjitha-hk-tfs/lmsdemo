import React from 'react';

const tips = [
  { number: '01', title: 'Choose a clear goal', description: 'Pick one skill you want to develop and find a course that supports it.' },
  { number: '02', title: 'Make time to practice', description: 'Set aside regular time to work through lessons and apply what you learn.' },
  { number: '03', title: 'Build on your progress', description: 'Revisit useful ideas and keep a note of what you want to explore next.' },
];

export default function Resources() {
  return (
    <section className="page resources-page" aria-labelledby="resources-title">
      <div className="page-heading">
        <span className="section-label">LEARNING RESOURCES</span>
        <h1 id="resources-title">Make room to grow.</h1>
        <p>Simple ideas to help you get started, stay curious, and make the most of your learning time.</p>
      </div>
      <div className="resource-grid">
        {tips.map(tip => (
          <article className="resource-card" key={tip.number}>
            <span className="resource-number">{tip.number} / LEARNING GUIDE</span>
            <h2>{tip.title}</h2>
            <p>{tip.description}</p>
          </article>
        ))}
      </div>
      <div className="resource-next"><div><span className="section-label">READY WHEN YOU ARE</span><h2>Find something that inspires you.</h2><p>Explore our illustrative course catalog and discover your next step.</p></div><a className="keycap" href="#courses">Explore courses <span aria-hidden="true">↗</span></a></div>
    </section>
  );
}
