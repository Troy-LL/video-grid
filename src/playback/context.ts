import { createContext } from 'react';

export interface PlaybackContextValue {
  activeId: string | null;
  isPlaying: (id: string) => boolean;
  startPlayback: (id: string) => void;
  stopPlayback: (id: string) => void;
}

export const PlaybackContext = createContext<PlaybackContextValue | null>(null);