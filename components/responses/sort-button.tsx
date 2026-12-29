import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

type Props = {
  label: string;
  direction: "asc" | "desc" | null;
  onClick: () => void;
};

export function SortButton({ label, direction, onClick }: Props) {
  const Icon =
    direction === null ? ArrowUpDown : direction === "asc" ? ArrowUp : ArrowDown;

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 max-w-56 items-center gap-1.5 rounded-md outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="truncate">{label}</span>
      <Icon className="size-3.5 shrink-0" aria-hidden />
    </button>
  );
}
