import { footerLabel } from '../utils/displayUrl';

interface VideoCardFooterProps {
  sourceLabel: string;
  url: string;
}

export function VideoCardFooter({ sourceLabel, url }: VideoCardFooterProps) {
  const label = footerLabel(url);
  return (
    <footer className="flex flex-col gap-2 p-3">
      <span className="w-fit rounded-input bg-tag-bg px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.04em] text-muted">
        {sourceLabel}
      </span>
      <p
        className="truncate font-mono text-xs text-text"
        title={url}
      >
        {label}
      </p>
    </footer>
  );
}