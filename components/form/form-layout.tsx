import { FormShades } from "@/components/form/form-shades";
import { getThemeColor } from "@/lib/themes";

type Props = {
  color: string;
  intro: React.ReactNode;
  children: React.ReactNode;
};

export function FormLayout({ color, intro, children }: Props) {
  const style = { "--form-color": getThemeColor(color) } as React.CSSProperties;

  return (
    <div
      style={style}
      className="form-theme flex flex-1 flex-col items-center bg-(--form-page) px-3 py-4 sm:px-6 sm:py-12"
    >
      <main className="w-full max-w-2xl overflow-hidden rounded-2xl bg-card shadow-lg">
        <header className="relative overflow-hidden bg-linear-to-br from-(--form-color) to-(--form-dark) text-white">
          <FormShades />
          <div className="relative px-5 py-8 sm:px-10 sm:py-10">{intro}</div>
        </header>
        <div className="px-5 py-8 sm:px-10 sm:py-10">{children}</div>
      </main>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Made with <span className="font-medium text-foreground">FormNest</span>
      </p>
    </div>
  );
}
