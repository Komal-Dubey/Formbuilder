"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toSlug } from "@/lib/slug";

type Props = { slug: string; onSave: (slug: string) => void };

export function LinkName({ slug, onSave }: Props) {
  const [name, setName] = useState(slug);
  const clean = toSlug(name);

  return (
    <div className="space-y-2">
      <Label htmlFor="link-name">Link name</Label>
      <div className="flex gap-2">
        <Input
          id="link-name"
          value={name}
          maxLength={60}
          onChange={(event) => setName(event.target.value)}
        />
        <Button
          variant="outline"
          disabled={!clean || clean === slug}
          onClick={() => {
            setName(clean);
            onSave(clean);
          }}
        >
          Save
        </Button>
      </div>
      <p className="text-sm break-words text-muted-foreground">
        /f/{clean || slug}. Links you already shared stop working if you change this.
      </p>
    </div>
  );
}
