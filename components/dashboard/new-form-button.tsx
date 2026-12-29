"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAction } from "@/hooks/use-action";
import { api } from "@/lib/api";
import { DEFAULT_DURATION } from "@/lib/durations";

type Props = { templateId?: string; defaultTitle?: string; label?: string };

export function NewFormButton({ templateId, defaultTitle = "", label }: Props) {
  const router = useRouter();
  const { busy, run } = useAction();
  const [title, setTitle] = useState(defaultTitle);
  const [duration, setDuration] = useState(DEFAULT_DURATION);

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    run(async () => {
      const { data } = await api.post("/forms", { title, duration, templateId });
      router.push(`/forms/${data.slug}/edit`);
    });
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={templateId ? "outline" : "default"}>
          {!templateId && <Plus aria-hidden />}
          {label ?? "Create form"}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create a form</DialogTitle>
          <DialogDescription>
            The link timer starts when you publish.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Form name</Label>
            <Input
              id="title"
              value={title}
              maxLength={120}
              placeholder="Customer feedback"
              required
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>
          <DurationSelect value={duration} onChange={setDuration} />
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Creating..." : "Create form"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
