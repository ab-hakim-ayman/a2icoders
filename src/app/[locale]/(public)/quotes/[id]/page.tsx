import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { quoteService } from "@/features/quote/server";
import { StickyTableOfContents } from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  Quote,
  ArrowRight,
  ArrowUpRight,
  User,
  Building2,
  Award,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import I18n from "@/shared/components/I18n";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { BlogPreviewSection } from "@/features/blog/components/BlogPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getLeadershipQuote(id: string) {
  const quote = await quoteService.getById(id);
  if (!quote || quote.status !== "PUBLISHED") notFound();
  return quote;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const quote = await getLeadershipQuote(id);
    const authorName = quote.authorProfile?.fullName || quote.authorName;
    return {
      title: `${quote.title || authorName} | Leadership Perspective`,
      description: quote.quote,
      openGraph: {
        title: quote.title || `${authorName} - Leadership Quote`,
        description: quote.quote,
        images:
          quote.authorProfile?.avatar || quote.authorPhoto
            ? [quote.authorProfile?.avatar || quote.authorPhoto || ""]
            : [],
      },
    };
  } catch {
    return { title: "Leadership Quote" };
  }
}

export default async function PublicLeadershipQuoteDetailPage({ params }: PageProps) {
  const { id } = await params;
  const quote: any = await getLeadershipQuote(id).catch(() => notFound());

  const authorName = quote.authorProfile?.fullName || quote.authorName;
  const designation =
    quote.authorProfile?.designation || quote.authorDesignation || "Executive Leader";
  const company = quote.authorCompany || "A2ICoders Network";
  const photo =
    quote.authorProfile?.avatar || quote.authorPhoto || quote.authorProfile?.user?.avatar;

  const json = quote.contentJson || {};
  const rawTocItems = extractToc(json, "QUOTE") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const shareUrl = `https://a2icoders.com/quotes/${quote.id}`;
  const shareTitle = encodeURIComponent(`"${quote.quote}" - ${authorName}`);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      {/* 🟢 1. Hero Feature Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/quotes"
        backLabel="All Perspectives"
        eyebrow={quote.isFeatured ? "Featured Perspective" : "Leadership Outlook"}
        title={`"${quote.quote}"`}
        description={
          quote.shortDesc ||
          `Strategic insights on engineering excellence, corporate culture, and industry evolution by ${authorName}.`
        }
        badges={[quote.type || "Executive View", "Verified Opinion"]}
        stats={[
          { label: "Author", value: authorName },
          { label: "Role", value: designation },
        ]}
        videoSrc={undefined}
        imageSrc={photo || undefined}
        imageAlt={`${authorName} portrait`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="bg-card/60 border-border inline-flex items-center gap-4 rounded-lg border p-4 px-5 backdrop-blur-md">
            {photo ? (
              <Image
                src={photo}
                alt={authorName}
                width={40}
                height={40}
                className="border-primary/20 shrink-0 rounded-full border object-cover"
              />
            ) : (
              <div className="bg-primary/10 text-primary flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold">
                <User className="h-5 w-5" />
              </div>
            )}
            <div>
              <p className="text-foreground text-xs leading-tight font-bold">{authorName}</p>
              <p className="text-muted-foreground mt-0.5 text-xs font-medium">
                {designation} {company ? `• ${company}` : ""}
              </p>
            </div>
          </div>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Executive Telemetry Strip */}
      <section className="container-custom mx-auto mt-8 mb-16 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="bg-card/60 border-border grid grid-cols-2 gap-4 rounded-xl border p-6 shadow-xs backdrop-blur-md sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Speaker</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">{authorName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Award className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Designation</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">{designation}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Organization</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">{company}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-success/10 text-success rounded-lg p-2.5">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Verification</I18n>
                </p>
                <p className="text-foreground text-xs font-bold">
                  <I18n>Verified Quote</I18n>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Editorial Quote Focus & Rich Text Content */}
      <section className="container-custom mb-20 px-4 sm:px-6">
        <div className="3xl:grid-cols-[260px_1fr] grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16">
          {/* Sticky Sidebar */}
          <aside className="sticky top-28 hidden space-y-10 self-start lg:block">
            {tocItems.length > 0 && (
              <div className="border-border border-l-2 pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            <div className="border-border border-l-2 pl-4">
              <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Perspective</I18n>
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary flex items-center gap-3 text-xs font-semibold transition-colors"
                >
                  <div className="bg-surface-elevated border-border flex h-8 w-8 items-center justify-center rounded-full border">
                    <FaTwitter className="h-3.5 w-3.5" />
                  </div>
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary flex items-center gap-3 text-xs font-semibold transition-colors"
                >
                  <div className="bg-surface-elevated border-border flex h-8 w-8 items-center justify-center rounded-full border">
                    <FaLinkedin className="h-3.5 w-3.5" />
                  </div>
                  LinkedIn
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary flex items-center gap-3 text-xs font-semibold transition-colors"
                >
                  <div className="bg-surface-elevated border-border flex h-8 w-8 items-center justify-center rounded-full border">
                    <FaFacebook className="h-3.5 w-3.5" />
                  </div>
                  Facebook
                </a>
              </div>
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {/* Highlighted Quote Callout Box */}
            <div className="bg-card/80 border-primary border-border relative mb-12 overflow-hidden rounded-r-xl border-y border-r border-l-4 p-8 shadow-sm sm:p-10">
              <Quote className="text-primary/5 pointer-events-none absolute -right-6 -bottom-6 h-32 w-32" />
              <p className="text-foreground text-xl leading-relaxed font-semibold tracking-tight italic sm:text-2xl">
                &ldquo;{quote.quote}&rdquo;
              </p>
              <div className="border-border mt-6 flex items-center gap-3 border-t pt-4">
                <span className="text-primary text-xs font-bold tracking-wider uppercase">
                  — {authorName}
                </span>
                <span className="text-muted-foreground text-xs">{designation}</span>
              </div>
            </div>

            {tocItems.length > 0 && (
              <div className="border-border mb-8 border-l-2 pl-4 lg:hidden">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            {/* Mobile Share Bar */}
            <div className="border-border mt-8 flex items-center justify-between border-t pt-8 lg:hidden">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Perspective:</I18n>
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaTwitter className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaLinkedin className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaFacebook className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 4. Executive Team & Leadership Profiles */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Leadership Team"
        title="Meet our executive directors & architects"
        description="Collaborate with experienced developers, technology architects, and system leaders."
      />

      {/* 🟢 5. Related Thought Leadership Articles */}
      <BlogPreviewSection
        limit={4}
        eyebrow="Thought Leadership"
        title="Engineering dispatches & strategic articles"
        description="Deep dive guides and architectural notes published by our core leadership team."
        href="/blogs"
        ctaLabel="Explore all articles"
      />

      {/* 🟢 6. Related Quotes & Perspectives */}
      <PublicQuotePreviewSection
        limit={3}
        eyebrow="Ecosystem Voices"
        title="More perspectives from tech leaders"
      />

      {/* 🟢 7. Client & Culture Endorsements */}
      <TestimonialPreviewSection
        limit={3}
        eyebrow="Culture & Impact"
        title="Endorsements on our engineering leadership"
      />

      {/* 🟢 8. Final Action CTA */}
      <section className="container-custom mt-16 px-4 text-center sm:px-6">
        <ScrollReveal>
          <div className="bg-card border-border relative overflow-hidden rounded-2xl border p-10 text-center shadow-xl sm:p-14">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-4xl">
                <I18n>See the impact behind the vision</I18n>
              </h2>
              <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                <I18n>
                  Our culture of architectural rigor translates directly into production value.
                  Discover how our teams engineer high-scale software solutions.
                </I18n>
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  href="/case-studies"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>View Case Studies</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="bg-surface-elevated border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg border px-8 py-3 text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <I18n>Learn About Us</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}
