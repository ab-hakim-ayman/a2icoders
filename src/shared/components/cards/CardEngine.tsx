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

    // Resolve Values
    const title = config.getTitle ? config.getTitle(data) : getNestedValue(data, config.titleKey as string);
    const description = config.getDescription
        ? config.getDescription(data)
        : config.descriptionKey
            ? getNestedValue(data, config.descriptionKey as string)
            : "";
    const imageUrl = config.getImage
        ? config.getImage(data)
        : config.imageKey
            ? getNestedValue(data, config.imageKey as string)
            : undefined;

    const resolvedHref = typeof config.href === "function" ? config.href(data) : config.href;
    const metaItems = config.getMetaItems ? config.getMetaItems(data) : [];
    const badges = config.getBadges ? config.getBadges(data) : [];

    const isHorizontal = layout === "horizontal";
    const isBrutalist = variant === "brutalist";
    const isBanner = variant === "banner";

    const sizeClasses = {
        sm: "p-4 text-xs",
        md: "p-6 text-sm",
        lg: "p-6 text-base",
    }[size];

    return (
        <article
            className={cn(
                "group relative flex h-full w-full flex-col justify-between overflow-hidden border transition-all duration-300",
                sizeClasses,
                variant === "classic" &&
                "rounded-xl border-border bg-card shadow-xs hover:-translate-y-1 hover:border-border-strong hover:shadow-md",
                variant === "glassmorphic" &&
                "rounded-xl border-border bg-card/40 backdrop-blur-md shadow-xs hover:-translate-y-1 hover:bg-card/60 shadow-lg",
                variant === "brutalist" &&
                "rounded-none border-3 border-border bg-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
                variant === "gradient-glow" &&
                "rounded-xl border-border bg-gradient-to-b from-card/90 to-muted/40 shadow-xs hover:-translate-y-1 hover:shadow-md",
                variant === "banner" && "rounded-xl border-border bg-foreground text-background shadow-md",
                isHorizontal && "md:flex-row md:items-center gap-6 min-h-[220px]",
                className
            )}
        >
            {/* 🟢 1. Media Image Container */}
            {imageUrl && (
                <div
                    className={cn(
                        "relative aspect-video shrink-0 overflow-hidden rounded-lg bg-muted/40",
                        isBanner && "absolute inset-0 z-0 h-full w-full rounded-none aspect-none",
                        isHorizontal && !isBanner && "mb-4 w-full md:mb-0 md:w-64 lg:w-72",
                        !isHorizontal && !isBanner && "mb-4 h-40 w-full",
                        isBrutalist && "rounded-none border-2 border-border"
                    )}
                >
                    <Image
                        src={imageUrl}
                        alt={title || ""}
                        fill
                        unoptimized
                        className={cn(
                            "object-cover transition duration-500 group-hover:scale-105",
                            isBanner && "brightness-[0.35] group-hover:brightness-[0.25]"
                        )}
                    />
                </div>
            )}

            {/* 🟢 2. Card Content Body */}
            <div className={cn("flex h-full min-w-0 flex-1 flex-col justify-between", isBanner && "relative z-10 pt-16")}>
                <div className="space-y-2.5">
                    {/* Metadata Row (Dates, Read Time, Metrics) */}
                    {metaItems.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground select-none">
                            {metaItems.map((meta, i) => (
                                <span
                                    key={i}
                                    className={cn(
                                        "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium",
                                        isBanner ? "bg-black/40 backdrop-blur-xs text-white" : "bg-muted/80"
                                    )}
                                >
                                    {meta.icon}
                                    {meta.text}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Title with Relative Overlay Link */}
                    <h3
                        className={cn(
                            "line-clamp-2 min-h-[2.75rem] font-bold tracking-tight leading-snug",
                            size === "sm" ? "text-sm" : size === "lg" ? "text-xl" : "text-base",
                            isBrutalist && "font-mono uppercase text-foreground",
                            isBanner ? "text-background drop-shadow-md" : "text-foreground"
                        )}
                    >
                        <Link
                            href={resolvedHref}
                            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
                        >
                            {title}
                        </Link>
                    </h3>

                    {/* Description */}
                    <div className={cn(!isHorizontal && "min-h-[50px] flex-1")}>
                        {description ? (
                            <p
                                className={cn(
                                    "line-clamp-3 text-xs sm:text-sm leading-relaxed",
                                    isBanner ? "text-foreground/90" : "text-muted-foreground"
                                )}
                            >
                                {description}
                            </p>
                        ) : (
                            <p className="text-xs sm:text-sm italic leading-relaxed text-muted-foreground/50">
                                <I18n>No description provided.</I18n>
                            </p>
                        )}
                    </div>
                </div>

                {/* 🟢 3. Footer Area */}
                <div
                    className={cn(
                        "relative z-10 mt-4 flex items-center justify-between gap-3 border-t pt-3",
                        isBanner ? "border-white/10" : "border-border"
                    )}
                >
                    {/* Categories / Tags Badges */}
                    <div className="flex max-w-[70%] flex-wrap gap-1.5">
                        {badges.map((b, i) =>
                            b.href ? (
                                <Link
                                    key={i}
                                    href={b.href}
                                    className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[11px] font-semibold text-muted-foreground hover:border-primary/30 hover:text-primary transition-all"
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

                    {/* Action Callout */}
                    <div className="flex shrink-0 items-center gap-1 text-xs font-bold text-primary group-hover:text-foreground transition-colors pointer-events-none">
                        <span>
                            <I18n>{config.actionLabel || "View details"}</I18n>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                </div>
            </div>
        </article>
    );
}