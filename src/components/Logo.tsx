export function Logo() {

  return (
    <div className="flex flex-col items-center gap-2">
      {/* RB Monogram */}
      <div className="flex items-baseline">
        <span
          className="text-4xl sm:text-5xl font-extrabold tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="text-white">R</span>
          <span className="text-electric">B</span>
        </span>
      </div>
      {/* Brand name */}
      <div className="flex items-center gap-0 text-sm sm:text-base font-bold tracking-widest">
        <span className="text-text-light">REVIEW</span>
        <span className="text-electric">BOOST</span>
      </div>
    </div>
  );
}
