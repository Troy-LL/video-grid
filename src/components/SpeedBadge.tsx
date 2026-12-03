interface SpeedBadgeProps {
  visible: boolean;
}

export function SpeedBadge({ visible }: SpeedBadgeProps) {
  return (
    <span
      className={`motion-fade pointer-events-none absolute top-2 right-2 rounded-pill bg-black/55 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-[4px] ${visible ? 'opacity-100' : 'opacity-0'}`}
      aria-hidden="true"
    >
      2x
    </span>
  );
}