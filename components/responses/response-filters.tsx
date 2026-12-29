"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const DAY = 24 * 60 * 60 * 1000;

const PERIODS = [
  { label: "All time", ms: 0 },
  { label: "Last 24 hours", ms: DAY },
  { label: "Last 7 days", ms: 7 * DAY },
  { label: "Last 30 days", ms: 30 * DAY },
];

type Props = {
  search: string;
  onSearch: (search: string) => void;
  onSince: (since: number) => void;
  children: React.ReactNode;
};

export function ResponseFilters({ search, onSearch, onSince, children }: Props) {
  const [period, setPeriod] = useState(0);

  function changePeriod(ms: number) {
    setPeriod(ms);
    onSince(ms && Date.now() - ms);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        type="search"
        aria-label="Search answers"
        placeholder="Search answers"
        className="sm:max-w-xs"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <NativeSelect
        aria-label="Time period"
        className="w-full sm:w-44"
        value={period}
        onChange={(event) => changePeriod(Number(event.target.value))}
      >
        {PERIODS.map(({ label, ms }) => (
          <NativeSelectOption key={ms} value={ms}>
            {label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {children}
    </div>
  );
}
