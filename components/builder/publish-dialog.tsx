"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ShareLink } from "@/components/builder/share-link";
import { DurationSelect } from "@/components/shared/duration-select";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import type { FormDetails } from "@/lib/types";

type Props = {
  form: FormDetails;
  hasChanges: boolean;
  save: () => Promise<boolean>;
  onUpdate: (form: FormDetails) => void;
};

export function PublishDialog({ form, hasChanges, save, onUpdate }: Props) {
  const { busy, run } = useAction();
  const [duration, setDuration] = useState(form.duration);
  const isLive = form.state === "live";
  const url = `/forms/${form.slug}/publish`;

  const publish = (newLink: boolean, message: string) =>
    run(async () => {
      if (!(await save())) {
        toast.error("Your changes are not saved yet. Try again.");
        return;
      }
      const { data } = await api.post<FormDetails>(url, { duration, newLink });
      onUpdate(data);
      toast.success(message);
    });

  const closeForm = () =>
    run(async () => {
      const { data } = await api.delete<FormDetails>(url);
      onUpdate(data);
      toast.success("Form closed");
    });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{isLive && !hasChanges ? "Share" : "Publish"}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isLive ? "Your form is live" : "Publish form"}</DialogTitle>
          <DialogDescription>
            {isLive
              ? "Anyone with this link can answer until it closes."
              : "You get a private link that stops working when the time is over."}
          </DialogDescription>
        </DialogHeader>

        {isLive && <ShareLink path={form.path} expiresAt={form.expiresAt!} />}
        {isLive && hasChanges && (
          <Button
            disabled={busy}
            onClick={() => publish(false, "Changes published")}
          >
            Publish changes
          </Button>
        )}

        <div className={isLive ? "space-y-3 border-t pt-4" : "space-y-4"}>
          <DurationSelect value={duration} onChange={setDuration} />
          {isLive ? (
            <>
              <p className="text-muted-foreground">
                A new link publishes the latest version and stops the old link.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  disabled={busy}
                  onClick={() => publish(true, "New link created")}
                >
                  Create new link
                </Button>
                <Button variant="destructive" disabled={busy} onClick={closeForm}>
                  Close form
                </Button>
              </div>
            </>
          ) : (
            <Button
              className="w-full"
              disabled={busy}
              onClick={() => publish(true, "Form published")}
            >
              {busy ? "Publishing..." : "Publish form"}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
