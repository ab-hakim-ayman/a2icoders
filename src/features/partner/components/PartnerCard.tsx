"use client";

import Image from "next/image";
import { Link } from "@/shared/i18n";
import { ChevronRight, Globe, Handshake } from "lucide-react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import I18n from "@/shared/components/I18n";
import { Partner } from "../types/partner.types";

export interface PartnerCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  partner: Partner;
  logoAlt?: string;
  hide?: boolean;
}

function normalizeWebsite(url: string | null | undefined) {
  if (!url) return null;
  return url.startsWith("http://") || url.startsWith("https://") ? url : "https://" + url;
}

export function PartnerCard({
  partner,
  logoAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: PartnerCardProps) {
  if (hide) return null;
  const website = normalizeWebsite(partner.website);

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. হেডার, লোগো ও পার্টনার টাইপ */}
      <div className="mb-2 flex min-w-0 flex-col">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="border-border bg-muted/40 relative flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border p-1 shadow-2xs">
            {partner.logo ? (
              <Image
                src={partner.logo}
                alt={logoAlt || partner.title}
                fill
                unoptimized
                className="rounded-md object-contain p-1.5 transition duration-500 group-hover:scale-110"
              />
            ) : (
              <Handshake className="text-muted-foreground/60 h-7 w-7" />
            )}
          </div>

          <span className="border-border bg-muted/60 text-muted-foreground shrink-0 rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wider uppercase">
            {partner.type}
          </span>
        </div>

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
            href={`/partners/${partner.id}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {partner.title}
          </Link>
        </h3>
      </div>

      {/* 🟢 ২. ডেসক্রিপশন (flex-1 স্পেস লক) */}
      <div className="mb-3 flex-1">
        {partner.shortDesc ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {partner.shortDesc}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৩. ওয়েবসাইট লিংক (যদি থাকে) */}
      {website && (
        <div className="relative z-20 mb-2">
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary inline-flex max-w-full items-center gap-1.5 text-xs font-medium transition-colors hover:underline"
          >
            <Globe className="text-primary h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{website.replace(/^https?:\/\//, "")}</span>
          </a>
        </div>
      )}

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex flex-wrap gap-1.5">
          {partner.status === "PUBLISHED" ? (
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
              <I18n>Active</I18n>
            </span>
          ) : (
            <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500">
              <I18n>Inactive</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/partners/${partner.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
        >
          <I18n>View details</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
