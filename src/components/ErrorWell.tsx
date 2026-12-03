import { AlertIcon } from './icons';

interface ErrorWellProps {
  title?: string;
  detail?: string;
}

export function ErrorWell({
  title = "Can't play this link",
  detail,
}: ErrorWellProps) {
  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-track px-4 text-center">
      <AlertIcon className="text-danger" />
      <p className="text-sm font-semibold text-muted">{title}</p>
      {detail ? <p className="text-xs text-muted">{detail}</p> : null}
    </div>
  );
}