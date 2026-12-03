import { DEFAULT_VIDEO_TEXT } from './defaultVideos';

const LINKS_STORAGE_KEY = 'video-grid-links';

export function loadStoredLinks(): string {
  try {
    const stored = localStorage.getItem(LINKS_STORAGE_KEY);
    if (stored && stored.trim()) {
      return stored;
    }
  } catch {
    /* localStorage unavailable */
  }
  return DEFAULT_VIDEO_TEXT;
}

export function saveStoredLinks(text: string): void {
  try {
    localStorage.setItem(LINKS_STORAGE_KEY, text);
  } catch {
    /* localStorage unavailable */
  }
}