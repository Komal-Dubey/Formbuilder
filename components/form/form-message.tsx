import type { LucideIcon } from "lucide-react";

type Props = { icon: LucideIcon; title: string; text: string };

export function FormMessage({ icon: Icon, title, text }: Props) {
  return (
    <div role="status">
      <Icon className="size-12 text-primary" strokeWidth={1.5} aria-hidden />
      <h2 className="mt-5 text-2xl font-semibold tracking-tight break-words">{title}</h2>
      <p className="mt-2 break-words whitespace-pre-line text-muted-foreground">{text}</p>
    </div>
  );
}
