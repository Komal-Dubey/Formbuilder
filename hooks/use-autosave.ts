import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import type { FormContent } from "@/lib/types";

const DELAY = 700;

export type SaveStatus = "saved" | "saving" | "error";

export function useAutosave(slug: string, content: FormContent) {
  const [status, setStatus] = useState<SaveStatus>("saved");
  const saved = useRef(content);
  const latest = useRef(content);
  const queue = useRef(Promise.resolve(true));

  // Saves run one after another, so an old save never overwrites a new one
  const save = useCallback(() => {
    queue.current = queue.current.then(async () => {
      const next = latest.current;
      if (next === saved.current) return true;

      setStatus("saving");
      try {
        await api.patch(`/forms/${slug}`, next);
        saved.current = next;
        setStatus("saved");
        return true;
      } catch {
        setStatus("error");
        return false;
      }
    });
    return queue.current;
  }, [slug]);

  useEffect(() => {
    latest.current = content;
    const timer = setTimeout(save, DELAY);
    return () => clearTimeout(timer);
  }, [content, save]);

  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (latest.current !== saved.current) event.preventDefault();
    }
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("beforeunload", warn);
      save();
    };
  }, [save]);

  return { status, save };
}
