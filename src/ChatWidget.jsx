import React, { useEffect, useRef, useState } from 'react';
import PrdChat from './PrdChat';
import { translations } from './translations';

export default function ChatWidget({ language = 'en' }) {
  const t = translations[language] || translations.en;
  const [open, setOpen] = useState(false);
  const launcher = useRef(null);
  const closeButton = useRef(null);
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    function onKeyDown(event) {
      if (event.key === 'Escape') { setOpen(false); launcher.current?.focus(); }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);
  function close() { setOpen(false); launcher.current?.focus(); }
  return <div className="chat-widget">
    <div id="home-prd-panel" className="chat-widget-panel" role="dialog" aria-labelledby="home-prd-title" hidden={!open}>
      <div className="chat-widget-heading d-flex align-items-center justify-content-between gap-3 p-3">
        <div><h2 id="home-prd-title" className="h5 mb-1">{t.assistant}</h2><p className="mb-0">{t.assistantDescription}</p></div>
        <button ref={closeButton} type="button" className="btn btn-outline-light" aria-label={t.closeAssistant} onClick={close}>×</button>
      </div>
      <PrdChat compact language={language} />
    </div>
    <button ref={launcher} type="button" className="btn btn-light chat-widget-launcher" aria-expanded={open} aria-controls="home-prd-panel" onClick={() => setOpen(value => !value)}>{open ? t.chatClose : t.chatOpen}</button>
  </div>;
}
