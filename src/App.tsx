import { useCallback, useEffect, useState } from 'react';
import { PlaybackProvider } from './playback/PlaybackContext';
import { parseVideoLinks } from './parseVideos';
import {
  countBySource,
  filterVideos,
  readFilterFromLocation,
  writeFilterToLocation,
} from './sourceFilter';
import { loadStoredLinks, saveStoredLinks } from './storage';
import type { FilterSource } from './types';
import { SourceFilter } from './components/SourceFilter';
import { VideoGrid } from './components/VideoGrid';
import { VideoInput } from './components/VideoInput';

function App() {
  const [draftText, setDraftText] = useState(() => loadStoredLinks());
  const [filter, setFilter] = useState<FilterSource>(() =>
    readFilterFromLocation(),
  );
  const [{ videos, skipped }, setParseResult] = useState(() =>
    parseVideoLinks(loadStoredLinks()),
  );

  const applyParsedText = useCallback((text: string) => {
    setParseResult(parseVideoLinks(text));
    saveStoredLinks(text);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      applyParsedText(draftText);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [draftText, applyParsedText]);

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

  const handleClear = () => {
    setDraftText('');
    applyParsedText('');
  };

  const handleRemove = (url: string) => {
    const nextText = draftText
      .split('\n')
      .filter((line) => line.trim() !== url.trim())
      .join('\n');
    setDraftText(nextText);
    applyParsedText(nextText);
  };

  const visibleVideos = filterVideos(videos, filter);
  const counts = countBySource(videos);

  return (
    <PlaybackProvider>
      <div className="mx-auto min-h-screen max-w-[--width-page] px-4 pb-12 pt-6 lg:px-6">
        <header className="mb-5">
          <h1 className="text-lg font-semibold text-text">Video grid</h1>
          <p className="mt-1 text-sm text-muted">
            Paste links, filter by source, and hover to preview at 2x speed.
          </p>
        </header>

        <VideoInput
          value={draftText}
          onChange={setDraftText}
          onAdd={() => applyParsedText(draftText)}
          onClear={handleClear}
          skipped={skipped}
        />

        <div className="mt-5 mb-4 flex flex-wrap items-center justify-between gap-3">
          <SourceFilter
            value={filter}
            counts={counts}
            onChange={handleFilterChange}
          />
          <p className="text-sm text-muted tabular-nums">
            {videos.length} video{videos.length === 1 ? '' : 's'}
          </p>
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