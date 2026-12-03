import { type KeyboardEvent } from 'react';

const PLACEHOLDER =
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';

interface VideoInputProps {
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
  onClearDraft: () => void;
  skipped: number;
}

export function VideoInput({
  value,
  onChange,
  onAdd,
  onClearDraft,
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
      className="rounded-card border border-border/70 bg-bg p-4"
      aria-labelledby="links-heading"
    >
      <h2 id="links-heading" className="text-sm font-semibold text-text">
        Video links
      </h2>
      <p className="mt-1 text-sm text-muted">
        One link per line. MP4/WebM files or YouTube.
      </p>
      <div className="mt-3 flex flex-col gap-3 max-md:gap-3 md:flex-row md:items-stretch">
        <textarea
          className="focus-ring min-h-[4.5rem] w-full min-w-0 flex-1 overflow-x-auto rounded-input border border-border bg-surface px-3 py-2 font-mono text-base whitespace-nowrap text-text md:text-sm md:min-h-0"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
          wrap="off"
          spellCheck={false}
          placeholder={PLACEHOLDER}
          aria-describedby="skipped-count"
        />
        <div className="flex shrink-0 gap-2 max-md:w-full max-md:justify-end md:flex-col md:justify-end">
          <button
            type="button"
            className="pressable focus-ring min-h-11 rounded-input px-3 py-2 text-sm font-normal text-muted"
            onClick={onClearDraft}
          >
            Clear
          </button>
          <button
            type="button"
            className="pressable focus-ring min-h-11 rounded-input bg-accent px-3 py-2 text-sm font-semibold text-accent-fg"
            onClick={onAdd}
          >
            Add videos
          </button>
        </div>
      </div>
      <p
        id="skipped-count"
        className="mt-2 min-h-5 text-sm text-muted tabular-nums"
        aria-live="polite"
      >
        {skipped > 0
          ? `${skipped} line${skipped === 1 ? '' : 's'} skipped`
          : '\u00a0'}
      </p>
    </section>
  );
}