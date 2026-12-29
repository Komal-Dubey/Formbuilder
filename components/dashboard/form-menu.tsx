"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChartColumn, Copy, Ellipsis, Pencil, TextCursorInput, Trash2 } from "lucide-react";
import { DeleteDialog } from "@/components/dashboard/delete-dialog";
import { RenameDialog } from "@/components/dashboard/rename-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import type { FormSummary } from "@/lib/types";

export function FormMenu({ form }: { form: FormSummary }) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [dialog, setDialog] = useState<"rename" | "delete" | null>(null);
  const closeDialog = () => setDialog(null);

  const duplicate = () =>
    run(async () => {
      await api.post(`/forms/${form.slug}/duplicate`);
      router.refresh();
    });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            disabled={busy}
            aria-label={`More actions for ${form.title}`}
          >
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem asChild>
            <Link href={`/forms/${form.slug}/edit`}>
              <Pencil /> Edit
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href={`/forms/${form.slug}/responses`}>
              <ChartColumn /> Responses
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setDialog("rename")}>
            <TextCursorInput /> Rename
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={duplicate}>
            <Copy /> Duplicate
          </DropdownMenuItem>
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => setDialog("delete")}
          >
            <Trash2 /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {dialog === "rename" && <RenameDialog form={form} onClose={closeDialog} />}
      {dialog === "delete" && <DeleteDialog form={form} onClose={closeDialog} />}
    </>
  );
}
