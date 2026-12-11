import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { isDashboardData, leaders } from './dashboardData';

function BarChart({ id, title, groups }) {
  const max = Math.max(...groups.map(group => group.count));
  return <section className="dashboard-chart" aria-labelledby={id}><div className="dashboard-chart-heading"><h2 id={id}>{title}</h2><span>REGISTRATIONS</span></div><ul className="dashboard-bars">{groups.map((group, index) => <li key={group.name}><div className="dashboard-bar-label"><span>{group.name}</span><strong>{group.count}</strong></div><div className="dashboard-bar-track" aria-hidden="true"><div className={`dashboard-bar dashboard-color-${index % 6}`} style={{ width: `${group.count / max * 100}%` }}/></div></li>)}</ul></section>;
}

export default function Dashboard({ initialData = null }) {
  const [state, setState] = useState(initialData ? { status: 'ready', data: initialData } : { status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (initialData) return;
    const controller = new AbortController();
    setState({ status: 'loading', data: null });
    axios.get('/api/dashboard', { signal: controller.signal }).then(({ data }) => {
      if (!isDashboardData(data)) throw new Error('Invalid dashboard data');
      setState({ status: 'ready', data });
    }).catch(error => { if (!axios.isCancel(error)) setState({ status: 'error', data: null }); });
    return () => controller.abort();
  }, [attempt, initialData]);
  const data = state.data;
  return <section className="page dashboard-page"><div className="page-heading"><span className="section-label">REGISTRATION INSIGHTS</span><h1>Learning, in numbers.</h1><p>A clear view of course interest and where registrations are coming from.</p></div>
    {state.status === 'loading' && <div className="state dashboard-state" role="status"><span className="spinner"/><h2>Loading dashboard</h2><p>Gathering registration data…</p></div>}
    {state.status === 'error' && <div className="state dashboard-state" role="alert"><h2>Couldn’t load the dashboard</h2><p>Check that the registration API and database are running, then try again.</p><button className="outline-button" onClick={() => setAttempt(value => value + 1)}>Try again ↻</button></div>}
    {state.status === 'ready' && (data.total === 0 ? <div className="state dashboard-state"><h2>No registrations yet</h2><p>Course and location insights will appear once someone registers.</p><a className="outline-button" href="#registration">Go to registration →</a></div> : <>
      <div className="dashboard-summary"><article><span className="section-label">TOTAL REGISTRATIONS</span><strong>{data.total}</strong><p>All recorded registrations</p></article><article><span className="section-label">TOP COURSE{leaders(data.courses).length > 1 ? 'S' : ''}</span><strong>{leaders(data.courses).join(', ')}</strong><p>{Math.max(...data.courses.map(group => group.count))} registration(s) each</p></article><article><span className="section-label">TOP LOCATION{leaders(data.locations).length > 1 ? 'S' : ''}</span><strong>{leaders(data.locations).join(', ')}</strong><p>{Math.max(...data.locations.map(group => group.count))} registration(s) each</p></article></div>
      <div className="dashboard-charts"><BarChart id="courses-chart-title" title="Registrations by course" groups={data.courses}/><BarChart id="locations-chart-title" title="Registrations by location" groups={data.locations}/></div>
    </>)}
  </section>;
}
