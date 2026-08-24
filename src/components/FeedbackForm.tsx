import { useState } from 'react';
import { useI18n } from '../i18n';

interface FeedbackFormProps {
  rating: number;
  onSubmit: (text: string) => void;
  onBack: () => void;
}

export function FeedbackForm({ rating, onSubmit, onBack }: FeedbackFormProps) {
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim()) {
      setError(t.feedbackValidation);
      return;
    }
    setError('');
    setSending(true);

    // Simulate submission — architecture allows easy backend swap later
    await new Promise((resolve) => setTimeout(resolve, 800));

    onSubmit(text.trim());
  };

  return (
    <div className="page-enter flex flex-col items-center w-full max-w-lg mx-auto px-5 sm:px-6">
      {/* Title */}
      <h1
        className="text-center font-extrabold leading-tight text-white whitespace-pre-line"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
        }}
      >
        {t.feedbackTitle}
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-center text-text-muted text-sm sm:text-base">
        {t.feedbackSubtitle}
      </p>

      {/* Rating hint */}
      <p className="mt-3 text-center text-xs text-text-muted">
        {t.feedbackHint
          .replace('{count}', String(rating))
          .replace('{label}', rating === 1 ? t.starLabel : t.starsLabel)}
      </p>

      {/* Gold divider */}
      <div
        className="mt-6 h-px w-24"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)' }}
      />

      {/* Textarea */}
      <div className="mt-6 w-full">
        <label htmlFor="feedback-text" className="sr-only">
          {t.feedbackPlaceholder}
        </label>
        <textarea
          id="feedback-text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder={t.feedbackPlaceholder}
          rows={5}
          className="w-full rounded-xl px-5 py-4 text-white text-base resize-none focus:outline-none focus:ring-2 focus:ring-gold"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            fontFamily: 'var(--font-body)',
          }}
          aria-describedby={error ? 'feedback-error' : undefined}
          aria-invalid={!!error}
          disabled={sending}
        />

        {/* Validation error */}
        {error && (
          <p
            id="feedback-error"
            role="alert"
            aria-live="polite"
            className="mt-2 text-sm text-center"
            style={{ color: '#EF4444' }}
          >
            {error}
          </p>
        )}
      </div>

      {/* Send button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={sending}
        className="send-btn mt-5 w-full rounded-xl py-4 text-white font-bold text-base sm:text-lg tracking-wide uppercase"
        style={{
          backgroundColor: 'var(--color-electric)',
          border: 'none',
          cursor: sending ? 'not-allowed' : 'pointer',
          opacity: sending ? 0.7 : 1,
        }}
      >
        {sending ? t.feedbackSending : t.feedbackSend}
      </button>

      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        disabled={sending}
        className="back-btn mt-4 text-sm font-medium"
        style={{ color: 'var(--color-text-muted)' }}
      >
        ← {t.feedbackBack}
      </button>
    </div>
  );
}
