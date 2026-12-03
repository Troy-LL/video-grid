import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { PlaybackContext, type PlaybackContextValue } from './context';

export function PlaybackProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const startPlayback = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const stopPlayback = useCallback((id: string) => {
    setActiveId((current) => (current === id ? null : current));
  }, []);

  const value = useMemo<PlaybackContextValue>(
    () => ({
      activeId,
      isPlaying: (id) => activeId === id,
      startPlayback,
      stopPlayback,
    }),
    [activeId, startPlayback, stopPlayback],
  );

  return (
    <PlaybackContext.Provider value={value}>{children}</PlaybackContext.Provider>
  );
}