import { useEffect, useState } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { useCheckin } from './useCheckin';
import { QUESTIONS, UI, formatDate, pickTip } from './checkinData';
import './checkin.css';

// A yes/no or number question, the way the other pages build their cards.
function QuestionCard({ question, value, onPick }) {
  const { localize } = useLanguage();

  return (
    <section className="ci-card" aria-labelledby={`ci-q-${question.id}`}>
      <div className="ci-card__head">
        <span className="ci-card__number" aria-hidden="true">{question.number}</span>
        <div className="ci-card__titles">
          <h2 className="ci-card__title" id={`ci-q-${question.id}`}>
            {localize(question.title)}
          </h2>
          <p className="ci-card__hint">{localize(question.hint)}</p>
        </div>
        <span className="ci-card__check" aria-hidden="true">
          {value ? '✓' : ''}
        </span>
      </div>

      <div
        className={question.options.length === 2 ? 'ci-options ci-options--two' : 'ci-options'}
        role="group"
        aria-labelledby={`ci-q-${question.id}`}
      >
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={option.id === value ? 'ci-option is-active' : 'ci-option'}
            aria-pressed={option.id === value}
            onClick={() => onPick(option.id)}
          >
            {localize(option.label)}
          </button>
        ))}
      </div>
    </section>
  );
}

export default function CheckinPage() {
  const { t, lang, language, localize } = useLanguage();
  const currentLang = language ?? lang;
  const { today, todayEntry, save, clear, history } = useCheckin();

  // Start from today's saved answers so a reload keeps the choices.
  const [answers, setAnswers] = useState({
    sleep: todayEntry?.sleep ?? '',
    talk: todayEntry?.talk ?? '',
    read: todayEntry?.read ?? '',
  });
  const [justSaved, setJustSaved] = useState(false);

  const complete = QUESTIONS.every((question) => answers[question.id]);

  // "Saved ✓" is a moment, not a permanent state.
  useEffect(() => {
    if (!justSaved) return undefined;
    const timer = setTimeout(() => setJustSaved(false), 2500);
    return () => clearTimeout(timer);
  }, [justSaved]);

  function handlePick(id, value) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setJustSaved(false);
  }

  function handleSave() {
    if (!complete) return;
    save(answers);
    setJustSaved(true);
  }

  const recent = history.filter((entry) => entry.day !== today).slice(0, 5);

  return (
    <>
      <header className="ci-hero">
        <h1 className="page-title">{t('sections.checkin.title')}</h1>
        <p className="page-description">{t('sections.checkin.description')}</p>
      </header>

      <div className="ci-layout">
        <div className="ci-main">
          {QUESTIONS.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
              value={answers[question.id]}
              onPick={(value) => handlePick(question.id, value)}
            />
          ))}

          <p className="ci-tip">
            <strong>{localize(UI.tipTitle)}</strong>
            <span>{localize(pickTip(answers))}</span>
          </p>

          <button
            type="button"
            className="ci-save"
            onClick={handleSave}
            disabled={!complete}
            aria-describedby="ci-footnote"
          >
            {justSaved ? localize(UI.saved) : todayEntry ? localize(UI.update) : localize(UI.save)}
          </button>

          {justSaved ? (
            <p className="ci-hint-line" role="status">{localize(UI.savedNote)}</p>
          ) : (
            !complete && <p className="ci-hint-line">{localize(UI.incomplete)}</p>
          )}

          <p className="ci-footnote" id="ci-footnote">
            {localize(UI.footer1)}
            <br />
            {localize(UI.footer2)}
          </p>
        </div>

        <aside className="ci-side">
          <section className="ci-card ci-history">
            <h2 className="ci-card__title">{localize(UI.historyTitle)}</h2>
            <p className="ci-history__note">{localize(UI.historyNote)}</p>

            {recent.length === 0 ? (
              <p className="ci-history__empty">{localize(UI.historyEmpty)}</p>
            ) : (
              <ul className="ci-history__list">
                {recent.map((entry) => (
                  <li key={entry.day} className="ci-history__row">
                    <span className="ci-history__date">{formatDate(entry.day, currentLang)}</span>
                    <span className="ci-history__marks">
                      <span className={entry.sleep === '8' || entry.sleep === '9' ? 'ci-mark is-met' : 'ci-mark'}>
                        8
                      </span>
                      <span className={entry.talk === 'yes' ? 'ci-mark is-met' : 'ci-mark'}>9</span>
                      <span className={entry.read === 'yes' ? 'ci-mark is-met' : 'ci-mark'}>10</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {history.length > 0 && (
              <button
                type="button"
                className="ci-history__clear"
                onClick={() => {
                  if (window.confirm(localize(UI.clearConfirm))) clear();
                }}
              >
                {localize(UI.clear)}
              </button>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}

