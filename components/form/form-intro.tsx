import { Clock } from "lucide-react";
import { TimeText } from "@/components/shared/time-text";

type Props = {
  title: string;
  description?: string;
  closesAt?: string | null;
  progress?: { answered: number; total: number };
};

export function FormIntro({ title, description, closesAt, progress }: Props) {
  return (
    <>
      <h1 className="text-2xl leading-tight font-semibold tracking-tight text-balance break-words sm:text-3xl">
        {title}
      </h1>
      {description && (
        <p className="mt-3 break-words whitespace-pre-line text-white/90">
          {description}
        </p>
      )}

      {progress && (
        <div className="mt-7">
          <p className="text-sm">
            <span className="text-xl font-semibold">{progress.answered}</span> of{" "}
            {progress.total} answered
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full rounded-full bg-white transition-[width] duration-300"
              style={{
                width: `${(progress.answered / Math.max(progress.total, 1)) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {closesAt && (
        <p className="mt-5 flex items-center gap-2 text-sm text-white/90">
          <Clock className="size-4" aria-hidden />
          <span>
            Closes <TimeText value={closesAt} ago />
          </span>
        </p>
      )}
    </>
  );
}
