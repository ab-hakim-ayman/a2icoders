"use client";
import Image from "next/image";
import { Link } from "@/shared/i18n";
import { ChevronRight, Globe, Handshake } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { Partner } from "../types/partner.types";

interface PartnerCardProps {
  partner: Partner;
  logoAlt?: string;
}

function normalizeWebsite(url: string | null | undefined) {
  if (!url) return null;
  return url.startsWith("http://") || url.startsWith("https://") ? url : "https://" + url;
}

export function PartnerCard({ partner, logoAlt }: PartnerCardProps) {
  const website = normalizeWebsite(partner.website);

  return (
    <article className="group border-border bg-card ui-card-hover relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-none sm:rounded-lg border p-5 shadow-sm">
      <div className="mb-5 flex min-w-0 flex-col">
        <div className="mb-4 flex items-center justify-between">
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            {partner.logo ? (
              <Image
                src={partner.logo}
                alt={logoAlt || partner.title}
                fill
                unoptimized
                className="object-contain p-2 transition duration-500 group-hover:scale-105 rounded-md"
              />
            ) : (
              <Handshake className="text-muted-foreground h-8 w-8 opacity-50" />
            )}
          </div>

          <span className="border-border bg-muted/50 text-muted-foreground rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase">
            {partner.type}
          </span>
        </div>

        <h3 className="text-foreground line-clamp-2 text-lg leading-6 font-semibold">
          <Link
            href={`/partners/${partner.id}`}
            className="hover:text-primary before:absolute before:inset-0 before:content-['']"
          >
            {partner.title}
          </Link>
        </h3>
      </div>

      <div className="mb-5 min-h-[80px] flex-1">
        {partner.shortDesc ? (
          <p className="text-muted-foreground line-clamp-4 text-sm leading-6">
            {partner.shortDesc}
          </p>
        ) : (
          <p className="text-muted-foreground text-sm leading-6 italic">
            <I18n>No description provided.</I18n>
          </p>
        )}
      </div>

      {website && (
        <div className="relative z-10 mb-4">
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{website.replace(/^https?:\/\//, "")}</span>
          </a>
        </div>
      )}

      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <div className="flex flex-wrap gap-2">
          {partner.status === "PUBLISHED" ? (
            <span className="border-success/20 bg-success/10 text-success rounded-full border px-2.5 py-1 text-[10px] font-semibold">
              <I18n>Active</I18n>
            </span>
          ) : (
            <span className="border-warning/20 bg-warning/10 text-warning rounded-full border px-2.5 py-1 text-[10px] font-semibold">
              <I18n>Inactive</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/partners/${partner.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
        >
          <I18n>View details</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
