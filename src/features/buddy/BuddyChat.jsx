import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { useBuddyChat } from './useBuddyChat';

export default function BuddyChat({ userId, other, onBack }) {
  const { t } = useLanguage();
  const { messages, loading, failed, send, report } = useBuddyChat(userId, other.user_id);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [reported, setReported] = useState([]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages]);

  const submit = async (e) => {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setSending(true);
    setSendFailed(false);
    const ok = await send(body);
    setSending(false);
    if (ok) setText('');
    else setSendFailed(true);
  };

  const onReport = async (id) => {
    if (!window.confirm(t('buddy.reportConfirm'))) return;
    if (await report(id)) setReported((r) => [...r, id]);
  };

  return (
    <div className="buddy-chat">
      <div className="buddy-chat-head">
        <button type="button" onClick={onBack}>{t('buddy.backToMatches')}</button>
        <strong>{other.nickname}</strong>
      </div>

      <p className="buddy-note">{t('buddy.chatNote')}</p>

      <div className="buddy-msgs" ref={listRef}>
        {loading && <p>{t('community.loading')}</p>}
        {failed && <p className="buddy-error">{t('community.loadError')}</p>}
        {!loading && !failed && messages.length === 0 && <p>{t('buddy.chatEmpty')}</p>}

        {messages.map((m) => {
          const mine = m.sender_id === userId;
          return (
            <div key={m.id} className={`buddy-msg${mine ? ' is-mine' : ''}`}>
              <span>{m.body}</span>
              {!mine &&
                (reported.includes(m.id) ? (
                  <small>{t('buddy.reported')}</small>
                ) : (
                  <button type="button" className="buddy-report" onClick={() => onReport(m.id)}>
                    {t('buddy.report')}
                  </button>
                ))}
            </div>
          );
        })}
      </div>

      {sendFailed && <p className="buddy-error">{t('buddy.sendError')}</p>}

      <form className="buddy-chat-form" onSubmit={submit}>
        <input
          value={text}
          maxLength={500}
          placeholder={t('buddy.chatPlaceholder')}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" disabled={sending || !text.trim()}>
          {t('buddy.send')}
        </button>
      </form>
    </div>
  );
}