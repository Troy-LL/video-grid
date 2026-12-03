interface CardRemoveButtonProps {
  onRemove: () => void;
  label: string;
}

export function CardRemoveButton({ onRemove, label }: CardRemoveButtonProps) {
  return (
    <button
      type="button"
      className="pressable focus-ring touch-visible absolute top-2 left-2 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-input bg-black/45 text-sm font-semibold text-white opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 group-focus-within:opacity-100 [@media(pointer:coarse)]:opacity-100"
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