import type { VideoSourceKind } from '../types';
import { hostnameLabel, humanFileTitle, youtubeTitleLine } from '../utils/videoTitle';

interface VideoCardFooterProps {
  sourceLabel: string;
  url: string;
  source: VideoSourceKind;
  youtubeId?: string;
}

export function VideoCardFooter({
  sourceLabel,
  url,
  source,
  youtubeId,
}: VideoCardFooterProps) {
  const host = hostnameLabel(url);
  let title = humanFileTitle(url);
  let subtitle: string | null = host;

  if (source === 'youtube' && youtubeId) {
    const lines = youtubeTitleLine(youtubeId);
    title = lines.title;
    subtitle = lines.subtitle;
  }

  return (
    <footer className="flex flex-col gap-1.5 p-3" title={url}>
      <span className="w-fit rounded-input bg-tag-bg px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.04em] text-muted">
        {sourceLabel}
      </span>
      <p className="truncate text-sm font-semibold text-text">{title}</p>
      <p className="truncate font-mono text-xs text-muted">{subtitle}</p>
    </footer>
  );
}