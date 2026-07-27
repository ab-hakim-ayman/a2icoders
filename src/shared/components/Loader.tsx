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
      skeleton: "w-full grid gap-6",

      text: "w-full space-y-3",

      topbar: "fixed top-0 left-0 right-0 z-100 w-full bg-muted/30 overflow-hidden",

      fullscreen:
        "flex min-h-[calc(100vh-120px)] w-full flex-col items-center justify-center bg-background/60 backdrop-blur-md animate-in fade-in duration-500",

      button:
        "inline-flex items-center justify-center gap-2 font-semibold text-current pointer-events-none",

      overlay:
        "absolute inset-0 z-50 flex items-center justify-center bg-background/50 backdrop-blur-xs rounded-inherit animate-in fade-in duration-200",

      streaming:
        "inline-flex h-4 w-1.5 translate-y-0.5 bg-primary rounded-xs opacity-0 animate-[loader-blink_0.8s_steps(2,start)_infinite]",

      upload:
        "flex flex-col items-center justify-center p-6 border border-dashed border-border bg-muted/20 rounded-xl gap-3",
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
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof loaderVariants> {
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
  const injectShimmerStyle = () => (
    <style
      dangerouslySetInnerHTML={{
        __html: `@keyframes loader-shimmer { 100% { transform: translateX(100%); } }`,
      }}
    />
  );

  if (mode === "skeleton") {
    const gridCols =
      size === "sm"
        ? "grid-cols-1 sm:grid-cols-2"
        : size === "lg"
          ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 5xl:grid-cols-6";

    return (
      <div className={cn(loaderVariants({ mode, size }), gridCols, className)} {...props}>
        {Array.from({ length: itemsCount }).map((_, i) => (
          <div
            key={i}
            className="group border-border bg-card/40 shadow-3xs relative space-y-4 overflow-hidden rounded-none sm:rounded-lg border p-6"
          >
            <div className="pointer-events-none absolute inset-0 -translate-x-full animate-[loader-shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent dark:via-zinc-800/15" />
            <Skeleton
              className={cn(
                "bg-muted/50 w-full rounded-xl",
                size === "sm" ? "h-36" : size === "lg" ? "h-56" : "h-44"
              )}
            />
            <div className="space-y-2.5">
              <Skeleton className="bg-muted/70 h-4 w-2/3 rounded-md" />
              <Skeleton className="bg-muted/40 h-3.5 w-full rounded-md" />
            </div>
          </div>
        ))}
        {injectShimmerStyle()}
      </div>
    );
  }

  if (mode === "text") {
    const lineHeights = size === "sm" ? "h-3" : size === "lg" ? "h-5" : "h-4";

    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        {Array.from({ length: itemsCount }).map((_, i) => {
          const widthClass = i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-[92%]" : "w-[75%]";
          return (
            <div key={i} className="relative w-full overflow-hidden rounded-md">
              <div className="pointer-events-none absolute inset-0 -translate-x-full animate-[loader-shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent dark:via-zinc-700/10" />
              <Skeleton className={cn("bg-muted/50 rounded-sm", lineHeights, widthClass)} />
            </div>
          );
        })}
        {injectShimmerStyle()}
      </div>
    );
  }

  if (mode === "topbar") {
    const barHeight = size === "sm" ? "h-0.5" : size === "lg" ? "h-1.5" : "h-1";
    return (
      <div className={cn(loaderVariants({ mode, size }), barHeight, className)} {...props}>
        <div
          className="bg-primary shadow-brand h-full rounded-r-full"
          style={{
            animation: "loader-laser-sweep 2s cubic-bezier(0.65, 0.05, 0.36, 1) infinite",
            width: "100%",
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `@keyframes loader-laser-sweep { 0% { transform: translateX(-100%) scaleX(0.1); } 50% { transform: translateX(-30%) scaleX(0.7); } 100% { transform: translateX(100%) scaleX(0.1); } }`,
          }}
        />
      </div>
    );
  }

  if (mode === "fullscreen") {
    const spinnerClasses = size === "sm" ? "h-6 w-6" : size === "lg" ? "h-12 w-12" : "h-8 w-8";
    const textSize = size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="animate-in zoom-in-95 flex scale-95 flex-col items-center justify-center gap-6 duration-300 ease-out">
          <div className="bg-card/30 border-border relative rounded-full border p-4 shadow-xs backdrop-blur-xs">
            <Spinner className={cn("text-primary stroke-[2.5]", spinnerClasses)} />
          </div>
          {message && (
            <p
              className={cn(
                "text-muted-foreground/90 bg-card/60 border-border shadow-3xs rounded-full border px-4 py-2 font-medium tracking-tight antialiased",
                textSize
              )}
            >
              <span className="bg-primary/80 mr-2 inline-block h-1.5 w-1.5 animate-ping rounded-full" />
              {message}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (mode === "button") {
    return (
      <span className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <Spinner className="h-4 w-4 stroke-[3] text-current" />
        {children || <span>{message ?? "Processing..."}</span>}
      </span>
    );
  }

  if (mode === "overlay") {
    const overlaySpinnerClasses =
      size === "sm" ? "h-5 w-5" : size === "lg" ? "h-10 w-10" : "h-7 w-7";
    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="flex flex-col items-center gap-2">
          <Spinner className={cn("text-primary stroke-[2.5]", overlaySpinnerClasses)} />
          {message && <span className="text-muted-foreground text-xs font-medium">{message}</span>}
        </div>
      </div>
    );
  }

  if (mode === "streaming") {
    return (
      <>
        <span className={cn(loaderVariants({ mode, size }), className)} {...props} />
        <style
          dangerouslySetInnerHTML={{
            __html: `@keyframes loader-blink { from, to { opacity: 0 } 50% { opacity: 1 } }`,
          }}
        />
      </>
    );
  }

  if (mode === "upload") {
    const iconSize = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-8 w-8" : "h-6 w-6";

    return (
      <div className={cn(loaderVariants({ mode, size }), className)} {...props}>
        <div className="bg-primary/10 border-primary/20 text-primary relative flex animate-bounce items-center justify-center rounded-full border p-4">
          <CloudUpload className={iconSize} />
        </div>
        <div className="w-full max-w-[200px] space-y-1 text-center">
          <p className="text-foreground text-xs font-semibold">{message ?? "Uploading..."}</p>
          {progress !== undefined && (
            <div className="bg-muted relative mt-1 h-1.5 w-full overflow-hidden rounded-full">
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
