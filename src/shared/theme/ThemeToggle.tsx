"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import { Moon, SunMedium } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

import { Toggle } from "@base-ui/react";

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function ThemeToggle() {
  const mounted = useMounted();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle theme"
        className="border-border bg-card text-muted-foreground/30 inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-xs"
        disabled
      >
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      </button>
    );
  }

  return (
    <Toggle
      pressed={isDark}
      onPressedChange={toggleTheme}
      aria-label="Toggle theme"
      className={cn(
        "group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 outline-none select-none",
        "border-border bg-card text-muted-foreground shadow-xs",
        "hover:border-primary/20 hover:text-foreground hover:-translate-y-0.5",

        isDark
          ? "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
          : "text-primary hover:bg-primary/10"
      )}
    >
      {isDark ? (
        <SunMedium className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </Toggle>
  );
}
