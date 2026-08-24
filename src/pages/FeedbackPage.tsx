import { Logo } from '../components/Logo';
import { FeedbackForm } from '../components/FeedbackForm';
import { LanguageToggle } from '../components/LanguageToggle';
import { useI18n } from '../i18n';

interface FeedbackPageProps {
  rating: number;
  onSubmit: (text: string) => void;
  onBack: () => void;
}

export function FeedbackPage({ rating, onSubmit, onBack }: FeedbackPageProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col min-h-dvh">
      {/* Header */}
      <div className="w-full max-w-lg mx-auto px-5 sm:px-6 pt-4 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="back-btn text-sm font-medium"
          style={{ color: 'var(--color-text-muted)' }}
          aria-label={t.feedbackBack}
        >
          ← {t.feedbackBack}
        </button>
        <LanguageToggle />
      </div>

      {/* Logo */}
      <div className="mt-2 mb-4 flex justify-center">
        <Logo />
      </div>

      {/* Form */}
      <div className="flex-1 flex flex-col justify-center">
        <FeedbackForm rating={rating} onSubmit={onSubmit} onBack={onBack} />
      </div>

      {/* Footer */}
      <div className="pb-6 flex flex-col items-center gap-2">
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {t.poweredBy} <span className="text-electric font-bold">{t.brand}</span>
        </p>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {t.website}
        </p>
      </div>
    </div>
  );
}
