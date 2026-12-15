import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import './buddy.css';
import { useLanguage } from '../../i18n/useLanguage';
import { isSupabaseConfigured } from '../../lib/supabaseClient';
import AuthForm from '../community/AuthForm';
import { MAX_MESSAGE_LENGTH, UI } from './buddyData';
import { useBuddyChat } from './useBuddyChat';

const LOCALES = {
  en: 'en-GB',
  'zh-TW': 'zh-TW',
  vi: 'vi-VN',
  ko: 'ko-KR',
  id: 'id-ID',
  th: 'th-TH',
};


function formatTime(iso, lang) {
  try {
    return new Intl.DateTimeFormat(LOCALES[lang] || 'en-GB', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function BuddyChatPage() {
  const { t, localize, lang } = useLanguage();
  const { buddyId } = useParams();
  const location = useLocation();
  const initialName = location.state?.nickname || '';

  const {
    userId,
    profile,
    authLoading,
    buddyName,
    messages,
    status,
    sending,
    sendError,
    send,
    retry,
  } = useBuddyChat(buddyId, initialName);

  const [draft, setDraft] = useState('');
  const listRef = useRef(null);
  const bottomRef = useRef(null);
  const wasAtBottomRef = useRef(true);

  const name = buddyName || localize(UI.message);

  // Track whether the user is near the bottom so we only auto-scroll when appropriate.
  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    wasAtBottomRef.current = distance < 60;
  };

  useEffect(() => {
    if (status !== 'ready') return;
    if (wasAtBottomRef.current) {
      bottomRef.current?.scrollIntoView({ block: 'end' });
    }
  }, [messages, status]);

  const header = (
    <>
      <p>
        <Link to="/buddy" className="back-link">
          {localize(UI.backToMatches)}
        </Link>
      </p>
      <h1 className="page-title">{localize(UI.chatWith).replace('{name}', name)}</h1>
      <p className="bd-note">{localize(UI.chatSafety)}</p>
    </>
  );

  if (!isSupabaseConfigured) {
    return (
      <>
        {header}
        <p className="notice">{t('community.notConfigured')}</p>
      </>
    );
  }

  if (authLoading) {
    return (
      <>
        {header}
        <p className="cm-muted">{t('community.loading')}</p>
      </>
    );
  }

  if (!userId || !profile) {
    return (
      <>
        <p>
          <Link to="/buddy" className="back-link">
            {localize(UI.backToMatches)}
          </Link>
        </p>
        <h1 className="page-title">{localize(UI.message)}</h1>
        <AuthForm />
      </>
    );
  }

  if (status === 'loading') {
    return (
      <>
        {header}
        <p className="cm-muted">{t('community.loading')}</p>
      </>
    );
  }

  if (status === 'not-ready') {
    return (
      <>
        {header}
        <p className="notice">{localize(UI.chatNotReady)}</p>
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        {header}
        <p className="bd-error">{localize(UI.chatError)}</p>
        <button type="button" className="bd-btn" onClick={retry}>
          {t('community.retry')}
        </button>
      </>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const text = draft;
    if (!text.trim() || sending) return;
    const ok = await send(text);
    if (ok) {
      setDraft('');
      // Jump to the latest message after sending.
      requestAnimationFrame(() => {
        bottomRef.current?.scrollIntoView({ block: 'end' });
      });
    }
  }

  function handleKeyDown(e) {
    // Enter sends; Shift+Enter makes a new line.
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <>
      {header}

      <section className="bd-chat" aria-label={localize(UI.chatWith).replace('{name}', name)}>
        <div className="bd-chat-log" ref={listRef} onScroll={handleScroll}>
          {messages.length === 0 ? (
            <p className="cm-muted bd-chat-empty">{localize(UI.chatEmpty)}</p>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={m.isMine ? 'bd-msg bd-msg--mine' : 'bd-msg bd-msg--theirs'}
              >
                <p className="bd-msg-author">{m.isMine ? localize(UI.you) : name}</p>
                <p className="bd-msg-body">{m.body}</p>
                <p className="bd-msg-time">{formatTime(m.createdAt, lang)}</p>
              </div>
            ))
          )}
          <div ref={bottomRef} />
        </div>

        {sendError && <p className="bd-error bd-chat-status">{localize(UI.chatSendError)}</p>}

        <form className="bd-chat-compose" onSubmit={handleSubmit}>
          <label className="bd-sr-only" htmlFor="bd-chat-input">
            {localize(UI.message)}
          </label>
          <textarea
            id="bd-chat-input"
            className="bd-chat-input"
            rows={2}
            maxLength={MAX_MESSAGE_LENGTH}
            value={draft}
            placeholder={localize(UI.messagePlaceholder)}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="bd-chat-compose-bar">
            <span className="cm-muted bd-chat-count">
              {draft.length}/{MAX_MESSAGE_LENGTH}
            </span>
            <button type="submit" className="bd-btn" disabled={sending || !draft.trim()}>
              {sending ? localize(UI.sending) : localize(UI.send)}
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
