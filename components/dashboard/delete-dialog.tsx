"use client";

import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import type { FormSummary } from "@/lib/types";

type Props = { form: FormSummary; onClose: () => void };

export function DeleteDialog({ form, onClose }: Props) {
  const router = useRouter();
  const { busy, run } = useAction();

  const deleteForm = () =>
    run(async () => {
      await api.delete(`/forms/${form.slug}`);
      router.refresh();
      onClose();
    });

  return (
    <AlertDialog open onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete “{form.title}”?</AlertDialogTitle>
          <AlertDialogDescription>
            The form and its {form.responses} responses will be deleted forever.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <Button variant="destructive" disabled={busy} onClick={deleteForm}>
            {busy ? "Deleting..." : "Delete form"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
