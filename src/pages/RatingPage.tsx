import { Logo } from '../components/Logo';
import { RatingSelector } from '../components/RatingSelector';
import { LanguageToggle } from '../components/LanguageToggle';
import { useI18n } from '../i18n';

interface RatingPageProps {
  onSelect: (stars: number) => void;
}

export function RatingPage({ onSelect }: RatingPageProps) {
  const { t } = useI18n();

  return (
    <div className="page-enter flex flex-col items-center w-full max-w-lg mx-auto px-5 sm:px-6">
      {/* Language toggle */}
      <div className="w-full flex justify-end pt-4 pb-2">
        <LanguageToggle />
      </div>

      {/* Logo */}
      <div className="mt-2 mb-6">
        <Logo />
      </div>

      {/* Headline */}
      <h1
        className="text-center font-extrabold leading-tight text-white whitespace-pre-line"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.5rem, 6vw, 2.25rem)',
        }}
      >
        {t.ratingTitle}
      </h1>

      {/* Subtitle */}
      <p className="mt-3 text-center text-text-muted text-sm sm:text-base max-w-xs">
        {t.ratingSubtitle}
      </p>

      {/* Rating buttons */}
      <div className="mt-6 w-full">
        <RatingSelector onSelect={onSelect} />
      </div>

      {/* Bottom branding */}
      <div className="mt-auto pt-10 pb-6 flex flex-col items-center gap-2">
        {/* NFC icon */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center mb-1"
          style={{ border: '1px solid rgba(245, 185, 54, 0.4)' }}
        >
          <svg
            className="w-5 h-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 15a6 6 0 0 1 6-6" />
            <path d="M10 12a2 2 0 0 1 2-2" />
            <rect x="5" y="16" width="4" height="4" rx="1" />
          </svg>
        </div>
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
