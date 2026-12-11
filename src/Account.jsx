import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Account() {
  const [state, setState] = useState({ status: 'loading' });
  useEffect(() => {
    const controller = new AbortController();
    axios.get('/api/auth/session', { signal: controller.signal }).then(({ data }) => setState({ status: 'ready', userType: data.userType })).catch(error => {
      if (axios.isCancel(error)) return;
      if (error.response?.status === 401) { window.location.hash = '#signin'; return; }
      setState({ status: 'error' });
    });
    return () => controller.abort();
  }, []);
  const signOut = async () => {
    try { await axios.post('/api/auth/logout'); window.location.hash = '#signin'; }
    catch { setState(current => ({ ...current, signOutError: true })); }
  };
  if (state.status === 'loading') return <section className="page narrow"><p role="status">Checking your session…</p></section>;
  if (state.status === 'error') return <section className="page narrow"><p role="alert">Unable to check your session. Please try again later.</p></section>;
  return <section className="page narrow"><div className="page-heading"><span className="section-label">YOUR ACCOUNT</span><h1>{state.userType} dashboard</h1><p>Signed in as {state.userType}.</p></div><div className="form-card"><p className="registration-intro">Dashboard features will appear here when available.</p>{state.signOutError && <p role="alert">Unable to sign out. Please try again.</p>}<button className="keycap" onClick={signOut}>Sign out</button></div></section>;
}
