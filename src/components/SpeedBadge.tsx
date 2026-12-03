interface SpeedBadgeProps {
  visible: boolean;
}

export function SpeedBadge({ visible }: SpeedBadgeProps) {
  return (
    <span
      className={`motion-badge absolute top-2 right-2 rounded-pill bg-black/60 px-2 py-0.5 font-mono text-xs font-semibold text-white backdrop-blur-[4px] ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      aria-hidden="true"
    >
      2x
    </span>
  );
}