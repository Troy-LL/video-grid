interface CardRemoveButtonProps {
  onRemove: () => void;
  label: string;
}

export function CardRemoveButton({ onRemove, label }: CardRemoveButtonProps) {
  return (
    <button
      type="button"
      className="focus-ring card-remove touch-visible absolute top-2 left-2 z-10 flex h-7 w-7 items-center justify-center rounded-input bg-black/55 text-sm font-semibold text-white opacity-0 transition-opacity duration-150 ease-[cubic-bezier(0.2,0,0,1)] group-hover:opacity-100 group-focus-within:opacity-100"
      aria-label={`Remove ${label}`}
      onClick={(event) => {
        event.stopPropagation();
        onRemove();
      }}
    >
      ×
    </button>
  );
}