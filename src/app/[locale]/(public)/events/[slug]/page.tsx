import { Metadata } from "next";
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
  SectionHeading,
} from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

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
      title: event.seoTitle || event.title,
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
    return { title: "Not Found" };
  }
}

function truncate(str: string, length: number) {
  if (!str) return "";
  return str.length > length ? str.substring(0, length) + "..." : str;
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let event;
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
  const isUpcoming = startsAt > now;

  let eventStatusLabel = "Status Upcoming";
  let statusColor = "bg-blue-500/10 text-blue-500 border-blue-500/20";
  if (isLive) {
    eventStatusLabel = "Status Live";
    statusColor = "bg-red-500/10 text-red-500 border-red-500/20 animate-pulse";
  }
  else if (isPast) {
    eventStatusLabel = "Status Past";
    statusColor = "bg-muted text-muted-foreground border-border";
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
    displayDate = `${formattedStartDate} ${"Starts At"}`;
  }

  // TOC
  const toc = extractToc(event.contentJson, "event") || [];
  const showToc = toc.length >= 2;

  const mainImage = event.heroImage || event.cardImage;
  const uniqueImages = (event.galleryImages || []).filter((img: string) => img !== mainImage);

  const shareUrl = `https://a2icoders.com/events/${event.slug}`;
  const shareTitle = encodeURIComponent(event.title);

  // JSON-LD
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

  if (mainImage) {
    eventJsonLd.image = [mainImage];
  }

  if (event.format !== "ONLINE" && event.location) {
    eventJsonLd.location = {
      "@type": "Place",
      name: event.location,
      address: event.location,
    };
  }

  if (event.isFree && event.registrationUrl) {
    eventJsonLd.offers = {
      "@type": "Offer",
      url: event.registrationUrl,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    };
  }

  // Related events
  const publishedEvents = await eventService.getPublished({ isUpcoming: true, limit: 4 });
  const relatedEvents = publishedEvents.data.filter((e) => e.id !== event.id).slice(0, 3);

  // FAQ JSON-LD
  const faqs = event.faqs || [];
  const faqJsonLd =
    faqs.length > 0
      ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer || "See details in event description.",
          },
        })),
      }
      : null;

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/events"
        backLabel="Events"
        eyebrow="Event Information"
        title={event.title}
        description={event.shortDesc || `Join us for ${event.title}.`}
        badges={[
          eventStatusLabel,
          event.format === "ONLINE" ? "Online" : event.format === "HYBRID" ? "Hybrid" : "In Person"
        ]}
        stats={[
          { label: "Date", value: new Date(event.startsAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) },
          { label: "Status", value: eventStatusLabel },
        ]}
        videoSrc={event.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${event.title} event banner`}
        imagePosition="center"
      >
        <div className="mt-8">
          {!isPast && event.registrationUrl ? (
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
            >
              <I18n>Register Now</I18n>
              <Ticket className="h-4 w-4" />
            </a>
          ) : isPast ? (
            <Link
              href="/events"
              className="bg-muted text-muted-foreground border-border hover:bg-muted/80 hover:text-foreground inline-flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
            >
              <I18n>Explore Upcoming Events</I18n>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </FeatureDetailsBanner>

      {/* Event At A Glance Metrics Grid */}
      <section className="container-custom mx-auto mb-20 mt-12 px-4 sm:px-6">
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 bg-surface-elevated border border-border rounded-none sm:rounded-xl p-8 md:p-12 shadow-soft">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Date & Time</I18n></span>
              </div>
              <p className="text-foreground text-sm font-bold">{displayDate}</p>
            </div>

            {event.format !== "ONLINE" && event.location && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Location</I18n></span>
                </div>
                <p className="text-foreground text-sm font-bold">{event.location}</p>
              </div>
            )}

            {event.format !== "OFFLINE" && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Video className="h-4 w-4" />
                  <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Online Access</I18n></span>
                </div>
                <p className="text-foreground text-sm font-bold">Joining Details Provided</p>
              </div>
            )}

            {event.capacity && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Capacity</I18n></span>
                </div>
                <p className="text-foreground text-sm font-bold">{event.capacity} Attendees</p>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Ticket className="h-4 w-4" />
                <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Access</I18n></span>
              </div>
              <p className="text-foreground text-sm font-bold">
                {event.isFree ? "Free To Attend" : "Registration Required"}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Content Area (Two-Column Layout) */}
      {(event.contentJson || (!event.contentJson && event.shortDesc)) && (
        <section className="container-custom px-4 sm:px-6 mb-24">
          <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

            {/* Left Rail (Sticky TOC & Share) */}
            <aside className="hidden lg:block sticky top-28 self-start space-y-12">
              {showToc && (
                <div className="border-l border-border pl-4">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>Event Agenda</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <div className="pl-4">
                <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Share Event</I18n>
                </p>
                <div className="flex flex-col gap-3">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-4 h-4" /></div> Twitter
                  </a>
                  <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-4 h-4" /></div> LinkedIn
                  </a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                    <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-4 h-4" /></div> Facebook
                  </a>
                </div>
              </div>
            </aside>

            {/* Reading Column */}
            <div className="w-full min-w-0">
              {showToc && (
                <div className="mb-10 lg:hidden border-l border-border pl-4">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>Event Agenda</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                {event.contentJson ? (
                  <ContentRenderer content={event.contentJson} variant="event" />
                ) : (
                  <p>{event.shortDesc}</p>
                )}
              </div>

              {/* Demo Video (if any) */}
              {event.demoVideoUrl && (
                <div className="mt-16">
                  <h3 className="text-2xl font-bold mb-6">Event Preview</h3>
                  <div className="relative aspect-video w-full rounded-none sm:rounded-xl overflow-hidden shadow-soft border border-border bg-muted">
                    <iframe
                      src={event.demoVideoUrl.replace("watch?v=", "embed/")}
                      className="w-full h-full"
                      allowFullScreen
                      title="Demo Video"
                    />
                  </div>
                </div>
              )}

              {/* Mobile Share */}
              <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Event:</I18n>
                </span>
                <div className="flex items-center gap-3">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaTwitter className="w-4 h-4" /></a>
                  <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaLinkedin className="w-4 h-4" /></a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaFacebook className="w-4 h-4" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-muted/30 border-y border-border py-20 sm:py-24">
          <div className="container-custom">
            <ScrollReveal>
              <SectionHeading title={"Event Gallery"} centered />
            </ScrollReveal>
            <div className={`mt-12 grid gap-6 ${uniqueImages.length === 1 ? "grid-cols-1" : uniqueImages.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6"}`}>
              {uniqueImages.map((img: string, idx: number) => (
                <ScrollReveal key={idx} delay={idx * 100} className={`border-border bg-card shadow-soft hover:shadow-soft-hover relative overflow-hidden rounded-2xl border transition-all ui-card-hover ${uniqueImages.length === 1 ? "aspect-21/9" : uniqueImages.length === 2 ? "aspect-4/3" : "aspect-square"}`}>
                  <Image src={img} alt={"Gallery Image"} fill className="object-cover transition-transform duration-700 hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {faqs && faqs.length > 0 && (
        <section className="py-20 sm:py-28 border-t border-border">
          <div className="container-custom mx-auto">
            <ScrollReveal className="text-center mb-16">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Got Questions?</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Frequently Asked Questions</I18n>
              </h2>
            </ScrollReveal>
            <ScrollReveal>
              <FaqAccordion items={faqs} />
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Related / Upcoming Events */}
      {relatedEvents.length > 0 && (
        <section className="bg-muted/30 border-t border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                  <I18n>More Opportunities</I18n>
                </span>
                <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                  <I18n>Upcoming Events</I18n>
                </h2>
              </div>
              <Link
                href="/events"
                className="text-primary hover:text-primary-hover hidden items-center gap-2 font-bold tracking-wider uppercase text-xs transition-colors sm:flex"
              >
                <I18n>View All Events</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {relatedEvents.map((relatedEvent, idx) => (
                <ScrollReveal key={relatedEvent.id} delay={idx * 100}>
                  <Link
                    href={`/events/${relatedEvent.slug}`}
                    className="group border-border bg-card shadow-soft hover:shadow-soft-hover ui-card-hover flex h-full flex-col overflow-hidden rounded-2xl border transition-all"
                  >
                    {relatedEvent.cardImage ? (
                      <div className="bg-muted relative aspect-[16/10] w-full overflow-hidden border-b border-border/50">
                        <Image
                          src={relatedEvent.cardImage}
                          alt={relatedEvent.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="bg-muted/50 flex aspect-[16/10] w-full items-center justify-center border-b border-border/50">
                        <CalendarDays className="text-muted-foreground/30 h-10 w-10" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 lg:p-8">
                      <div className="text-primary mb-4 flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase border border-primary/20 bg-primary/5 w-fit px-3 py-1.5 rounded-full">
                        {relatedEvent.format === "ONLINE"
                          ? "Online"
                          : relatedEvent.format === "HYBRID"
                            ? "Hybrid"
                            : "In Person"}
                      </div>
                      <h3 className="text-foreground group-hover:text-primary mb-4 line-clamp-2 text-xl font-bold leading-tight transition-colors">
                        {relatedEvent.title}
                      </h3>
                      <div className="mt-auto space-y-3">
                        <p className="text-muted-foreground flex items-center gap-3 text-sm font-medium">
                          <Clock className="text-foreground/50 h-4 w-4" />
                          {new Intl.DateTimeFormat("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }).format(new Date(relatedEvent.startsAt))}
                        </p>
                        {relatedEvent.location && relatedEvent.format !== "ONLINE" && (
                          <p className="text-muted-foreground line-clamp-1 flex items-center gap-3 text-sm font-medium">
                            <MapPin className="text-foreground/50 h-4 w-4 shrink-0" />
                            <span className="truncate">{relatedEvent.location}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Final CTA */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="container-custom px-4 sm:px-6 text-center">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand ui-reveal-up flex flex-col items-center justify-center rounded-[2rem] border border-transparent px-8 py-16 sm:py-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

              <div className="relative z-10">
                {!isPast && event.registrationUrl ? (
                  <>
                    <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                      <I18n>Secure your spot today</I18n>
                    </h2>
                    <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                      <I18n>
                        Register now to join industry leaders and experts. Spaces are limited.
                      </I18n>
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                      <a
                        href={event.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                      >
                        <span><I18n>Register Now</I18n></span>
                        <Ticket className="h-4 w-4" />
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                      <I18n>This event has concluded</I18n>
                    </h2>
                    <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                      <I18n>
                        Don't miss out on future opportunities. Explore our upcoming events or read our latest insights.
                      </I18n>
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                      <Link
                        href="/events"
                        className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                      >
                        <I18n>Explore Upcoming Events</I18n>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href="/blogs"
                        className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                      >
                        <I18n>Read Insights</I18n>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
