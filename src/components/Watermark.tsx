export function Watermark() {
  return (
    <div
      className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <span
        className="select-none font-extrabold leading-none"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'min(60vw, 500px)',
          color: 'white',
          opacity: 0.03,
          letterSpacing: '-0.05em',
        }}
      >
        RB
      </span>
    </div>
  );
}
