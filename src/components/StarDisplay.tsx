interface StarDisplayProps {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function StarDisplay({ rating, maxStars = 5, size = 'md' }: StarDisplayProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < rating;
        return (
          <svg
            key={i}
            className={sizeClasses[size]}
            viewBox="0 0 24 24"
            fill={filled ? 'var(--color-gold)' : 'none'}
            stroke={filled ? 'none' : 'var(--color-gold)'}
            strokeWidth={filled ? 0 : 1.5}
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
        );
      })}
    </div>
  );
}
