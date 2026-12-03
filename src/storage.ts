import { DEFAULT_VIDEO_LINKS } from './defaultVideos';
import { videoItemsFromUrls } from './parseVideos';
import type { VideoItem } from './types';

const LIST_STORAGE_KEY = 'video-grid-video-urls';

export function loadStoredVideos(): VideoItem[] {
  try {
    const stored = localStorage.getItem(LIST_STORAGE_KEY);
    if (stored) {
      const urls = JSON.parse(stored) as unknown;
      if (Array.isArray(urls) && urls.every((entry) => typeof entry === 'string')) {
        const videos = videoItemsFromUrls(urls);
        if (videos.length > 0) {
          return videos;
        }
      }
    }
  } catch {
    /* localStorage unavailable */
  }
  return videoItemsFromUrls([...DEFAULT_VIDEO_LINKS]);
}

export function saveStoredVideos(videos: VideoItem[]): void {
  try {
    const urls = videos.map((video) => video.url);
    localStorage.setItem(LIST_STORAGE_KEY, JSON.stringify(urls));
  } catch {
    /* localStorage unavailable */
  }
}