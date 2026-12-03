import { useEffect, useRef, useState } from 'react';
import type { VideoItem } from '../types';
import { useLazyVisible } from '../hooks/useLazyVisible';
import { useCardPlayback } from '../hooks/useCardPlayback';
import { SpeedBadge } from './SpeedBadge';
import { VideoCardFooter } from './VideoCardFooter';
import { AlertIcon } from './icons';

interface FileVideoCardProps {
  video: VideoItem;
}

export function FileVideoCard({ video }: FileVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { ref: lazyRef, isVisible } = useLazyVisible();
  const [loadFailed, setLoadFailed] = useState(false);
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

  const cardClass = `motion-card focus-ring overflow-hidden rounded-card border border-border bg-surface ${playing ? 'motion-card-active' : ''}`;

  if (loadFailed) {
    return (
      <article className="overflow-hidden rounded-card border border-border bg-surface">
        <div className="flex aspect-video flex-col items-center justify-center gap-2 border-b border-dashed border-danger bg-danger-bg px-4 text-center">
          <AlertIcon className="text-danger" />
          <p className="text-sm font-semibold text-danger">Can&apos;t play this link</p>
          <p className="text-xs text-muted">Failed to load</p>
        </div>
        <VideoCardFooter sourceLabel="File" url={video.url} />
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
      <div className="relative aspect-video overflow-hidden rounded-t-card bg-video-well">
        {isVisible ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={video.url}
            preload="metadata"
            muted
            playsInline
            onError={() => setLoadFailed(true)}
            aria-label={`File video ${video.title}`}
          />
        ) : (
          <div className="h-full w-full bg-video-well" aria-hidden="true" />
        )}
        <SpeedBadge visible={playing} />
      </div>
      <VideoCardFooter sourceLabel="File" url={video.url} />
    </article>
  );
}