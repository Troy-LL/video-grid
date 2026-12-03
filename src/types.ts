export type VideoSourceKind = 'file' | 'youtube' | 'unsupported';

export type FilterSource = 'all' | 'file' | 'youtube';

export interface VideoItem {
  id: string;
  url: string;
  source: VideoSourceKind;
  title: string;
  youtubeId?: string;
}