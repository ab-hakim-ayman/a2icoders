"use client";

import { useParams } from "next/navigation";
import { Link, useRouter } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { useEvent, useDeleteEvent } from "@/features/event";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  CalendarDays,
  PencilLine,
  Trash2,
  ArrowLeft,
  ImageIcon,
  Hash,
  Eye,
  Clock,
  Calendar,
  History,
  UserCog,
  MapPin,
  Globe,
  Users,
  DollarSign,
  Video,
  FileText,
} from "lucide-react";
import Image from "next/image";
import I18n from "@/shared/components/I18n";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, isPending, error } = useEvent(id);
  const deleteEvent = useDeleteEvent();

  if (isLoading || isPending)
    return <StateScreen state="loading" title="Loading event details" compact />;
  if (error) return <StateScreen state="error" title="Failed to load event" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Event not found" compact />;

  const event = data.data;

  const handleDelete = async () => {
    if (!confirm("Delete this event permanently?")) return;
    await deleteEvent.mutateAsync(id);
    router.push("/admin/events");
  };

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={CalendarDays}
        eyebrow={<I18n>Event Details</I18n>}
        title={<>{event.title}</>}
        description={event.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/events/${event.id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <PencilLine className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <button
              onClick={handleDelete}
              className="border-border bg-surface-elevated text-destructive hover:bg-muted hover:text-destructive/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </button>
            <Link
              href="/admin/events"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-border bg-surface-elevated text-foreground ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-4 shadow-sm",
              })}
            >
              <ArrowLeft className="h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={event.status as any} />
            {new Date(event.startsAt) > new Date() ? (
              <Badge className="border-primary/20 bg-primary/10 text-primary">Upcoming</Badge>
            ) : (
              <Badge variant="secondary" className="border-border bg-muted/60">
                Past
              </Badge>
            )}
            {event.isFree && (
              <Badge className="border-green-500/20 bg-green-500/10 text-green-500">Free</Badge>
            )}
            <Badge variant="secondary" className="border-border bg-muted/60">
              <MapPin className="mr-1 h-3 w-3" /> {event.format}
            </Badge>
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          {/* Overview */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
              <Hash className="text-primary/70 h-4 w-4" />
              <I18n>Overview</I18n>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  ID
                </dt>
                <dd className="text-foreground mt-1 truncate font-mono text-xs" title={event.id}>
                  {event.id}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Hash className="h-3 w-3" /> Slug
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {event.slug}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <CalendarDays className="h-3 w-3" /> Starts At
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {formatDate(event.startsAt)}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <CalendarDays className="h-3 w-3" /> Ends At
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {formatDate(event.endsAt)}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Globe className="h-3 w-3" /> Time Zone
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {event.timeZone}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Format
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">{event.format}</dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <MapPin className="h-3 w-3" /> Location
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {event.location || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Users className="h-3 w-3" /> Capacity
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {event.capacity != null ? event.capacity : "Unlimited"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <DollarSign className="h-3 w-3" /> Free
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {event.isFree ? "Yes" : "No"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  <Calendar className="h-3 w-3" /> Registration Deadline
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {formatDate(event.registrationDeadline)}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Featured
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">
                  {event.isFeatured ? "Yes" : "No"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  Order
                </dt>
                <dd className="text-foreground mt-1 text-sm font-semibold">{event.order}</dd>
              </div>
            </div>
          </div>

          {/* Content */}
          {!!event.contentJson && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <FileText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </h3>
              <ContentRenderer
                variant="event"
                content={event.contentJson as any}
                legacyContent={
                  typeof event.contentJson === "string" ? (event.contentJson as string) : null
                }
              />
            </div>
          )}

          {/* Links & Location */}
          {(event.meetingUrl || event.registrationUrl) && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <Globe className="text-primary/70 h-4 w-4" />
                <I18n>Links</I18n>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {event.meetingUrl && (
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                      <Video className="h-3 w-3" /> Meeting URL
                    </dt>
                    <a
                      href={event.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary mt-1 truncate text-sm hover:underline"
                    >
                      {event.meetingUrl}
                    </a>
                  </div>
                )}
                {event.registrationUrl && (
                  <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                    <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                      <Globe className="h-3 w-3" /> Registration URL
                    </dt>
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary mt-1 truncate text-sm hover:underline"
                    >
                      {event.registrationUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SEO */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
              <Globe className="text-primary/70 h-4 w-4" />
              <I18n>SEO</I18n>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  SEO Title
                </dt>
                <dd className="text-foreground mt-1 truncate text-sm font-semibold">
                  {event.seoTitle || "N/A"}
                </dd>
              </div>
              <div className="border-border bg-muted/30 flex min-w-0 flex-col rounded-lg border p-4.5">
                <dt className="text-muted-foreground flex items-center gap-1 text-xs font-bold tracking-wider uppercase">
                  SEO Description
                </dt>
                <dd className="text-foreground mt-1 line-clamp-2 text-sm">
                  {event.seoDescription || "N/A"}
                </dd>
              </div>
            </div>
          </div>

          {/* Gallery */}
          {event.galleryImages && event.galleryImages.length > 0 && (
            <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
              <h3 className="text-foreground mb-4 flex items-center gap-2 text-base font-bold">
                <ImageIcon className="text-primary/70 h-4 w-4" />
                <I18n>Gallery</I18n>
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {event.galleryImages.map((url: string, index: number) => (
                  <div key={url} className="border-border overflow-hidden rounded-xl border">
                    <div className="relative aspect-video w-full">
                      <Image
                        src={url}
                        alt={`${event.title} gallery ${index + 1}`}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-full space-y-6">
          {/* Media */}
          {event.cardImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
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

          {event.heroImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={event.heroImage}
                  alt={event.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {event.ogImage && (
            <div className="border-border bg-card/60 overflow-hidden rounded-xl shadow-sm">
              <div className="text-muted-foreground bg-muted/20 border-border flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <Eye className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={event.ogImage}
                  alt="OG Image"
                  fill
                  unoptimized
                  className="object-contain p-4"
                />
              </div>
            </div>
          )}

          <RelatedRecordsSection
            title="FAQs"
            records={event.faqs?.map((f: any) => ({ id: f.id, title: f.question }))}
            hrefPrefix="faqs"
            variant="badges"
          />

          {/* Activity */}
          <div className="border-border bg-card/60 rounded-xl border p-6 shadow-sm">
            <h3 className="text-muted-foreground mb-3 flex items-center gap-2 text-sm font-semibold">
              <History className="text-primary/70 h-4 w-4" />
              <I18n>Activity</I18n>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Published At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(event.publishedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  Archived At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(event.archivedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Created At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(event.createdAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <Clock className="mr-1 inline h-3 w-3" /> Updated At
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {formatDate(event.updatedAt)}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Created By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {event.createdBy?.profile?.fullName ||
                    event.createdBy?.name ||
                    event.createdBy?.email ||
                    "N/A"}
                </span>
              </div>
              <div className="bg-muted/30 border-border rounded-lg border p-4">
                <span className="text-muted-foreground block text-xs font-bold uppercase">
                  <UserCog className="mr-1 inline h-3 w-3" /> Updated By
                </span>
                <span className="text-foreground mt-0.5 block font-semibold">
                  {event.updatedBy?.profile?.fullName ||
                    event.updatedBy?.name ||
                    event.updatedBy?.email ||
                    "N/A"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
