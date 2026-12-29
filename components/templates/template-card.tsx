import { NewFormButton } from "@/components/dashboard/new-form-button";
import type { Template } from "@/lib/templates";
import { getThemeColor } from "@/lib/themes";

export function TemplateCard({ template }: { template: Template }) {
  const { id, icon: Icon, title, description, theme, fields } = template;

  return (
    <li className="flex flex-col overflow-hidden rounded-xl border bg-card">
      <div
        className="flex h-28 items-center justify-center text-white"
        style={{ backgroundColor: getThemeColor(theme.color ?? "indigo") }}
      >
        <Icon className="size-12" strokeWidth={1.5} aria-hidden />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        <p className="mt-3 mb-4 text-sm">{fields.length} questions</p>
        <div className="mt-auto">
          <NewFormButton templateId={id} defaultTitle={title} label="Use template" />
        </div>
      </div>
    </li>
  );
}
