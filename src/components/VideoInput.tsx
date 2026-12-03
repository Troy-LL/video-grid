import { type KeyboardEvent } from 'react';

const PLACEHOLDER = `https://example.com/clip.mp4
https://www.youtube.com/watch?v=dQw4w9WgXcQ`;

interface VideoInputProps {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
  onClear: () => void;
  skipped: number;
}

export function VideoInput({
  value,
  onChange,
  onAdd,
  onClear,
  skipped,
}: VideoInputProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onAdd();
    }
  };

  return (
    <section
      className="rounded-card border border-border bg-surface p-4"
      aria-labelledby="links-heading"
    >
      <h2 id="links-heading" className="text-sm font-semibold text-text">
        Video links
      </h2>
      <p className="mt-1 text-sm text-muted">
        One link per line. MP4/WebM files or YouTube.
      </p>
      <textarea
        className="focus-ring mt-3 w-full rounded-input border border-border bg-bg px-3 py-2 font-mono text-sm text-text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={4}
        spellCheck={false}
        placeholder={PLACEHOLDER}
        aria-describedby="skipped-count"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p id="skipped-count" className="text-sm text-muted tabular-nums" aria-live="polite">
          {skipped > 0
            ? `${skipped} line${skipped === 1 ? '' : 's'} skipped`
            : '\u00a0'}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="focus-ring rounded-input px-3 py-2 text-sm font-semibold text-muted"
            onClick={onClear}
          >
            Clear
          </button>
          <button
            type="button"
            className="focus-ring rounded-input bg-accent px-3 py-2 text-sm font-semibold text-accent-fg"
            onClick={onAdd}
          >
            Add videos
          </button>
        </div>
      </div>
    </section>
  );
}