import type { FilterSource } from '../types';
import { VideoOffIcon } from './icons';

const FILTER_LABEL: Record<Exclude<FilterSource, 'all'>, string> = {
  file: 'file',
  youtube: 'YouTube',
};

interface EmptyStateProps {
  filter: FilterSource;
  hasVideos: boolean;
  onShowAll: () => void;
}

export function EmptyState({ filter, hasVideos, onShowAll }: EmptyStateProps) {
  const filteredEmpty = hasVideos && filter !== 'all';

  return (
    <div
      className="flex flex-col items-center rounded-card border border-dashed border-border px-6 py-12 text-center"
      role="status"
    >
      <VideoOffIcon className="mb-4 text-muted" />
      {filteredEmpty ? (
        <>
          <p className="text-base font-semibold text-text">
            No {FILTER_LABEL[filter]} videos
          </p>
          <button
            type="button"
            className="pressable focus-ring mt-3 min-h-11 text-sm font-semibold text-accent"
            onClick={onShowAll}
          >
            Show all
          </button>
        </>
      ) : (
        <>
          <p className="text-base font-semibold text-text">No videos yet</p>
          <p className="mt-1 text-sm text-muted">
            Paste links above to build your grid.
          </p>
        </>
      )}
    </div>
  );
}