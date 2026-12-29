const HOUR = 60 * 60 * 1000;

export const DURATIONS = [
  { id: "1h", label: "1 hour", ms: HOUR },
  { id: "6h", label: "6 hours", ms: 6 * HOUR },
  { id: "1d", label: "1 day", ms: 24 * HOUR },
  { id: "3d", label: "3 days", ms: 3 * 24 * HOUR },
  { id: "7d", label: "7 days", ms: 7 * 24 * HOUR },
  { id: "30d", label: "30 days", ms: 30 * 24 * HOUR },
];

export const DEFAULT_DURATION = "1d";

export function getDuration(id: unknown) {
  return (
    DURATIONS.find((duration) => duration.id === id) ??
    DURATIONS.find((duration) => duration.id === DEFAULT_DURATION)!
  );
}
