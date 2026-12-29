"use client";

import { useEffect, useRef } from "react";
import { FormFill } from "@/components/form/form-fill";
import { api } from "@/lib/api";
import type { FormContent } from "@/lib/types";

type Props = {
  slug: string;
  token: string;
  content: FormContent;
  closesAt: string | null;
};

function track(slug: string, token: string, event: "views" | "starts") {
  api.post(`/public/${slug}/track`, { token, event }).catch(() => {});
}

export function PublicForm({ slug, token, content, closesAt }: Props) {
  const viewed = useRef(false);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    track(slug, token, "views");
  }, [slug, token]);

  return (
    <FormFill
      content={content}
      closesAt={closesAt}
      onStart={() => track(slug, token, "starts")}
      onSubmit={async (answers) => {
        await api.post(`/public/${slug}`, { token, answers });
      }}
    />
  );
}
