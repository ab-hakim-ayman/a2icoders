"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { Badge } from "@/components/ui/badge";
import { CardEngineProps } from "./card-engine.types";

export function CardEngine<T extends Record<string, any>>({
  data,
  config,
  variant = "classic",
  layout = "vertical",
  size = "md",
  className,
}: CardEngineProps<T>) {
  if (!data) return null;

  const getNestedValue = (obj: any, path: string) => {
    if (!path) return undefined;
    return path.split(".").reduce((acc, part) => acc && acc[part], obj);
  };

  const title = config.getTitle
    ? config.getTitle(data)
    : getNestedValue(data, config.titleKey as string);
  const description = config.getDescription
    ? config.getDescription(data)
    : config.descriptionKey
      ? getNestedValue(data, config.descriptionKey as string)
      : "";

  const imageUrl = config.getImage
    ? config.getImage(data)
    : config.imageKey
      ? getNestedValue(data, config.imageKey as string)
      : config.cardImageKey
        ? getNestedValue(data, config.cardImageKey as string)
        : config.logoKey
          ? getNestedValue(data, config.logoKey as string)
          : config.iconKey
            ? getNestedValue(data, config.iconKey as string)
            : undefined;

  const resolvedHref = typeof config.href === "function" ? config.href(data) : config.href;
  const metaItems = config.getMetaItems ? config.getMetaItems(data) : [];
  const badges = config.getBadges ? config.getBadges(data) : [];

  const isHorizontal = layout === "horizontal";
  const isBanner = variant === "banner";

  const isLogoOrIcon =
    config.imageVariant === "logo" ||
    config.imageVariant === "icon" ||
    config.isLogo ||
    config.isIcon ||
    Boolean(config.logoKey) ||
    Boolean(config.iconKey);

  const resolvedAlignment = Boolean(config.iconKey || config.isIcon)
    ? config.iconAlignment || "start"
    : config.logoAlignment || "start";

  const alignmentClass = resolvedAlignment === "center" ? "justify-center" : "justify-start";

  const sizeClasses = {
    sm: "p-3.5 text-xs",
    md: "p-4 sm:p-5 text-sm",
    lg: "p-5 sm:p-6 text-base",
  }[size];

  return (
    <article
      className={cn(
        "group relative flex h-full w-full flex-col justify-between overflow-hidden border transition-all duration-300",
        sizeClasses,
        variant === "classic" &&
        "border-border/80 bg-card hover:border-border rounded-2xl shadow-xs hover:-translate-y-1 hover:shadow-md",
        variant === "glassmorphic" &&
        "border-border/80 bg-card/60 hover:bg-card/80 rounded-2xl shadow-xs backdrop-blur-md hover:-translate-y-1",
        variant === "brutalist" &&
        "border-border bg-background shadow-brutal hover:shadow-brutal-lg rounded-none border-2 hover:translate-y-[-2px]",
        variant === "gradient-glow" &&
        "border-border/80 from-card/90 to-muted/30 rounded-2xl bg-gradient-to-b shadow-xs hover:-translate-y-1 hover:shadow-sm",
        variant === "banner" && "border-border bg-foreground text-background rounded-2xl shadow-md",
        isHorizontal && "min-h-[220px] gap-6 md:flex-row md:items-center",
        className
      )}
    >
      {/* Render Media: Logo/Icon vs Cover Image */}
      {imageUrl && (
        isLogoOrIcon ? (
          <div className={cn("relative mb-4 flex w-full items-center", alignmentClass)}>
            <div className="bg-muted/30 border-border/60 relative h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border p-2.5 transition-colors group-hover:border-primary/40">
              <Image
                src={imageUrl}
                alt={title || ""}
                fill
                unoptimized
                className="object-contain p-1 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-muted",
              !isBanner && "-mx-4 -mt-4 mb-4 sm:-mx-5 sm:-mt-5",
              isBanner && "aspect-none absolute inset-0 z-0 h-full w-full rounded-none",
              isHorizontal && !isBanner && "mb-0 md:w-64 lg:w-72"
            )}
          >
            <Image
              src={imageUrl}
              alt={title || ""}
              fill
              unoptimized
              className={cn(
                "object-cover transition-transform duration-500 group-hover:scale-105",
                isBanner && "brightness-[0.35] group-hover:brightness-[0.25]"
              )}
            />
          </div>
        )
      )}

      {/* Card Content Body */}
      <div
        className={cn(
          "flex h-full min-w-0 flex-1 flex-col justify-between",
          isBanner && "relative z-10 pt-16"
        )}
      >
        <div className="space-y-2.5">
          {metaItems.length > 0 && (
            <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs select-none">
              {metaItems.map((meta, i) => (
                <span
                  key={i}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium",
                    isBanner ? "bg-black/40 text-white backdrop-blur-xs" : "bg-muted/80"
                  )}
                >
                  {meta.icon}
                  {meta.text}
                </span>
              ))}
            </div>
          )}

          <h3
            className={cn(
              "line-clamp-2 leading-snug font-bold tracking-tight",
              size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base",
              variant === "brutalist" && "text-foreground font-mono uppercase",
              isBanner ? "text-background drop-shadow-md" : "text-foreground"
            )}
          >
            <Link href={resolvedHref} className="hover:text-primary transition-colors">
              {title}
            </Link>
          </h3>

          <div className={cn(!isHorizontal && "flex-1")}>
            {description ? (
              <p
                className={cn(
                  "line-clamp-3 text-xs leading-relaxed sm:text-sm",
                  isBanner ? "text-foreground/90" : "text-muted-foreground"
                )}
              >
                {description}
              </p>
            ) : (
              <p className="text-muted-foreground/50 text-xs leading-relaxed italic sm:text-sm">
                <I18n>No description provided.</I18n>
              </p>
            )}
          </div>
        </div>

        {/* Footer Area */}
        <div
          className={cn(
            "relative z-10 mt-4 flex items-center justify-between gap-3 border-t pt-3",
            isBanner ? "border-white/10" : "border-border/60"
          )}
        >
          <div className="flex max-w-[70%] flex-wrap gap-1.5">
            {badges.map((b, i) =>
              b.href ? (
                <Link
                  key={i}
                  href={b.href}
                  className="border-border bg-muted/60 text-muted-foreground hover:border-primary/30 hover:text-primary rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all"
                >
                  #{b.label}
                </Link>
              ) : (
                <Badge key={i} variant="outline" className="text-[11px]">
                  {b.label}
                </Badge>
              )
            )}
          </div>

          <Link
            href={resolvedHref}
            className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-bold transition-colors"
          >
            <span>
              <I18n>{config.actionLabel || "View details"}</I18n>
            </span>
            <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}