interface DurationChipProps {
  label: string;
}

export function DurationChip({ label }: DurationChipProps) {
  if (!label) {
    return null;
  }
  return (
    <span className="pointer-events-none absolute right-2 bottom-2 rounded-pill bg-black/55 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-[4px]">
      {label}
    </span>
  );
}