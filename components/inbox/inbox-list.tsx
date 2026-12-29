"use client";

import { useState } from "react";
import Link from "next/link";
import { StatusFilter } from "@/components/responses/status-filter";
import { StatusSelect } from "@/components/responses/status-select";
import { TimeText } from "@/components/shared/time-text";
import type { InboxItem } from "@/lib/inbox";

export function InboxList({ items }: { items: InboxItem[] }) {
  const [status, setStatus] = useState("");
  const found = items.filter((item) => !status || item.status === status);

  return (
    <div className="mt-6 space-y-4">
      <StatusFilter value={status} onChange={setStatus} />
      <section className="rounded-xl border bg-card px-4 sm:px-5">
        {found.length === 0 && (
          <p className="py-14 text-center text-muted-foreground">
            No responses here yet.
          </p>
        )}
        <ul className="divide-y">
          {found.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center gap-3 py-4">
              <div className="min-w-0 flex-1 basis-60">
                <p className="truncate font-medium">{item.name}</p>
                <p className="truncate text-sm text-muted-foreground">{item.preview}</p>
                <p className="mt-1 text-sm">
                  <Link
                    href={`/forms/${item.slug}/responses`}
                    className="font-medium text-primary hover:underline"
                  >
                    {item.formTitle}
                  </Link>{" "}
                  <span className="text-muted-foreground">
                    <TimeText value={item.submittedAt} ago />
                  </span>
                </p>
              </div>
              <StatusSelect
                slug={item.slug}
                responseId={item.id}
                status={item.status}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
