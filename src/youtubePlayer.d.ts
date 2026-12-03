export interface YouTubePlayer {
  mute(): void;
  unMute(): void;
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead?: boolean): void;
  setPlaybackRate(suggestedRate: number): void;
  destroy(): void;
}

export interface YouTubePlayerOptions {
  videoId: string;
  playerVars?: {
    autoplay?: 0 | 1;
    controls?: 0 | 1;
    modestbranding?: 0 | 1;
    rel?: 0 | 1;
    playsinline?: 0 | 1;
  };
  events?: {
    onReady?: (event: { target: YouTubePlayer }) => void;
    onStateChange?: (event: { data: number; target: YouTubePlayer }) => void;
  };
}

export {};

declare global {
  interface Window {
  YT?: {
    Player: new (
      elementId: string | HTMLElement,
      options: YouTubePlayerOptions,
    ) => YouTubePlayer;
    loaded?: boolean;
  };
  onYouTubeIframeAPIReady?: () => void;
}
}