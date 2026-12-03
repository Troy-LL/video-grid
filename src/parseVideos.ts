import type { VideoItem, VideoSourceKind } from './types';

const FILE_EXTENSION = /\.(mp4|webm|mov)(\?.*)?$/i;

function youtubeIdFromUrl(url: URL): string | null {
  const host = url.hostname.replace(/^www\./, '').toLowerCase();
  if (host === 'youtu.be') {
    const id = url.pathname.replace(/^\//, '').split('/')[0];
    return id || null;
  }
  if (host === 'youtube.com' || host === 'm.youtube.com') {
    if (url.pathname === '/watch') {
      return url.searchParams.get('v');
    }
    const shortsMatch = /^\/shorts\/([^/]+)/.exec(url.pathname);
    if (shortsMatch) {
      return shortsMatch[1];
    }
  }
  return null;
}

function classifyUrl(rawUrl: string): VideoItem | null {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    return null;
  }

  const youtubeId = youtubeIdFromUrl(url);
  if (youtubeId) {
    return {
      id: `youtube-${youtubeId}`,
      url: rawUrl,
      source: 'youtube',
      title: youtubeId,
      youtubeId,
    };
  }

  let source: VideoSourceKind = 'unsupported';
  if (FILE_EXTENSION.test(url.pathname)) {
    source = 'file';
  }

  const segment = url.pathname.split('/').filter(Boolean).pop() ?? rawUrl;
  const title =
    source === 'file' ? decodeURIComponent(segment) : segment || rawUrl;

  return {
    id: `${source}-${encodeURIComponent(rawUrl)}`,
    url: rawUrl,
    source,
    title,
  };
}

export interface ParseResult {
  videos: VideoItem[];
  skipped: number;
}

export function parseVideoLinks(text: string): ParseResult {
  const lines = text.split('\n');
  const seen = new Set<string>();
  const videos: VideoItem[] = [];
  let skipped = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      skipped += 1;
      continue;
    }

    const dedupeKey = trimmed.toLowerCase();
    if (seen.has(dedupeKey)) {
      skipped += 1;
      continue;
    }

    const item = classifyUrl(trimmed);
    if (!item) {
      skipped += 1;
      continue;
    }

    seen.add(dedupeKey);
    videos.push(item);
  }

  return { videos, skipped };
}