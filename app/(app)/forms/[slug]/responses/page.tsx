import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { Funnel } from "@/components/responses/funnel";
import { ResponsesView } from "@/components/responses/responses-view";
import { PageHeader } from "@/components/shared/page-header";
import { StateBadge } from "@/components/shared/state-badge";
import { Button } from "@/components/ui/button";
import { getTitle } from "@/lib/content";
import { getMyForm, getState } from "@/lib/forms";
import { MAX_ROWS, getResponses } from "@/lib/responses";

export const metadata: Metadata = { title: "Responses" };

type Props = { params: Promise<{ slug: string }> };

export default async function ResponsesPage({ params }: Props) {
  const form = await getMyForm((await params).slug);
  if (!form) notFound();

  const { rows, total, fields } = await getResponses(form);
  const title = getTitle(form.draft);

  return (
    <div className="space-y-4">
      <PageHeader
        title={title}
        subtitle={
          <span className="flex items-center gap-2">
            <StateBadge state={getState(form)} />
            {total} {total === 1 ? "response" : "responses"}
            {total > MAX_ROWS && `, showing the latest ${MAX_ROWS}`}
          </span>
        }
      >
        <Button variant="outline" asChild>
          <Link href={`/forms/${form.slug}/edit`}>
            <Pencil aria-hidden />
            Edit form
          </Link>
        </Button>
      </PageHeader>

      <Funnel views={form.views} starts={form.starts} submits={total} />

      {total > 0 ? (
        <ResponsesView slug={form.slug} title={title} fields={fields} rows={rows} />
      ) : (
        <p className="rounded-xl border bg-card py-14 text-center text-muted-foreground">
          No responses yet. Share the form link to get your first one.
        </p>
      )}
    </div>
  );
}
