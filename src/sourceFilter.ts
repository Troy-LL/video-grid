import type { FilterSource, VideoItem } from './types';

const QUERY_KEY = 'source';

export function readFilterFromLocation(): FilterSource {
  const value = new URLSearchParams(window.location.search).get(QUERY_KEY);
  if (value === 'file' || value === 'youtube') {
    return value;
  }
  return 'all';
}

export function writeFilterToLocation(source: FilterSource): void {
  const url = new URL(window.location.href);
  if (source === 'all') {
    url.searchParams.delete(QUERY_KEY);
  } else {
    url.searchParams.set(QUERY_KEY, source);
  }
  window.history.replaceState(null, '', url.toString());
}

export function filterVideos(
  videos: VideoItem[],
  source: FilterSource,
): VideoItem[] {
  if (source === 'all') {
    return videos;
  }
  return videos.filter((video) => video.source === source);
}

export function countBySource(videos: VideoItem[]): Record<FilterSource, number> {
  const file = videos.filter((v) => v.source === 'file').length;
  const youtube = videos.filter((v) => v.source === 'youtube').length;
  return {
    all: videos.length,
    file,
    youtube,
  };
}