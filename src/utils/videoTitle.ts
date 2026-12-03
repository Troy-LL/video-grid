const DROP_TOKEN =
  /\b(720|1080|480|2160|4k|10s|2mb|5mb|sd|hd|uhd|640|360|240|30fps|60fps|h264|vp9|mp4|webm)\b/gi;

function titleCase(words: string): string {
  return words
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function humanFileTitle(url: string): string {
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split('/').filter(Boolean).pop() ?? '';
    const decoded = decodeURIComponent(segment);
    let name = decoded.replace(/\.[^.]+$/, '');
    name = name.replace(/[_-]+/g, ' ');
    name = name.replace(DROP_TOKEN, '');
    name = name.replace(/\s+/g, ' ').trim();
    if (name) {
      return titleCase(name);
    }
  } catch {
    /* fall through */
  }
  return 'Video';
}

export function hostnameLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function youtubeTitleLine(youtubeId: string): {
  title: string;
  subtitle: string;
} {
  return {
    title: 'YouTube video',
    subtitle: youtubeId,
  };
}