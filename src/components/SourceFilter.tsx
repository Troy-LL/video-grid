import { useRef, type KeyboardEvent } from 'react';
import type { FilterSource } from '../types';

const OPTIONS: { value: FilterSource; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'file', label: 'File' },
  { value: 'youtube', label: 'YouTube' },
];

interface SourceFilterProps {
  value: FilterSource;
  counts: Record<FilterSource, number>;
  onChange: (value: FilterSource) => void;
}

export function SourceFilter({ value, counts, onChange }: SourceFilterProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = OPTIONS.findIndex((option) => option.value === value);
    if (currentIndex < 0) {
      return;
    }

    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      nextIndex = (currentIndex + 1) % OPTIONS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      nextIndex = (currentIndex - 1 + OPTIONS.length) % OPTIONS.length;
    } else {
      return;
    }

    const next = OPTIONS[nextIndex];
    onChange(next.value);
    refs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="inline-flex max-w-full overflow-x-auto rounded-input bg-track p-0.5"
      role="radiogroup"
      aria-label="Filter by source"
      onKeyDown={handleKeyDown}
    >
      {OPTIONS.map((option, index) => {
        const selected = value === option.value;
        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            className={`pressable focus-ring min-h-11 rounded-[4px] px-3 py-1.5 text-sm tabular-nums transition-[background-color,color,font-weight] duration-150 ease-out ${selected ? 'border border-border/80 bg-surface font-semibold text-text' : 'border border-transparent bg-transparent font-normal text-muted'}`}
            onClick={() => onChange(option.value)}
          >
            {option.label} {counts[option.value]}
          </button>
        );
      })}
    </div>
  );
}