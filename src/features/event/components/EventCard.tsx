"use client";

import Image from "next/image";
import { CalendarDays, ChevronRight, MapPin, Tag } from "lucide-react";
import { type VariantProps } from "class-variance-authority";
import { cardVariants } from "@/shared/components/card-variants";

import { Link } from "@/shared/i18n";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { Event } from "../types/event.types";

export interface EventCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  event: Event;
  cardImageAlt?: string;
  hide?: boolean;
}

export function EventCard({
  event,
  cardImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: EventCardProps) {
  if (hide) return null;

  const eventDate = new Date(event.startsAt);
  const isPast = eventDate < new Date();
  const isUpcoming = eventDate > new Date();

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. হেডার ও টাইটেল */}
      <div className="mb-2 min-w-0">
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
            href={`/events/${event.slug}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {event.title}
          </Link>
        </h3>

        {/* ব্যাজ/মেটা ইনফো */}
        <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="bg-muted/60 border-border inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium">
            <CalendarDays className="text-primary h-3.5 w-3.5" />
            {eventDate.toLocaleDateString(undefined, {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>

          {event.location && (
            <span className="bg-muted/60 border-border inline-flex max-w-[150px] items-center gap-1.5 truncate rounded-md border px-2 py-0.5 text-xs font-medium">
              <MapPin className="text-muted-foreground h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{event.location}</span>
            </span>
          )}

          {isUpcoming && !isPast && (
            <span className="border-primary/20 bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium">
              <I18n>Upcoming</I18n>
            </span>
          )}

          {event.isFree && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-500">
              <Tag className="h-3.5 w-3.5" /> <I18n>Free</I18n>
            </span>
          )}
        </div>
      </div>

      {/* 🟢 ২. ডেসক্রিপশন (flex-1 স্পেস লক) */}
      <div className="mb-3 flex-1">
        {event.shortDesc ? (
          <p
            className={cn(
              "text-muted-foreground line-clamp-3 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {event.shortDesc}
          </p>
        ) : (
          <p
            className={cn(
              "text-muted-foreground/60 leading-relaxed italic",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            <I18n>No event description provided.</I18n>
          </p>
        )}
      </div>

      {/* 🟢 ৩. কার্ড ইমেজ (যদি থাকে) */}
      {event.cardImage && (
        <div
          className={cn(
            "bg-muted/30 relative mb-3 w-full overflow-hidden rounded-lg",
            size === "sm" ? "h-28" : size === "lg" ? "h-44" : "h-36"
          )}
        >
          <Image
            src={event.cardImage}
            alt={cardImageAlt || event.title}
            fill
            unoptimized
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex max-w-[65%] flex-wrap gap-1.5">
          {event.status === "PUBLISHED" ? (
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-500">
              <I18n>Published</I18n>
            </span>
          ) : (
            <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-500">
              <I18n>Draft</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/events/${event.slug}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
        >
          <I18n>View details</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
