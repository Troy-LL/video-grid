import { type FocusEvent, type KeyboardEvent } from 'react';
import { prefersCoarsePointer } from '../inputMode';
import { usePlayback } from '../playback/usePlayback';

export function useCardPlayback(videoId: string) {
  const { isPlaying, startPlayback, stopPlayback } = usePlayback();
  const playing = isPlaying(videoId);

  const handlePointerEnter = () => {
    if (!prefersCoarsePointer()) {
      startPlayback(videoId);
    }
  };

  const handlePointerLeave = () => {
    if (!prefersCoarsePointer()) {
      stopPlayback(videoId);
    }
  };

  const handleFocus = () => {
    startPlayback(videoId);
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      stopPlayback(videoId);
    }
  };

  const togglePlayback = () => {
    if (playing) {
      stopPlayback(videoId);
    } else {
      startPlayback(videoId);
    }
  };

  const handleClick = () => {
    if (!prefersCoarsePointer()) {
      return;
    }
    togglePlayback();
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (prefersCoarsePointer()) {
        togglePlayback();
      } else {
        startPlayback(videoId);
      }
    }
  };

  return {
    playing,
    handlePointerEnter,
    handlePointerLeave,
    handleFocus,
    handleBlur,
    handleClick,
    handleKeyDown,
  };
}