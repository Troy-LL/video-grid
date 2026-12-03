import { useEffect, useRef, useState } from 'react';
import type { YouTubePlayer } from '../youtubePlayer';
import type { VideoItem } from '../types';
import { ensureYouTubeIframeApi } from '../youtubeApi';
import { useLazyVisible } from '../hooks/useLazyVisible';
import { useCardPlayback } from '../hooks/useCardPlayback';
import { SpeedBadge } from './SpeedBadge';
import { VideoCardFooter } from './VideoCardFooter';
import { CardRemoveButton } from './CardRemoveButton';
import { PlayGlyph } from './PlayGlyph';

interface YouTubeVideoCardProps {
  video: VideoItem;
  onRemove: (url: string) => void;
}

export function YouTubeVideoCard({ video, onRemove }: YouTubeVideoCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const { ref: lazyRef, isVisible } = useLazyVisible();
  const {
    playing,
    handlePointerEnter,
    handlePointerLeave,
    handleFocus,
    handleBlur,
    handleClick,
    handleKeyDown,
  } = useCardPlayback(video.id);
  const youtubeId = video.youtubeId ?? video.title;
  const posterUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const showPlayer = playing && isVisible;

  useEffect(() => {
    if (!showPlayer || !containerRef.current || !youtubeId) {
      return;
    }

    let cancelled = false;

    void ensureYouTubeIframeApi().then(() => {
      if (cancelled || !containerRef.current || !window.YT?.Player) {
        return;
      }
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: youtubeId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            setPlayerReady(true);
            event.target.mute();
            event.target.setPlaybackRate(2);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      setPlayerReady(false);
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [showPlayer, youtubeId]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player || !playerReady || !playing) {
      return;
    }
    player.mute();
    player.setPlaybackRate(2);
    player.playVideo();
    return () => {
      player.pauseVideo();
      player.seekTo(0, true);
    };
  }, [playing, playerReady]);

  const setRefs = (node: HTMLElement | null) => {
    lazyRef(node);
  };

  const cardClass = `group motion-card focus-ring relative overflow-hidden rounded-card border border-border/80 bg-surface ${playing ? 'motion-card-active' : ''}`;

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
      ref={setRefs}
    >
      <CardRemoveButton
        onRemove={() => onRemove(video.url)}
        label={youtubeId}
      />
      <div className="relative aspect-video overflow-hidden rounded-t-card bg-video-well">
        {isVisible ? (
          <>
            {!showPlayer ? (
              <img
                src={posterUrl}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                ref={containerRef}
                className="h-full w-full"
                aria-label={`YouTube video ${youtubeId}`}
              />
            )}
          </>
        ) : (
          <div className="h-full w-full bg-video-well" aria-hidden="true" />
        )}
        <PlayGlyph visible={playing} />
        <SpeedBadge visible={playing} />
      </div>
      <VideoCardFooter
        sourceLabel="YouTube"
        url={video.url}
        source="youtube"
        youtubeId={youtubeId}
      />
    </article>
  );
}