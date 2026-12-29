"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Settings2 } from "lucide-react";
import { toast } from "sonner";
import { BuilderHeader } from "@/components/builder/builder-header";
import { Canvas } from "@/components/builder/canvas";
import { DragArea } from "@/components/builder/drag-area";
import { FieldSettings } from "@/components/builder/field-settings";
import { FormSettings } from "@/components/builder/form-settings";
import { MobilePanel } from "@/components/builder/mobile-panel";
import { Palette } from "@/components/builder/palette";
import { PublishDialog } from "@/components/builder/publish-dialog";
import { FormFill } from "@/components/form/form-fill";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/use-action";
import { useAutosave } from "@/hooks/use-autosave";
import { useBuilder } from "@/hooks/use-builder";
import { api } from "@/lib/api";
import { isSameContent } from "@/lib/content";
import { getFieldType } from "@/lib/fields";
import type { FieldType, FormDetails } from "@/lib/types";

export function Builder({ initialForm }: { initialForm: FormDetails }) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const builder = useBuilder(initialForm.draft);
  const { content } = builder;
  const { status, save } = useAutosave(form.slug, content);

  const { run: renameLink } = useAction();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [panel, setPanel] = useState<"fields" | "settings" | null>(null);
  const [preview, setPreview] = useState(false);
  const selected = content.fields.find((field) => field.id === selectedId);

  function select(id: string | null) {
    setSelectedId(id);
    if (!window.matchMedia("(min-width: 1024px)").matches) setPanel("settings");
  }

  function addField(type: FieldType, overId?: string) {
    const index = content.fields.findIndex((field) => field.id === overId);
    setSelectedId(builder.addField(type, index === -1 ? undefined : index));
    setPanel(null);
  }

  const changeSlug = (name: string) =>
    renameLink(async () => {
      if (!(await save())) throw new Error("Draft is not saved");
      const { data } = await api.put<FormDetails>(`/forms/${form.slug}/link`, { name });
      setForm(data);
      window.history.replaceState(null, "", `/forms/${data.slug}/edit`);
      toast.success("Link name saved");
    });

  async function goBack() {
    if (await save()) router.push("/dashboard");
    else toast.error("Your changes are not saved yet. Try again.");
  }

  const settingsTitle = selected ? getFieldType(selected.type).name : "Form settings";
  const settings = selected ? (
    <FieldSettings
      key={selected.id}
      field={selected}
      fields={content.fields}
      onChange={(update) => builder.updateField(selected.id, update)}
    />
  ) : (
    <FormSettings
      content={content}
      slug={form.slug}
      onChange={builder.change}
      onSlugChange={changeSlug}
    />
  );

  return (
    <div className="flex h-dvh flex-col">
      <BuilderHeader
        builder={builder}
        state={form.state}
        status={status}
        preview={preview}
        onBack={goBack}
        onRetry={save}
        onPreview={() => setPreview(!preview)}
      >
        <PublishDialog
          form={form}
          hasChanges={!isSameContent(content, form.published)}
          save={save}
          onUpdate={setForm}
        />
      </BuilderHeader>

      {preview ? (
        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto">
          <FormFill
            content={content}
            onSubmit={async () => {
              toast.info("This is a preview, so nothing was saved");
            }}
          />
        </div>
      ) : (
        <DragArea onAdd={addField} onMove={builder.moveField}>
          <div className="grid min-h-0 flex-1 grid-rows-[1fr_auto] lg:grid-cols-[312px_1fr_320px] lg:grid-rows-1">
            <aside className="hidden overflow-y-auto border-r bg-card p-4 lg:block">
              <h2 className="mb-3 font-semibold">Fields</h2>
              <Palette onAdd={addField} />
            </aside>

            <main className="relative min-w-0 overflow-y-auto p-3 sm:p-6">
              <Canvas
                content={content}
                selectedId={selected?.id ?? null}
                onSelect={select}
                onDuplicate={(id) => setSelectedId(builder.duplicateField(id))}
                onRemove={builder.removeField}
              />
            </main>

            <aside className="hidden overflow-y-auto border-l bg-card p-4 lg:block">
              <h2 className="mb-4 font-semibold">{settingsTitle}</h2>
              {settings}
            </aside>

            <div className="flex gap-2 border-t bg-card p-3 lg:hidden">
              <Button className="h-11 flex-1" onClick={() => setPanel("fields")}>
                <Plus aria-hidden />
                Add field
              </Button>
              <Button
                variant="outline"
                className="h-11 flex-1"
                onClick={() => select(null)}
              >
                <Settings2 aria-hidden />
                Form settings
              </Button>
            </div>
          </div>
        </DragArea>
      )}

      <MobilePanel
        open={panel === "settings"}
        title={settingsTitle}
        description="Changes save on their own"
        onClose={() => setPanel(null)}
      >
        {settings}
      </MobilePanel>
      <MobilePanel
        open={panel === "fields"}
        title="Add a field"
        description="Tap one to add it to the end of your form"
        onClose={() => setPanel(null)}
      >
        <Palette onAdd={addField} />
      </MobilePanel>
    </div>
  );
}
