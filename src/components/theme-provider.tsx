"use client";

import * as React from "react";
import { useStore } from "@/lib/store";

type Theme = "light" | "dark" | "system";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useStore((s) => s.settings.theme);

  React.useEffect(() => {
    const root = document.documentElement;
    const apply = (mode: "light" | "dark") => {
      if (mode === "dark") root.classList.add("dark");
      else root.classList.remove("dark");
    };
    if (theme === "system") {
      const m = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      apply(m);
      const listener = (e: MediaQueryListEvent) => apply(e.matches ? "dark" : "light");
      window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", listener);
      return () => window.matchMedia("(prefers-color-scheme: dark)").removeEventListener("change", listener);
    } else {
      apply(theme);
    }
  }, [theme]);

  return <>{children}</>;
}

export function useTheme() {
  const theme = useStore((s) => s.settings.theme);
  const updateSettings = useStore((s) => s.updateSettings);
  return {
    theme,
    setTheme: (t: Theme) => updateSettings({ theme: t }),
  };
}
