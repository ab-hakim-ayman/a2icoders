import { CalendarDays, MapPin, Globe, Clock } from "lucide-react";
import { RecordMetadataCard } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { eventService } from "@/features/event/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Button } from "@/components/ui/button";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewEventPage({ params }: PageProps) {
  const { locale, id } = await params;

  let event;
  try {
    event = await eventService.getById(id);
  } catch {
    notFound();
  }

  if (!event) {
    return (
      <div>
        <I18n>Event record not found</I18n>
      </div>
    );
  }

  const meta = [
    ["Slug", event.slug],
    ["Format", event.format],
    ["Location", event.location || "N/A"],
    ["Time Zone", event.timeZone],
    ["Capacity", event.capacity ? String(event.capacity) : "Unlimited"],
    ["Free", event.isFree ? "Yes" : "No"],
    ["Featured", event.isFeatured ? "Yes" : "No"],
    ["Order", String(event.order)],
    ["Created", new Date(event.createdAt).toLocaleString()],
    ["Updated", new Date(event.updatedAt).toLocaleString()],
    [
      "Created by",
      event.createdBy?.profile?.fullName ||
        event.createdBy?.name ||
        event.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      event.updatedBy?.profile?.fullName ||
        event.updatedBy?.name ||
        event.updatedBy?.email ||
        "N/A",
    ],
    ["Published At", event.publishedAt ? new Date(event.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={CalendarDays}
        eyebrow={<I18n>Event Details</I18n>}
        title={<>{event.title}</>}
        description={event.shortDesc}
        actions={
          <>
            <Link href={`/admin/events/${event.id}/edit`}>
              <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
                <CalendarDays className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/events">
              <Button
                variant="outline"
                className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={event.status as any} />
            {new Date(event.startsAt) > new Date() ? (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Upcoming</I18n>
              </span>
            ) : (
              <span className="bg-muted text-muted-foreground border-border inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Past</I18n>
              </span>
            )}
            {event.isFree && (
              <span className="bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Free</I18n>
              </span>
            )}
            <span className="text-muted-foreground bg-muted/50 border-border/30 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <MapPin className="h-3 w-3" />
              {event.format}
            </span>
            <span className="text-muted-foreground bg-muted/50 border-border/30 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <Clock className="h-3 w-3" />
              {new Date(event.startsAt).toLocaleDateString()}
            </span>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          {(event.meetingUrl || event.registrationUrl || event.location) && (
            <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-sm backdrop-blur-xs">
              <h2 className="text-foreground border-border/50 mb-4 border-b pb-2 text-sm font-bold tracking-wider uppercase">
                <I18n>Links & Location</I18n>
              </h2>
              <div className="space-y-3">
                {event.location && (
                  <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                    <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                      <I18n>Location</I18n>
                    </p>
                    <p className="text-foreground/90 mt-1 flex items-center gap-1.5 text-sm font-medium">
                      <MapPin className="text-muted-foreground h-3.5 w-3.5" />
                      {event.location}
                    </p>
                  </div>
                )}
                {event.meetingUrl && (
                  <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                    <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                      <I18n>Meeting URL</I18n>
                    </p>
                    <a
                      href={event.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary mt-1 inline-flex items-center gap-1 text-sm hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {event.meetingUrl}
                    </a>
                  </div>
                )}
                {event.registrationUrl && (
                  <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                    <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                      <I18n>Registration URL</I18n>
                    </p>
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary mt-1 inline-flex items-center gap-1 text-sm hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {event.registrationUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {event.cardImage && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <I18n>Event Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={event.cardImage}
                  alt={event.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Content</I18n>
            </h2>
            <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
              {event.contentJson ? (
                <ContentRenderer
                  variant="event"
                  content={event.contentJson as any}
                  legacyContent={typeof event.contentJson === "string" ? event.contentJson : null}
                />
              ) : (
                <p className="text-muted-foreground italic">
                  <I18n>No content available.</I18n>
                </p>
              )}
            </div>
          </div>

          {event.galleryImages && event.galleryImages.length > 0 && (
            <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-sm">
              <h2 className="text-foreground border-border/50 mb-4 border-b pb-2 text-sm font-bold tracking-wider uppercase">
                <I18n>Gallery</I18n>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {event.galleryImages.map((item: string, index: number) => (
                  <div key={item} className="border-border/70 overflow-hidden rounded-none sm:rounded-xl border">
                    <Image
                      src={item}
                      alt={`${event.title} gallery ${index + 1}`}
                      width={1200}
                      height={800}
                      unoptimized
                      className="h-40 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
