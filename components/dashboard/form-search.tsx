"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { FormList } from "@/components/dashboard/form-list";
import { Input } from "@/components/ui/input";
import type { FormSummary } from "@/lib/types";

export function FormSearch({ forms }: { forms: FormSummary[] }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const found = forms.filter((form) => form.title.toLowerCase().includes(query));

  return (
    <>
      <div className="relative mt-6 max-w-md">
        <Search
          className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <Input
          type="search"
          aria-label="Search forms"
          placeholder="Search forms"
          className="pl-9"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <section className="mt-4 rounded-xl border bg-card px-4 sm:px-5">
        <FormList
          forms={found}
          emptyText={
            query ? `No form matches “${search}”.` : "Create your first form to get started."
          }
        />
      </section>
    </>
  );
}
