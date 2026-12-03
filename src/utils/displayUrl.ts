export function footerLabel(url: string): string {
  try {
    const parsed = new URL(url);
    const file = parsed.pathname.split('/').filter(Boolean).pop();
    if (file && /\.(mp4|webm|mov)$/i.test(file)) {
      return decodeURIComponent(file);
    }
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}