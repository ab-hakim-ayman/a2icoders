"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import { Skeleton } from "@/components/ui/skeleton";
import { CloudUpload } from "lucide-react";

const loaderVariants = cva("transition-all duration-300 select-none ease-in-out", {
  variants: {
    mode: {
      skeleton: "w-full grid gap-4 sm:gap-6",
      text: "w-full space-y-2.5",
      topbar: "fixed top-0 left-0 right-0 z-100 h-1 w-full bg-muted/20 overflow-hidden",
      fullscreen:
        "flex min-h-[calc(100vh-120px)] w-full flex-col items-center justify-center bg-background/60 backdrop-blur-md animate-in fade-in duration-300",
      button:
        "inline-flex items-center justify-center gap-2 font-semibold text-current pointer-events-none",
      overlay:
        "absolute inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-xs rounded-inherit animate-in fade-in duration-200",
      streaming:
        "inline-flex h-4 w-1.5 translate-y-0.5 bg-primary rounded-xs opacity-0 animate-[loader-blink_0.8s_steps(2,start)_infinite]",
      upload:
        "flex flex-col items-center justify-center p-6 border border-dashed border-border/80 bg-muted/10 rounded-2xl gap-3",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: {
    mode: "skeleton",
    size: "md",
  },
});

export interface LoaderProps
  extends React.HTMLAttributes<HTMLDivElement>,
  VariantProps<typeof loaderVariants> {
  message?: string;
  itemsCount?: number;
  progress?: number;
}

export function Loader({
  mode = "skeleton",
  size = "md",
  message,
  itemsCount = 3,
  progress,
  className,
  children,
  ...props
}: LoaderProps) {
  // Skeleton Grid Layout
  if (mode === "skeleton") {
    const gridCols =
      size === "sm"
        ? "grid-cols-1 sm:grid-cols-2"
        : size === "lg"
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

    return (
      <div className={cn(loaderVariants({ mode, size }), gridCols, className)} {...props}>
        {Array.from({ length: itemsCount }).map((_, i) => (
          <div
            key={i}
            className="group relative border border-border/60 bg-card/40 space-y-4 overflow-hidden rounded-xl p-5 shadow-2xs"
          >
            {/* Vercel Metallic Shimmer Light Effect */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
            <Skeleton
              className={cn(
                "bg-muted/60 w-full rounded-lg",
                size === "sm" ? "h-32" : size === "lg" ? "h-48" : "h-40"
              )}
            />
            <div className="space-y-2">
              <Skeleton className="bg-muted/80 h-4 w-3/4 rounded-md" />
              <Skeleton className="bg-muted/50 h-3.5 w-full rounded-md" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Text Lines Skeleton
  if (mode === "text") {
    const lineHeights = size === "sm" ? "h-2.5" : size === "lg" ? "h-4" : "h-3.5";

    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        {Array.from({ length: itemsCount }).map((_, i) => {
          const widthClass = i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-[90%]" : "w-[70%]";
          return (
            <div key={i} className="relative w-full overflow-hidden rounded-md">
              <Skeleton className={cn("bg-muted/60 rounded-sm", lineHeights, widthClass)} />
            </div>
          );
        })}
      </div>
    );
  }

  // Laser Sweep Top Bar (Vercel Style)
  if (mode === "topbar") {
    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div
          className="bg-primary h-full rounded-r-full shadow-xs"
          style={{
            animation: "laser-sweep 1.8s cubic-bezier(0.65, 0.05, 0.36, 1) infinite",
            width: "100%",
          }}
        />
        <style dangerouslySetInnerHTML={{
          __html: `@keyframes laser-sweep { 0% { transform: translateX(-100%) scaleX(0.2); } 50% { transform: translateX(-20%) scaleX(0.8); } 100% { transform: translateX(100%) scaleX(0.2); } }`
        }} />
      </div>
    );
  }

  // Fullscreen Loading View
  if (mode === "fullscreen") {
    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/80 bg-card/80 shadow-xs backdrop-blur-md">
            <Spinner className="h-6 w-6 text-primary stroke-[2.5]" />
          </div>
          {message && (
            <p className="text-xs font-medium text-muted-foreground bg-muted/40 border border-border/60 rounded-full px-3.5 py-1">
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Button Loading State
  if (mode === "button") {
    return (
      <span className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <Spinner className="h-3.5 w-3.5 stroke-[3] text-current" />
        {children || <span>{message ?? "Processing..."}</span>}
      </span>
    );
  }

  // Overlay Container Loader
  if (mode === "overlay") {
    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="flex flex-col items-center gap-2">
          <Spinner className="h-6 w-6 text-primary stroke-[2.5]" />
          {message && <span className="text-muted-foreground text-xs font-medium">{message}</span>}
        </div>
      </div>
    );
  }

  // Upload Box Progress
  if (mode === "upload") {
    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary animate-pulse">
          <CloudUpload className="h-5 w-5" />
        </div>
        <div className="w-full max-w-[200px] space-y-1.5 text-center">
          <p className="text-foreground text-xs font-semibold">{message ?? "Uploading..."}</p>
          {progress !== undefined && (
            <div className="bg-muted relative h-1.5 w-full overflow-hidden rounded-full">
              <div
                className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
              />
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}