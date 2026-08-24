import { RatingButton } from './RatingButton';
import { useI18n } from '../i18n';

interface RatingSelectorProps {
  onSelect: (stars: number) => void;
}

export function RatingSelector({ onSelect }: RatingSelectorProps) {
  const { t } = useI18n();

  const ratings = [
    { stars: 5, label: t.stars5 },
    { stars: 4, label: t.stars4 },
    { stars: 3, label: t.stars3 },
    { stars: 2, label: t.stars2 },
    { stars: 1, label: t.stars1 },
  ];

  return (
    <div className="flex flex-col gap-3 w-full" role="radiogroup" aria-label="Rating options">
      {ratings.map((r) => (
        <RatingButton
          key={r.stars}
          stars={r.stars}
          label={r.label}
          onClick={onSelect}
        />
      ))}
    </div>
  );
}
