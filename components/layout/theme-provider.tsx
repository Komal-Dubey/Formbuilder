"use client";

import { usePathname } from "next/navigation";
import { ThemeProvider as NextThemeProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const isInsideApp = /^\/(admin|dashboard|forms|responses|templates)/.test(usePathname());

  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="light"
      forcedTheme={isInsideApp ? undefined : "light"}
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}
