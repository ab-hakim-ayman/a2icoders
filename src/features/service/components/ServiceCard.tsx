"use client";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ChevronRight, Settings } from "lucide-react";

import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Service } from "../types/service.types";

interface ServiceCardProps {
  service: Service;
  description?: string;
  fallbackIcon?: LucideIcon;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  heroImageAlt?: string;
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
}: ServiceCardProps) {
  const isAdminView = !actionHref;
  const cardDescription = description || service.shortDesc;

  return (
    <article className="group border-border bg-card hover:border-border-strong hover:bg-muted/30 relative mx-auto flex min-h-[480px] w-full max-w-[310px] flex-col overflow-hidden rounded-none sm:rounded-lg border p-5 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-5">
        <div className="text-primary relative flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
          {isImageLike(service.icon) ? (
            <div className="relative h-full w-full">
              <Image
                src={service.icon || ""}
                alt={`${service.title} icon`}
                fill
                sizes="64px"
                unoptimized
                className="object-contain p-1 rounded-md"
              />
            </div>
          ) : service.icon ? (
            <span className="text-4xl leading-none font-bold">{service.icon}</span>
          ) : FallbackIcon ? (
            <FallbackIcon className="h-10 w-10" />
          ) : (
            <Settings className="h-10 w-10" />
          )}
        </div>

        <div className="mt-5 min-w-0">
          <h3 className="text-foreground line-clamp-2 text-lg leading-6 font-semibold">
            <Link
              href={detailHref || `/services/${service.slug}`}
              className="hover:text-primary before:absolute before:inset-0 before:content-['']"
            >
              {service.title}
            </Link>
          </h3>

          {isAdminView ? (
            <span className="bg-muted/30 text-muted-foreground mt-2 inline-block rounded-md px-2 py-0.5 text-xs">
              <I18n>Order:</I18n> {service.order}
            </span>
          ) : null}
        </div>
      </div>

      <div className="mb-5 min-h-[130px] flex-1">
        {cardDescription ? (
          <p className="text-foreground/90 line-clamp-5 text-sm leading-6">{cardDescription}</p>
        ) : (
          <p className="text-muted-foreground text-sm leading-6 italic">
            <I18n>No short description provided.</I18n>
          </p>
        )}
      </div>

      {service.heroImage ? (
        <div className="relative mb-5 h-40 overflow-hidden">
          <Image
            src={service.heroImage}
            alt={heroImageAlt || service.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105 rounded-md"
          />
        </div>
      ) : null}

      <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-2">
        {isAdminView ? (
          <>
            <div className="flex flex-wrap gap-2">
              {service.status === "PUBLISHED" ? (
                <span className="border-success/20 bg-success/10 text-success inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Published</I18n>
                </span>
              ) : (
                <span className="border-warning/20 bg-warning/10 text-warning inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Draft</I18n>
                </span>
              )}

              {service.status === "ARCHIVED" ? (
                <span className="border-border/50 bg-muted/30 text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold">
                  <I18n>Archived</I18n>
                </span>
              ) : null}
            </div>

            <Link
              href={`/admin/services/${service.id}/edit`}
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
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
              className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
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
