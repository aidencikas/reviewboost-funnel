import { StarDisplay } from './StarDisplay';
import { useI18n } from '../i18n';

interface RatingButtonProps {
  stars: number;
  label: string;
  onClick: (stars: number) => void;
}

export function RatingButton({ stars, label, onClick }: RatingButtonProps) {
  const { t } = useI18n();

  return (
    <button
      type="button"
      onClick={() => onClick(stars)}
      className="rating-btn group flex w-full items-center gap-3 rounded-xl px-4 py-3.5 sm:px-6 sm:py-4 text-left"
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.06)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        minHeight: '56px',
      }}
      aria-label={`${stars} ${stars === 1 ? t.starLabel : t.starsLabel}`}
    >
      <StarDisplay rating={stars} size="md" />
      <span className="flex-1 text-sm sm:text-base font-semibold text-white tracking-wide uppercase">
        {label}
      </span>
      {/* Chevron */}
      <svg
        className="w-4 h-4 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        style={{ color: 'var(--color-gold)' }}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  );
}
