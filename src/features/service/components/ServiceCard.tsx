"use client";

import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Settings } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { Link } from "@/shared/i18n";
import { cardVariants } from "@/shared/components/card-variants";
import I18n from "@/shared/components/I18n";
import { Service } from "../types/service.types";

import { cn } from "@/lib/utils";

// 🎯 আইকন বক্সের সাইজ অ্যাডজাস্টমেন্ট
const iconBoxVariants = cva(
  "text-primary relative flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110",
  {
    variants: {
      size: {
        sm: "h-10 w-10",
        md: "h-14 w-14",
        lg: "h-16 w-16",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface ServiceCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  service: Service;
  description?: string;
  fallbackIcon?: LucideIcon;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  heroImageAlt?: string;
  hide?: boolean;
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function ServiceCard({
  service,
  description,
  fallbackIcon: FallbackIcon,
  detailHref,
  actionHref,
  actionLabel,
  heroImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: ServiceCardProps) {
  if (hide) return null;

  const isAdminView = !actionHref;
  const cardDescription = description || service.shortDesc;

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. আইকন ও হেডার */}
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className={cn(iconBoxVariants({ size }))}>
          {isImageLike(service.icon) ? (
            <div className="relative h-full w-full">
              <Image
                src={service.icon || ""}
                alt={`${service.title} icon`}
                fill
                sizes="(max-width: 768px) 48px, 64px"
                unoptimized
                className="rounded-md object-contain p-1"
              />
            </div>
          ) : service.icon ? (
            <span
              className={cn(
                "leading-none font-bold",
                size === "sm" ? "text-2xl" : size === "lg" ? "text-4xl" : "text-3xl"
              )}
            >
              {service.icon}
            </span>
          ) : FallbackIcon ? (
            <FallbackIcon
              className={cn(size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-9 w-9")}
            />
          ) : (
            <Settings
              className={cn(size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-9 w-9")}
            />
          )}
        </div>

        {isAdminView && (
          <span className="bg-muted/50 text-muted-foreground border-border shrink-0 rounded-md border px-2 py-1 text-xs font-medium">
            <I18n>Order:</I18n> {service.order}
          </span>
        )}
      </div>

      {/* 🟢 ২. টাইটেল */}
      <div className="mb-1">
        <h3
          className={cn(
            "text-foreground line-clamp-2 min-h-[3rem] leading-6 font-bold",
            size === "sm"
              ? "min-h-[2.5rem] text-sm"
              : size === "lg"
                ? "min-h-[3.5rem] text-lg"
                : "text-base"
          )}
        >
          <Link
            href={detailHref || `/services/${service.slug}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {service.title}
          </Link>
        </h3>
      </div>

      {/* 🟢 ৩. ডেসক্রিপশন (flex-1 পুরো ফাঁকা স্থান কাভার করে সমান হাইট রাখবে) */}
      <div className="mb-3 flex-1">
        {cardDescription ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {cardDescription}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No short description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৪. হিরো ইমেজ (যদি থাকে) */}
      {service.heroImage && (
        <div
          className={cn(
            "bg-muted/30 relative mb-3 w-full overflow-hidden rounded-lg",
            size === "sm" ? "h-28" : size === "lg" ? "h-44" : "h-36"
          )}
        >
          <Image
            src={service.heroImage}
            alt={heroImageAlt || service.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* 🟢 ৫. ফুটার */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        {isAdminView ? (
          <>
            <div className="flex flex-wrap gap-1.5">
              {service.status === "PUBLISHED" ? (
                <span className="inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
                  <I18n>Published</I18n>
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500">
                  <I18n>Draft</I18n>
                </span>
              )}

              {service.status === "ARCHIVED" && (
                <span className="border-border bg-muted/30 text-muted-foreground inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
                  <I18n>Archived</I18n>
                </span>
              )}
            </div>

            <Link
              href={`/admin/services/${service.id}/edit`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
            >
              <I18n>Manage</I18n>
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </>
        ) : (
          <>
            <div />
            <Link
              href={actionHref || `/services/${service.slug}`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
            >
              {actionLabel || "View details"}
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
