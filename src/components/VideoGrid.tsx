import type { FilterSource, VideoItem } from '../types';
import { EmptyState } from './EmptyState';
import { FileVideoCard } from './FileVideoCard';
import { UnsupportedVideoCard } from './UnsupportedVideoCard';
import { YouTubeVideoCard } from './YouTubeVideoCard';

interface VideoGridProps {
  videos: VideoItem[];
  allVideos: VideoItem[];
  filter: FilterSource;
  onShowAll: () => void;
  onRemove: (url: string) => void;
}

export function VideoGrid({
  videos,
  allVideos,
  filter,
  onShowAll,
  onRemove,
}: VideoGridProps) {
  if (allVideos.length === 0) {
    return <EmptyState filter={filter} hasVideos={false} onShowAll={onShowAll} />;
  }

  if (videos.length === 0) {
    return (
      <EmptyState filter={filter} hasVideos onShowAll={onShowAll} />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-[repeat(auto-fill,minmax(var(--grid-min-col),1fr))]">
      {videos.map((video) => {
        switch (video.source) {
          case 'file':
            return (
              <FileVideoCard
                key={video.id}
                video={video}
                onRemove={onRemove}
              />
            );
          case 'youtube':
            return (
              <YouTubeVideoCard
                key={video.id}
                video={video}
                onRemove={onRemove}
              />
            );
          case 'unsupported':
            return (
              <UnsupportedVideoCard
                key={video.id}
                video={video}
                onRemove={onRemove}
              />
            );
          default: {
            const _exhaustive: never = video.source;
            return _exhaustive;
          }
        }
      })}
    </div>
  );
}