import { ArrowLeft, Eye, Pencil, Redo2, Undo2 } from "lucide-react";
import { SaveText } from "@/components/builder/save-text";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { StateBadge } from "@/components/shared/state-badge";
import { Button } from "@/components/ui/button";
import type { SaveStatus } from "@/hooks/use-autosave";
import type { BuilderActions } from "@/hooks/use-builder";
import { getTitle } from "@/lib/content";
import type { FormState } from "@/lib/types";

type Props = {
  builder: BuilderActions;
  state: FormState;
  status: SaveStatus;
  preview: boolean;
  onBack: () => void;
  onRetry: () => void;
  onPreview: () => void;
  children: React.ReactNode;
};

export function BuilderHeader(props: Props) {
  const { builder, state, status, preview, children } = props;

  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b bg-card px-3 py-2.5 sm:px-4">
      <Button variant="ghost" size="icon" aria-label="Back" onClick={props.onBack}>
        <ArrowLeft />
      </Button>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h1 className="truncate font-semibold">{getTitle(builder.content)}</h1>
          <StateBadge state={state} />
        </div>
        <SaveText status={status} onRetry={props.onRetry} />
      </div>
      <div className="flex w-full items-center gap-1 sm:w-auto sm:gap-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Undo"
          disabled={!builder.canUndo || preview}
          onClick={builder.undo}
        >
          <Undo2 />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Redo"
          disabled={!builder.canRedo || preview}
          onClick={builder.redo}
        >
          <Redo2 />
        </Button>
        <ThemeToggle />
        <Button variant="outline" className="ml-auto" onClick={props.onPreview}>
          {preview ? <Pencil aria-hidden /> : <Eye aria-hidden />}
          {preview ? "Edit" : "Preview"}
        </Button>
        {children}
      </div>
    </header>
  );
}
