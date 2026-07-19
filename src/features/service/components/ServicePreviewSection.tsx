"use client";

import Image from "next/image";
import { ChevronRight, Sparkles } from "lucide-react";
import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { usePublishedServices } from "../hooks/useService";

function cleanExcerpt(input: string | null | undefined) {
  return (input || "")
    .replace(/<img\b[^>]*>/gi, "")
    .replace(/!\[[^\]]*]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|\/)[^)]+\)/gi, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/\b(?:https?:\/\/|www\.)[^\s<]+/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(input: string, maxLength: number) {
  if (input.length <= maxLength) return input;
  return `${input.slice(0, maxLength).trimEnd()}...`;
}

function isMediaUrl(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value.trim());
}

interface ServicePreviewSectionProps {
  limit?: number;
}

// 🔧 DEFAULT LIMIT FIXED: ডিফল্ট লিমিট ৪ করা হলো যাতে ১টি রো-এর ডাটা আসে
export function ServicePreviewSection({ limit = 4 }: ServicePreviewSectionProps) {
  const { data, isLoading, error } = usePublishedServices({
    page: 1,
    limit,
  });

  const services = [...(data?.data?.data || [])].sort((a, b) => a.order - b.order).slice(0, limit);

  if (isLoading) {
    return (
      <section className="bg-background relative isolate overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="bg-surface-elevated/50 h-10 w-56 animate-pulse rounded-none sm:rounded-lg" />

          {/* 🔧 SKELETON GRID FIXED: কলাম আর্কিটেকচার শুধুমাত্র ৪ কলামে লকড */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="w-full border-border bg-surface-elevated/50 h-[430px] animate-pulse rounded-none sm:rounded-xl border"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || services.length === 0) return null;

  return (
    <section className="bg-background relative isolate overflow-hidden py-14 sm:py-20 lg:py-24">
      <div className="container-custom">
        <PreviewSectionHeader
          eyebrow="Services"
          title="How we can help"
          description="Explore the service pillars we use to shape reliable launches, faster iteration cycles, and cleaner product operations."
          href="/services"
          ctaLabel="All services"
        />

        {/* 🔧 PRODUCTION GRID FIXED: Clean responsive Tailwind Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {services.map((service) => {
            const excerpt = cleanExcerpt(service.shortDesc);

            const rawImage = service.heroImage?.trim();
            const imageUrl = rawImage && isMediaUrl(rawImage) ? rawImage : null;

            const rawIcon = service.icon?.trim();
            const iconText = rawIcon && !isMediaUrl(rawIcon) ? rawIcon : null;

            const serviceHref = service.slug ? `/services/${service.slug}` : "/services";

            const imageAlt = (service as any).heroImageAlt || service.title;

            return (
              <article
                key={service.id}
                className="w-full group border-border bg-card relative isolate z-0 h-[430px] cursor-pointer overflow-hidden rounded-none sm:rounded-lg border transition-all duration-500 ease-out focus-within:z-10 hover:z-10 lg:focus-within:scale-[1.025] lg:focus-within:shadow-2xl lg:hover:scale-[1.025] lg:hover:shadow-2xl"
              >
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-all duration-700 ease-out motion-reduce:transition-none lg:group-focus-within:scale-105 lg:group-focus-within:opacity-0 lg:group-focus-within:blur-xs lg:group-hover:scale-105 lg:group-hover:opacity-0 lg:group-hover:blur-xs"
                  />
                ) : (
                  <div className="bg-surface-elevated/40 absolute inset-0 transition-all duration-700 ease-out lg:group-focus-within:scale-105 lg:group-focus-within:opacity-0 lg:group-focus-within:blur-xs lg:group-hover:scale-105 lg:group-hover:opacity-0 lg:group-hover:blur-xs" />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/85 transition-opacity duration-500 lg:group-focus-within:opacity-0 lg:group-hover:opacity-0"
                />

                {!imageUrl ? (
                  <Sparkles className="text-background/20 absolute right-6 bottom-6 h-9 w-9 transition-opacity duration-500 lg:group-focus-within:opacity-0 lg:group-hover:opacity-0" />
                ) : null}

                <div className="relative flex h-full flex-col p-6 sm:p-7">
                  <div>
                    <p className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase transition-colors duration-500">
                      {iconText || "Service"}
                    </p>

                    <h3 className="lg:group-hover:text-foreground lg:group-focus-within:text-foreground mt-5 text-2xl leading-[1.12] font-semibold tracking-[-0.045em] text-white transition-colors duration-500 sm:text-[1.7rem]">
                      {service.title}
                    </h3>
                  </div>

                  <div className="mt-auto">
                    <div className="transition-all duration-500 ease-out motion-reduce:transition-none lg:translate-y-6 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <p className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground text-sm leading-6 text-white/80 transition-colors duration-500">
                        {truncate(excerpt || "No Description", 160)}
                      </p>

                      <div className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground mt-4 flex flex-wrap gap-2 text-xs font-medium text-white/70 transition-colors duration-500">
                        <span className="lg:group-hover:border-border lg:group-focus-within:border-border border border-white/20 px-2.5 py-1 transition-colors duration-500">
                          <I18n>Responsive-ready</I18n>
                        </span>

                        <span className="lg:group-hover:border-border lg:group-focus-within:border-border border border-white/20 px-2.5 py-1 transition-colors duration-500">
                          <I18n>Scalable system</I18n>
                        </span>
                      </div>
                    </div>

                    <Link
                      href={serviceHref}
                      className="group/expand lg:group-hover:text-foreground lg:group-focus-within:text-foreground focus-visible:ring-primary focus-visible:ring-offset-background mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white outline-hidden transition-all duration-500 focus-visible:ring-2 focus-visible:ring-offset-4 lg:translate-y-4 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                    >
                      <span className="relative">
                        <I18n>View details</I18n>
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/expand:scale-x-100 group-focus-visible/expand:scale-x-100" />
                      </span>

                      <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/expand:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}