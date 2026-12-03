import type { VideoItem } from '../types';
import { VideoCardFooter } from './VideoCardFooter';
import { AlertIcon } from './icons';

interface UnsupportedVideoCardProps {
  video: VideoItem;
  onRemove: (url: string) => void;
}

export function UnsupportedVideoCard({
  video,
  onRemove,
}: UnsupportedVideoCardProps) {
  return (
    <article className="overflow-hidden rounded-card border border-border bg-surface">
      <div className="flex aspect-video flex-col items-center justify-center gap-2 border-b border-dashed border-danger bg-danger-bg px-4 text-center">
        <AlertIcon className="text-danger" />
        <p className="text-sm font-semibold text-danger">
          Can&apos;t play this link
        </p>
        <p className="text-xs text-muted" role="status">
          Not a video file or YouTube URL
        </p>
        <button
          type="button"
          className="focus-ring text-sm font-semibold text-accent"
          onClick={() => onRemove(video.url)}
        >
          Remove
        </button>
      </div>
      <VideoCardFooter sourceLabel="Unsupported" url={video.url} />
    </article>
  );
}