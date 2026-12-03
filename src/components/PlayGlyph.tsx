interface PlayGlyphProps {
  visible: boolean;
}

export function PlayGlyph({ visible }: PlayGlyphProps) {
  return (
    <span
      className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)] ${visible ? 'opacity-0' : 'opacity-100'}`}
      aria-hidden="true"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white">
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
          <path d="M1 1.5v13l11-6.5L1 1.5Z" />
        </svg>
      </span>
    </span>
  );
}