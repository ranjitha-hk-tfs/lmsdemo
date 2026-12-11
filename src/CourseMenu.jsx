import React, { useState } from 'react';
import { tracks } from './trackData';

export default function CourseMenu({ onNavigate }) {
  const [openTrack, setOpenTrack] = useState(null);
  return <div className="nav-track-list">{tracks.map(track => <div className="nav-track" key={track.id}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setOpenTrack(track.id); }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setOpenTrack(null); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenTrack(null); }}
    onKeyDown={event => { if (event.key === 'Escape' && openTrack === track.id) { event.stopPropagation(); setOpenTrack(null); event.currentTarget.querySelector('button')?.focus(); } }}>
    <div className="nav-track-heading"><a href={`#courses/track/${track.id}`} onClick={onNavigate}>{track.name}</a><button className="nav-track-toggle" type="button" aria-label={`Toggle ${track.name} technologies`} aria-expanded={openTrack === track.id} aria-controls={`track-menu-${track.id}`} onClick={() => setOpenTrack(current => current === track.id ? null : track.id)}>›</button></div>
    <div className="nav-track-submenu" id={`track-menu-${track.id}`} hidden={openTrack !== track.id}>
      {track.technologies.length ? track.technologies.map(technology => <a key={technology.name} href={`#courses/track/${track.id}`} onClick={onNavigate}>{technology.name}</a>) : <span>Curriculum coming soon</span>}
    </div>
  </div>)}</div>;
}
