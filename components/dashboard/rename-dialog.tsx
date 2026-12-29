"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import type { FormSummary } from "@/lib/types";

type Props = { form: FormSummary; onClose: () => void };

export function RenameDialog({ form, onClose }: Props) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [title, setTitle] = useState(form.title);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    run(async () => {
      await api.patch(`/forms/${form.slug}`, { title });
      router.refresh();
      onClose();
    });
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename form</DialogTitle>
          <DialogDescription>
            {form.state === "live"
              ? "Publish again to show the new name on the live form."
              : "This is the name people see on the form."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            aria-label="Form name"
            value={title}
            maxLength={120}
            required
            onChange={(event) => setTitle(event.target.value)}
          />
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Saving..." : "Save name"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
