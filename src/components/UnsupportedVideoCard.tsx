import type { VideoItem } from '../types';
import { VideoCardFooter } from './VideoCardFooter';
import { CardRemoveButton } from './CardRemoveButton';
import { ErrorWell } from './ErrorWell';

interface UnsupportedVideoCardProps {
  video: VideoItem;
  onRemove: (url: string) => void;
}

export function UnsupportedVideoCard({
  video,
  onRemove,
}: UnsupportedVideoCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-card border border-border bg-surface">
      <CardRemoveButton
        onRemove={() => onRemove(video.url)}
        label={video.url}
      />
      <ErrorWell detail="Not a video file or YouTube URL" />
      <VideoCardFooter
        sourceLabel="Unsupported"
        url={video.url}
        source="unsupported"
      />
    </article>
  );
}