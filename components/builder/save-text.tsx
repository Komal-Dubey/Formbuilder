import type { SaveStatus } from "@/hooks/use-autosave";

type Props = { status: SaveStatus; onRetry: () => void };

export function SaveText({ status, onRetry }: Props) {
  if (status === "error") {
    return (
      <button
        type="button"
        onClick={onRetry}
        className="text-sm font-medium text-destructive underline"
      >
        Not saved. Retry
      </button>
    );
  }

  return (
    <span role="status" className="text-sm text-muted-foreground">
      {status === "saving" ? "Saving..." : "Saved"}
    </span>
  );
}
