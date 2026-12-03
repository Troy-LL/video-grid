import { useEffect, useRef, useState } from 'react';
import type { VideoItem } from '../types';
import { useLazyVisible } from '../hooks/useLazyVisible';
import { useCardPlayback } from '../hooks/useCardPlayback';
import { filePreviewSrc, formatDuration } from '../utils/mediaUrl';
import { SpeedBadge } from './SpeedBadge';
import { VideoCardFooter } from './VideoCardFooter';
import { CardRemoveButton } from './CardRemoveButton';
import { PlayGlyph } from './PlayGlyph';
import { DurationChip } from './DurationChip';
import { ErrorWell } from './ErrorWell';

interface FileVideoCardProps {
  video: VideoItem;
  onRemove: (url: string) => void;
}

export function FileVideoCard({ video, onRemove }: FileVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: lazyRef, isVisible } = useLazyVisible();
  const [loadFailed, setLoadFailed] = useState(false);
  const [durationLabel, setDurationLabel] = useState('');
  const {
    playing,
    handlePointerEnter,
    handlePointerLeave,
    handleFocus,
    handleBlur,
    handleClick,
    handleKeyDown,
  } = useCardPlayback(video.id);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !playing || loadFailed) {
      return;
    }
    el.muted = true;
    el.playbackRate = 2;
    void el.play().catch(() => {
      /* autoplay policies */
    });
    return () => {
      el.pause();
      el.currentTime = 0;
      el.playbackRate = 1;
    };
  }, [playing, loadFailed]);

  const cardClass = `group motion-card focus-ring relative overflow-hidden rounded-card border border-border/80 bg-surface ${playing ? 'motion-card-active' : ''}`;

  if (loadFailed) {
    return (
      <article className="group relative overflow-hidden rounded-card border border-border bg-surface">
        <CardRemoveButton
          onRemove={() => onRemove(video.url)}
          label={video.title}
        />
        <ErrorWell detail="Failed to load" />
        <VideoCardFooter
          sourceLabel="File"
          url={video.url}
          source="file"
        />
      </article>
    );
  }

  return (
    <article
      className={cardClass}
      tabIndex={0}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      ref={lazyRef}
    >
      <CardRemoveButton
        onRemove={() => onRemove(video.url)}
        label={video.title}
      />
      <div className="relative aspect-video overflow-hidden rounded-t-card bg-video-well">
        {isVisible ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={filePreviewSrc(video.url)}
            preload="metadata"
            muted
            playsInline
            onLoadedMetadata={(event) => {
              setDurationLabel(
                formatDuration(event.currentTarget.duration),
              );
            }}
            onError={() => setLoadFailed(true)}
            aria-label={`File video ${video.title}`}
          />
        ) : (
          <div className="h-full w-full bg-video-well" aria-hidden="true" />
        )}
        <PlayGlyph visible={playing} />
        <DurationChip label={durationLabel} />
        <SpeedBadge visible={playing} />
      </div>
      <VideoCardFooter sourceLabel="File" url={video.url} source="file" />
    </article>
  );
}