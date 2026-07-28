import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { testimonialService } from "@/features/testimonial/server";
import { StickyTableOfContents } from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  ArrowRight,
  Star,
  Quote as QuoteIcon,
  User as UserIcon,
  Building2,
  CheckCircle2,
  Award,
  Sparkles
} from "lucide-react";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getTestimonial(id: string) {
  const testimonial = await testimonialService.getById(id);
  if (!testimonial || testimonial.status !== "PUBLISHED") notFound();
  return testimonial;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const testimonial = await getTestimonial(id);
    const authorName = testimonial.authorName || "Client";
    return {
      title: `${authorName} - Client Endorsement & Review | A2ICoders`,
      description: testimonial.message || `Read the official endorsement and feedback from ${authorName}.`,
      openGraph: {
        title: `${authorName} - Verified Endorsement`,
        description: testimonial.message || `Read the official feedback from ${authorName}.`,
        images: testimonial.authorImage ? [testimonial.authorImage] : [],
      },
    };
  } catch {
    return { title: "Testimonial Details" };
  }
}

export default async function PublicTestimonialDetailPage({ params }: PageProps) {
  const { id } = await params;
  const testimonial: any = await getTestimonial(id).catch(() => notFound());

  const authorName = testimonial.authorName || testimonial.client?.title || "Enterprise Partner";
  const authorPosition = testimonial.authorPosition || "Technology Leader";
  const authorPhoto = testimonial.authorImage || testimonial.client?.logo;
  const rating = testimonial.rating ?? 5;

  const json = testimonial.contentJson || {};
  const rawTocItems = extractToc(json, "TESTIMONIAL") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const shareUrl = `https://a2icoders.com/testimonials/${testimonial.id}`;
  const shareTitle = encodeURIComponent(`Verified Review by ${authorName} at A2ICoders`);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">

      {/* 🟢 1. Hero Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/testimonials"
        backLabel="All Testimonials"
        eyebrow="Verified Client Voice"
        title={authorName}
        description={testimonial.message || `Explore how A2ICoders delivered critical value and technical excellence for ${authorName}.`}
        badges={[testimonial.type || "Client Partner", `${rating} ★ Rating`]}
        stats={[
          { label: "Rating Metric", value: `${rating}.0 / 5.0` },
          { label: "Designation", value: authorPosition },
        ]}
        videoSrc={undefined}
        imageSrc={authorPhoto || undefined}
        imageAlt={`${authorName} portrait`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="bg-card/60 border border-border backdrop-blur-md rounded-lg p-2.5 px-4 inline-flex items-center gap-2">
            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < rating ? "fill-amber-500 text-amber-500" : "text-muted opacity-40"}`}
                />
              ))}
            </div>
            <span className="text-foreground text-xs font-bold ml-1">{rating}.0 Rating</span>
          </div>

          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
          >
            <I18n>Start Your Success Story</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Corporate Telemetry Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <UserIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Client</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{authorName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Award className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Position</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{authorPosition}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Satisfaction</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{rating} / 5 <I18n>Stars</I18n></p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Verification</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Verified Feedback</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Editorial Quote Focus & Detailed Review Content */}
      <section className="container-custom px-4 sm:px-6 mb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-10">
            {tocItems.length > 0 && (
              <div className="border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            <div className="border-l-2 border-border pl-4 space-y-4">
              <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Review</I18n>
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

              <div className="pt-4 border-t border-border">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all shadow-xs"
                >
                  <I18n>Talk to Team</I18n>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {/* Spotlight Endorsement Box */}
            <div className="bg-card/80 border-l-4 border-primary border-y border-r border-border rounded-r-xl p-8 sm:p-10 mb-12 shadow-xs relative overflow-hidden">
              <QuoteIcon className="absolute -bottom-6 -right-6 h-32 w-32 text-primary/5 pointer-events-none" />
              <p className="text-foreground text-xl sm:text-2xl font-semibold leading-relaxed tracking-tight italic">
                &ldquo;{testimonial.message}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-foreground text-xs font-bold uppercase tracking-wider">— {authorName}</p>
                  <p className="text-muted-foreground text-xs font-medium mt-0.5">{authorPosition}</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-amber-500" />
                  ))}
                </div>
              </div>
            </div>

            {tocItems.length > 0 && (
              <div className="mb-8 lg:hidden border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            {/* Mobile Share Bar */}
            <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Review:</I18n>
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

      {/* 🟢 4. Related High-Impact Projects */}
      <ProjectPreviewSection
        limit={4}
        eyebrow="Proven Engineering"
        title="Software projects delivering measurable business outcome"
      />

      {/* 🟢 5. Core Capabilities & Services Leveraged */}
      <ServicePreviewSection
        limit={3}
        eyebrow="Capabilities Leveraged"
        title="Services behind client transformation"
      />

      {/* 🟢 6. Other Verified Endorsements */}
      <TestimonialPreviewSection
        limit={3}
        eyebrow="More Endorsements"
        title="What other global leaders say about A2ICoders"
      />

      {/* 🟢 7. Leadership Perspectives */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Culture & Rigor"
        title="Perspectives on building high-trust technology partnerships"
      />

      {/* 🟢 8. Final High-Conversion Enterprise CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Ready to become our next success story?</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Partner with our senior cloud architects and software engineers to design, build, and deploy high-performing digital systems.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Initiate Consultation</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/testimonials"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Browse All Reviews</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </article>
  );
}