import type { ResponseStatus } from "@/lib/types";

export const STATUSES: { id: ResponseStatus; label: string; className: string }[] = [
  {
    id: "new",
    label: "New",
    className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300",
  },
  {
    id: "reviewed",
    label: "Reviewed",
    className: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  },
  {
    id: "shortlisted",
    label: "Shortlisted",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  },
  {
    id: "rejected",
    label: "Rejected",
    className: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
  },
];

export function getStatus(id: ResponseStatus) {
  return STATUSES.find((status) => status.id === id) ?? STATUSES[0];
}
