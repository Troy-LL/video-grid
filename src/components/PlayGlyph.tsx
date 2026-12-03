interface PlayGlyphProps {
  visible: boolean;
}

export function PlayGlyph({ visible }: PlayGlyphProps) {
  return (
    <span
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <span
        className={`motion-glyph-shell flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white ${visible ? 'is-hidden' : ''}`}
      >
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
          <path d="M1 1.5v13l11-6.5L1 1.5Z" />
        </svg>
      </span>
    </span>
  );
}