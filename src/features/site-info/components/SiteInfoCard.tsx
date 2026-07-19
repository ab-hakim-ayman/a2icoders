"use client";
import Image from "next/image";
import { Link } from "@/shared/i18n";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { SiteInfoRecord } from "../types/site-info.types";

interface SiteInfoCardProps {
  siteInfo: SiteInfoRecord;
}

export function SiteInfoCard({ siteInfo }: SiteInfoCardProps) {
  return (
    <article className="border-border bg-card ui-card-hover flex flex-col rounded-none sm:rounded-lg border p-5 shadow-sm">
      <div className="border-border mb-4 flex items-start gap-4 border-b pb-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          {siteInfo.logo ? (
            <Image
              src={siteInfo.logo}
              alt={siteInfo.siteTitle}
              fill
              unoptimized
              className="object-contain p-2 rounded-md"
            />
          ) : (
            <Building2 className="text-muted-foreground h-8 w-8 opacity-50" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-foreground truncate text-lg font-semibold">{siteInfo.siteTitle}</h3>
          <p className="text-primary mb-1 truncate text-sm font-medium">{siteInfo.companyTitle}</p>
          {siteInfo.tagline && (
            <p className="text-muted-foreground line-clamp-1 text-xs">{siteInfo.tagline}</p>
          )}
        </div>
      </div>

      <div className="mb-4 flex-1 space-y-3 text-sm">
        {siteInfo.email && (
          <div className="text-muted-foreground flex items-center gap-3">
            <Mail className="text-foreground h-4 w-4 shrink-0" />
            <a href={`mailto:${siteInfo.email}`} className="hover:text-primary truncate">
              {siteInfo.email}
            </a>
          </div>
        )}
        {siteInfo.phone && (
          <div className="text-muted-foreground flex items-center gap-3">
            <Phone className="text-foreground h-4 w-4 shrink-0" />
            <a href={`tel:${siteInfo.phone}`} className="hover:text-primary">
              {siteInfo.phone}
            </a>
          </div>
        )}
        {siteInfo.address && (
          <div className="text-muted-foreground flex items-start gap-3">
            <MapPin className="text-foreground mt-0.5 h-4 w-4 shrink-0" />
            <span className="line-clamp-2 leading-tight">{siteInfo.address}</span>
          </div>
        )}
      </div>

      <div className="border-border mt-auto flex items-center justify-between border-t pt-4">
        <span className="text-muted-foreground text-xs">
          <I18n>Updated:</I18n> <FormattedDate date={siteInfo.updatedAt} />
        </span>

        <Link
          href={"/admin/site-infos/" + siteInfo.id + "/edit"}
          className="text-primary text-xs font-medium hover:underline"
        >
          <I18n>Edit Info →</I18n>
        </Link>
      </div>
    </article>
  );
}
