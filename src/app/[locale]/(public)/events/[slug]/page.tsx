import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Ticket,
  Clock,
  Video,
  Users,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { eventService } from "@/features/event/server";
import {
  ContentRenderer,
  extractToc,
  extractPlainText,
} from "@/components/content";
import {
  StickyTableOfContents,
  FaqAccordion,
  ImageGallery,
} from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { NewsletterPreviewSection } from "@/features/newsletter/components/NewsletterPreviewSection";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const event = await eventService.getPublicBySlug(slug);
    const plainContent = event.contentJson ? extractPlainText(event.contentJson) : "";
    const description =
      event.seoDescription ||
      event.shortDesc ||
      (plainContent.length > 160 ? plainContent.substring(0, 160) + "..." : plainContent);

    return {
      title: `${event.seoTitle || event.title} | Events & Keynotes`,
      description,
      openGraph: {
        title: event.seoTitle || event.title,
        description,
        images: event.ogImage || event.heroImage || event.cardImage ? [event.ogImage || event.heroImage || event.cardImage || ""] : [],
        type: "website",
      },
      alternates: {
        canonical: `/events/${event.slug}`,
      },
    };
  } catch {
    return { title: "Event Not Found" };
  }
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let event: any;
  try {
    event = await eventService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const now = new Date();
  const startsAt = new Date(event.startsAt);
  const endsAt = event.endsAt ? new Date(event.endsAt) : undefined;

  const isPast = endsAt ? endsAt < now : startsAt < now;
  const isLive = startsAt <= now && (endsAt ? endsAt >= now : false);

  let eventStatusLabel = "Upcoming Session";
  if (isLive) {
    eventStatusLabel = "Live Stream Active";
  } else if (isPast) {
    eventStatusLabel = "Concluded Session";
  }

  const dateOpts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
  const timeOpts: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };

  const formattedStartDate = new Intl.DateTimeFormat("en-US", dateOpts).format(startsAt);
  const formattedStartTime = new Intl.DateTimeFormat("en-US", timeOpts).format(startsAt);
  const formattedEndDate = endsAt
    ? new Intl.DateTimeFormat("en-US", dateOpts).format(endsAt)
    : null;
  const formattedEndTime = endsAt
    ? new Intl.DateTimeFormat("en-US", timeOpts).format(endsAt)
    : null;

  let displayDate = "";
  if (formattedEndDate && formattedStartDate !== formattedEndDate) {
    displayDate = `${formattedStartDate}, ${formattedStartTime} – ${formattedEndDate}, ${formattedEndTime}`;
  } else if (formattedEndTime) {
    displayDate = `${formattedStartDate} · ${formattedStartTime} – ${formattedEndTime}`;
  } else {
    displayDate = `${formattedStartDate} @ ${formattedStartTime}`;
  }

  // TOC Extraction
  const toc = extractToc(event.contentJson, "event") || [];
  const showToc = toc.length >= 2;

  const mainImage = event.heroImage || event.cardImage;
  const uniqueImages = (event.galleryImages || []).filter((img: string) => img !== mainImage);

  const shareUrl = `https://a2icoders.com/events/${event.slug}`;
  const shareTitle = encodeURIComponent(event.title);

  // Schema.org Event JSON-LD
  const plainContent = event.contentJson ? extractPlainText(event.contentJson) : "";
  const description = event.seoDescription || event.shortDesc || plainContent.substring(0, 160);

  let attendanceMode = "https://schema.org/OfflineEventAttendanceMode";
  if (event.format === "ONLINE") attendanceMode = "https://schema.org/OnlineEventAttendanceMode";
  else if (event.format === "HYBRID")
    attendanceMode = "https://schema.org/MixedEventAttendanceMode";

  const eventJsonLd: any = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: description,
    startDate: startsAt.toISOString(),
    ...(endsAt && { endDate: endsAt.toISOString() }),
    eventAttendanceMode: attendanceMode,
    eventStatus: "https://schema.org/EventScheduled",
  };

  if (mainImage) eventJsonLd.image = [mainImage];

  if (event.format !== "ONLINE" && event.location) {
    eventJsonLd.location = {
      "@type": "Place",
      name: event.location,
      address: event.location,
    };
  }

  if (event.registrationUrl) {
    eventJsonLd.offers = {
      "@type": "Offer",
      url: event.registrationUrl,
      price: event.isFree ? "0" : "Registration Required",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    };
  }

  const faqs = event.faqs || [];

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />

      {/* 🟢 1. Hero Feature Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/events"
        backLabel="All Events"
        eyebrow="Keynote & Summit"
        title={event.title}
        description={event.shortDesc || `Join our system architects and engineers for ${event.title}.`}
        badges={[
          eventStatusLabel,
          event.format === "ONLINE" ? "Global Virtual Stream" : event.format === "HYBRID" ? "Hybrid Format" : "In-Person Keynote"
        ]}
        stats={[
          { label: "Date", value: formattedStartDate },
          { label: "Status", value: isLive ? "LIVE NOW" : isPast ? "Ended" : "Open Pass" },
        ]}
        videoSrc={event.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${event.title} event banner`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!isPast && event.registrationUrl ? (
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <I18n>Claim Event Pass</I18n>
              <Ticket className="h-4 w-4" />
            </a>
          ) : isPast ? (
            <Link
              href="/events"
              className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all"
            >
              <I18n>Browse Upcoming Summits</I18n>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Telemetry Metric Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Timing</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{formattedStartTime}</p>
              </div>
            </div>

            {event.format !== "ONLINE" && event.location ? (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Location</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate">{event.location}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Video className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Virtual Hub</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate"><I18n>Live Webcast</I18n></p>
                </div>
              </div>
            )}

            {event.capacity && (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Users className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Capacity</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate">{event.capacity} <I18n>Seats</I18n></p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Ticket className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Access Model</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">
                  {event.isFree ? "Complimentary Pass" : "Invite Only"}
                </p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Protocol</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Confirmed Event</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Reading Area & Event Content */}
      <section className="container-custom px-4 sm:px-6 mb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-10">
            {showToc && (
              <div className="border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Event Agenda</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="border-l-2 border-border pl-4 space-y-4">
              <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Keynote</I18n>
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-3.5 h-3.5" /></div>
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-3.5 h-3.5" /></div>
                  LinkedIn
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-3.5 h-3.5" /></div>
                  Facebook
                </a>
              </div>

              {!isPast && event.registrationUrl && (
                <div className="pt-4 border-t border-border">
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all shadow-xs"
                  >
                    <I18n>Reserve Pass</I18n>
                    <Ticket className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </aside>

          {/* Core Content Renderer */}
          <div className="w-full min-w-0">
            {showToc && (
              <div className="mb-8 lg:hidden border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Event Agenda</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none font-medium prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed prose-img:rounded-xl">
              {event.contentJson ? (
                <ContentRenderer content={event.contentJson} variant="event" />
              ) : (
                <p className="text-muted-foreground leading-relaxed">{event.shortDesc}</p>
              )}
            </div>

            {/* Event Video Walkthrough */}
            {event.demoVideoUrl && (
              <div className="mt-14 pt-10 border-t border-border">
                <h3 className="text-xl font-bold tracking-tight mb-6"><I18n>Keynote Teaser & Preview</I18n></h3>
                <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-md border border-border bg-muted">
                  <iframe
                    src={event.demoVideoUrl.replace("watch?v=", "embed/")}
                    className="w-full h-full border-0"
                    allowFullScreen
                    title="Event Teaser"
                  />
                </div>
              </div>
            )}

            {/* Mobile Share Bar */}
            <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Keynote:</I18n>
              </span>
              <div className="flex items-center gap-2.5">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaTwitter className="w-3.5 h-3.5" /></a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaLinkedin className="w-3.5 h-3.5" /></a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaFacebook className="w-3.5 h-3.5" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 4. Key Speakers & Presenters (Prisma Team Member Model) */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Keynote Speakers"
        title="Meet the event hosts & industry speakers"
        description="Learn from top system architects, cloud engineers, and technical leaders."
      />

      {/* 🟢 5. Technologies & Ecosystem (Prisma Technology Model) */}
      <TechnologyPreviewSection
        limit={12}
        eyebrow="Tech Stack"
        title="Technologies & architecture covered in this session"
      />

      {/* 🟢 6. Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-card/40 border-y border-border py-16 sm:py-20">
          <div className="container-custom mx-auto px-4 sm:px-6">
            <ScrollReveal className="mb-10 text-center">
              <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2"><I18n>Visual Archives</I18n></p>
              <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight"><I18n>Event Highlights Gallery</I18n></h2>
            </ScrollReveal>
            <ImageGallery images={uniqueImages} />
          </div>
        </section>
      )}

      {/* 🟢 7. FAQ Section */}
      {faqs && faqs.length > 0 && (
        <section className="py-20 sm:py-24 border-t border-border">
          <div className="container-custom mx-auto px-4 sm:px-6 max-w-4xl">
            <ScrollReveal className="text-center mb-12">
              <span className="text-primary mb-2 inline-block text-xs font-bold tracking-[0.2em] uppercase">
                <I18n>Need Assistance?</I18n>
              </span>
              <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight">
                <I18n>Frequently Asked Questions</I18n>
              </h2>
            </ScrollReveal>
            <ScrollReveal>
              <FaqAccordion items={faqs} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* 🟢 8. Related Capabilities / Execution Services */}
      <ServicePreviewSection
        limit={3}
        eyebrow="Related Services"
        title="Architectural solutions discussed in this summit"
      />

      {/* 🟢 9. Newsletter Dispatch Component */}
      <NewsletterPreviewSection
        eyebrow="Stay Informed"
        title="Get notified about upcoming keynotes & developer workshops"
      />

      {/* 🟢 10. Final Action CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              {!isPast && event.registrationUrl ? (
                <>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                    <I18n>Reserve your seat today</I18n>
                  </h2>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    <I18n>Register now to join software architects, developers, and technology leaders. Registration is limited.</I18n>
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-4">
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                    >
                      <I18n>Register Now</I18n>
                      <Ticket className="h-4 w-4" />
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                    <I18n>This event has concluded</I18n>
                  </h2>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    <I18n>Don't miss our upcoming technical sessions. Explore future events or read our engineering blogs.</I18n>
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-4">
                    <Link
                      href="/events"
                      className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                    >
                      <I18n>Browse Upcoming Events</I18n>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}