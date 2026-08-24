import { Logo } from './Logo';
import { useI18n } from '../i18n';

export function ThankYou() {
  const { t } = useI18n();

  return (
    <div className="page-enter flex flex-col items-center justify-center w-full max-w-lg mx-auto px-5 sm:px-6 py-10">
      {/* Gold circle checkmark */}
      <div className="success-check mb-8">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{
            border: '3px solid var(--color-gold)',
            backgroundColor: 'rgba(245, 185, 54, 0.08)',
          }}
        >
          <svg
            className="w-12 h-12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1
        className="text-center font-extrabold leading-tight text-white whitespace-pre-line"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.75rem, 6vw, 2.5rem)',
        }}
      >
        {t.thankTitle}
      </h1>

      {/* Subtitle */}
      <p className="mt-4 text-center text-text-muted text-sm sm:text-base max-w-xs">
        {t.thankSubtitle}
      </p>

      {/* Gold divider */}
      <div
        className="mt-6 h-px w-24"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)' }}
      />

      {/* Received message */}
      <p className="mt-4 text-center text-sm text-text-light">
        {t.thankReceived}
      </p>

      {/* Heart + thanks again */}
      <div className="mt-8 flex flex-col items-center gap-2">
        <svg
          className="w-8 h-8"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth="1.5"
        >
          <path
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="text-sm text-text-light">
          <strong>{t.thankAgain.split(' ')[0]}</strong>{' '}
          <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
            {t.thankAgain.split(' ').slice(1).join(' ')}
          </span>
        </p>
        <p className="text-xs text-text-muted">{t.thankHope}</p>
      </div>

      {/* Footer branding */}
      <div className="mt-auto pt-10 flex flex-col items-center gap-2">
        <Logo />
        <p className="text-xs mt-2" style={{ color: 'var(--color-text-muted)' }}>
          {t.poweredBy} <span className="text-electric font-bold">{t.brand}</span>
        </p>
        <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
          {t.website}
        </p>
      </div>
    </div>
  );
}
