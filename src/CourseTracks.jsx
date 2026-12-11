import React, { useEffect, useRef } from 'react';
import { tracks } from './trackData';

export default function CourseTracks({ selected, onSelect }) {
  const headingRef = useRef(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) headingRef.current?.focus();
    else mounted.current = true;
  }, [selected]);
  if (selected) {
    const track = tracks.find(item => item.name === selected);
    return <div className="track-detail">
      <button className="track-back" onClick={() => onSelect(null)}>← Back to courses</button>
      <div className="page-heading"><span className="section-label">COURSE TRACK</span><h1 ref={headingRef} tabIndex={-1}>{selected}</h1><p>{track?.technologies.length ? 'Explore the technologies covered in this full-stack learning path.' : 'The Full Stack curriculum is being finalized.'}</p></div>
      {track?.technologies.length > 0 && <section aria-labelledby="technologies-title"><h2 id="technologies-title" className="technologies-title">Technologies covered</h2><div className="technology-grid">{track.technologies.map((technology, index) => <article className="technology-card" key={technology.name}><span className="technology-number">0{index + 1}</span><h3>{technology.name}</h3><p>{technology.role}</p></article>)}</div></section>}
    </div>;
  }

  return <div className="track-section"><div className="page-heading"><span className="section-label">THE COURSE CATALOG</span><h1 ref={headingRef} tabIndex={-1}>Choose your path.</h1><p>Explore a course track and discover what you can learn next.</p></div><div className="track-grid">{tracks.map((track, index) => <button className="track-card" key={track.name} onClick={() => onSelect(track.name)}><span className="track-number">0{index + 1} / COURSE TRACK</span><span className="track-symbol" aria-hidden="true">✳</span><span className="track-name">{track.name}</span><span className="track-description">{track.description}</span><span className="track-link">View track <span aria-hidden="true">↗</span></span></button>)}</div></div>;
}
