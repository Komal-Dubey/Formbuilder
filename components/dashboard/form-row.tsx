"use client";

import Link from "next/link";
import { FileText } from "lucide-react";
import { FormMenu } from "@/components/dashboard/form-menu";
import { StateBadge } from "@/components/shared/state-badge";
import { TimeText } from "@/components/shared/time-text";
import { Button } from "@/components/ui/button";
import { copyLink } from "@/lib/copy-link";
import type { FormSummary } from "@/lib/types";

export function FormRow({ form }: { form: FormSummary }) {
  const isDraft = form.state === "draft";
  const href = `/forms/${form.slug}/${isDraft ? "edit" : "responses"}`;

  return (
    <li className="flex items-center gap-3 py-3">
      <span className="hidden size-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary sm:flex">
        <FileText className="size-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Link href={href} className="truncate font-medium hover:text-primary">
            {form.title}
          </Link>
          <StateBadge state={form.state} />
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {form.responses} {form.responses === 1 ? "response" : "responses"}
          {" · "}
          {form.state === "live" ? "Closes " : "Updated "}
          <TimeText
            value={(form.state === "live" && form.expiresAt) || form.updatedAt}
            ago
          />
        </p>
      </div>
      {form.state === "live" && (
        <Button variant="outline" onClick={() => copyLink(form.path)}>
          Share
        </Button>
      )}
      <FormMenu form={form} />
    </li>
  );
}
