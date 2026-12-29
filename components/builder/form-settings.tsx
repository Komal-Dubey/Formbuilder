import { DesignSettings } from "@/components/builder/design-settings";
import { LinkName } from "@/components/builder/link-name";
import { OptionSettings } from "@/components/builder/option-settings";
import { TextSetting } from "@/components/builder/text-setting";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { FormContent } from "@/lib/types";

type Props = {
  content: FormContent;
  slug: string;
  onChange: (update: Partial<FormContent>, key?: string) => void;
  onSlugChange: (slug: string) => void;
};

export function FormSettings({ content, slug, onChange, onSlugChange }: Props) {
  return (
    <Tabs defaultValue="design" className="gap-5">
      <TabsList className="h-10! w-full">
        <TabsTrigger value="design">Design</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      <TabsContent value="design" className="space-y-5">
        <TextSetting
          id="form-title"
          label="Form name"
          value={content.title}
          maxLength={120}
          onChange={(title) => onChange({ title }, "title")}
        />
        <TextSetting
          id="description"
          label="Description"
          value={content.description}
          maxLength={500}
          multiline
          onChange={(description) => onChange({ description }, "description")}
        />
        <DesignSettings
          theme={content.theme}
          onChange={(theme) => onChange({ theme })}
        />
      </TabsContent>

      <TabsContent value="settings" className="space-y-5">
        <LinkName key={slug} slug={slug} onSave={onSlugChange} />
        <OptionSettings
          options={content.options}
          onChange={(options, key) => onChange({ options }, key)}
        />
      </TabsContent>
    </Tabs>
  );
}
