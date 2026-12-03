import { useEffect, useState } from 'react';
import { DEFAULT_VIDEO_LINKS } from './defaultVideos';
import { PlaybackProvider } from './playback/PlaybackContext';
import { mergeAppendFromText, videoItemsFromUrls } from './parseVideos';
import {
  countBySource,
  filterVideos,
  readFilterFromLocation,
  writeFilterToLocation,
} from './sourceFilter';
import { loadStoredVideos, saveStoredVideos } from './storage';
import type { FilterSource, VideoItem } from './types';
import { SourceFilter } from './components/SourceFilter';
import { VideoGrid } from './components/VideoGrid';
import { VideoInput } from './components/VideoInput';

function App() {
  const [draftText, setDraftText] = useState('');
  const [videos, setVideos] = useState<VideoItem[]>(() => loadStoredVideos());
  const [lastSkipped, setLastSkipped] = useState(0);
  const [filter, setFilter] = useState<FilterSource>(() =>
    readFilterFromLocation(),
  );

  const persistVideos = (next: VideoItem[]) => {
    setVideos(next);
    saveStoredVideos(next);
  };

  useEffect(() => {
    const syncFilterFromUrl = () => {
      setFilter(readFilterFromLocation());
    };
    window.addEventListener('popstate', syncFilterFromUrl);
    return () => window.removeEventListener('popstate', syncFilterFromUrl);
  }, []);

  const handleFilterChange = (source: FilterSource) => {
    setFilter(source);
    writeFilterToLocation(source);
  };

  const handleAdd = () => {
    if (!draftText.trim()) {
      setLastSkipped(0);
      return;
    }
    const { videos: merged, skipped } = mergeAppendFromText(videos, draftText);
    persistVideos(merged);
    setDraftText('');
    setLastSkipped(skipped);
  };

  const handleRemove = (url: string) => {
    persistVideos(videos.filter((video) => video.url !== url));
  };

  const handleResetSamples = () => {
    persistVideos(videoItemsFromUrls([...DEFAULT_VIDEO_LINKS]));
    setDraftText('');
    setLastSkipped(0);
  };

  const handleClearAll = () => {
    persistVideos([]);
    setDraftText('');
    setLastSkipped(0);
  };

  const visibleVideos = filterVideos(videos, filter);
  const counts = countBySource(videos);

  return (
    <PlaybackProvider>
      <div className="mx-auto min-h-screen max-w-[--width-page] px-4 pb-12 pt-6 lg:px-6 lg:pt-8">
        <header className="mb-6">
          <h1 className="text-lg font-semibold text-text">Video grid</h1>
          <p className="mt-1 text-sm text-muted">
            Paste links, filter by source, and hover to preview at 2x speed.
          </p>
        </header>

        <VideoInput
          value={draftText}
          onChange={setDraftText}
          onAdd={handleAdd}
          onClearDraft={() => setDraftText('')}
          skipped={lastSkipped}
        />

        <div className="mt-6 mb-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SourceFilter
            value={filter}
            counts={counts}
            onChange={handleFilterChange}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
            <span className="tabular-nums">
              {videos.length} video{videos.length === 1 ? '' : 's'}
            </span>
            <button
              type="button"
              className="pressable focus-ring min-h-11 font-normal text-muted"
              onClick={handleResetSamples}
            >
              Reset samples
            </button>
            <button
              type="button"
              className="pressable focus-ring min-h-11 font-normal text-muted"
              onClick={handleClearAll}
            >
              Clear all
            </button>
          </div>
        </div>

        <VideoGrid
          videos={visibleVideos}
          allVideos={videos}
          filter={filter}
          onShowAll={() => handleFilterChange('all')}
          onRemove={handleRemove}
        />
      </div>
    </PlaybackProvider>
  );
}

export default App;