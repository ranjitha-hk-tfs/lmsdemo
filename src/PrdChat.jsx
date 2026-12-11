import React, { useState } from 'react';
import { translations } from './translations';

export default function PrdChat({ compact = false, language = 'en' }) {
  const t = translations[language] || translations.en;
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text || pending) { if (!text) setError(t.empty); return; }
    setPending(true); setError('');
    try {
      const response = await fetch('/api/prd-chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: text }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not get an answer. Please try again.');
      setMessages(previous => [...previous, { question: text, ...data }]);
      setQuestion('');
    } catch (failure) { setError(failure.message || t.error); }
    finally { setPending(false); }
  }
  return <section className={compact ? "prd-compact container-fluid p-0" : "page container py-4 py-md-5"}><div className="row justify-content-center"><div className={compact ? "col-12" : "col-12 col-lg-9 col-xl-8"}>
    {!compact && <div className="page-heading"><span className="section-label">PROJECT KNOWLEDGE</span><h1>PRD Assistant</h1><p>Ask about the LMS requirements, scope and open decisions. Answers are based on the draft project document.</p></div>}
    <div className="prd-chat p-3 p-md-4"><div className="prd-history" aria-live="polite" aria-relevant="additions text" aria-busy={pending}>
      {messages.length === 0 && <p>{t.prompt}</p>}
      {messages.map((message, index) => <div className="mb-4" key={index}><p className="prd-question"><strong>{t.you}:</strong> {message.question}</p><p className="prd-answer"><strong>{t.response}:</strong> {message.answer}</p>{message.extracts?.map((extract, extractIndex) => <blockquote className="border-start border-3 ps-3 my-3" key={extractIndex}><p>{extract.text}</p><footer className="prd-sources">{extract.document}, page {extract.page}</footer></blockquote>)}{message.sources?.length > 0 && <p className="prd-sources">{t.sources}: {message.sources.map(source => `${source.document}, page ${source.page}`).join('; ')}</p>}</div>)}
      {pending && <p role="status">Searching the PRD and preparing an answer…</p>}
    </div><form onSubmit={submit}><label className="form-label" htmlFor="prd-question">{t.question}</label><textarea id="prd-question" className="form-control" rows="3" maxLength="1000" value={question} onChange={event => setQuestion(event.target.value)} placeholder={t.placeholder} />
      {error && <p className="prd-error mt-2" role="alert">{error}</p>}<button className="btn btn-light mt-3" type="submit" disabled={pending}>{pending ? 'Sending…' : error ? 'Retry' : 'Send'}</button></form></div>
  </div></div></section>;
}
