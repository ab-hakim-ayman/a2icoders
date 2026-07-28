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
  Sparkles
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
        images: quote.authorProfile?.avatar || quote.authorPhoto ? [quote.authorProfile?.avatar || quote.authorPhoto || ""] : [],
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
  const designation = quote.authorProfile?.designation || quote.authorDesignation || "Executive Leader";
  const company = quote.authorCompany || "A2ICoders Network";
  const photo = quote.authorProfile?.avatar || quote.authorPhoto || quote.authorProfile?.user?.avatar;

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
        description={quote.shortDesc || `Strategic insights on engineering excellence, corporate culture, and industry evolution by ${authorName}.`}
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
          <div className="bg-card/60 border border-border backdrop-blur-md rounded-lg p-4 px-5 inline-flex items-center gap-4">
            {photo ? (
              <Image
                src={photo}
                alt={authorName}
                width={40}
                height={40}
                className="rounded-full object-cover border border-primary/20 shrink-0"
              />
            ) : (
              <div className="bg-primary/10 text-primary w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs">
                <User className="h-5 w-5" />
              </div>
            )}
            <div>
              <p className="text-foreground text-xs font-bold leading-tight">{authorName}</p>
              <p className="text-muted-foreground text-xs font-medium mt-0.5">{designation} {company ? `• ${company}` : ""}</p>
            </div>
          </div>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Executive Telemetry Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Speaker</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{authorName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Award className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Designation</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{designation}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Organization</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{company}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Verification</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Verified Quote</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Editorial Quote Focus & Rich Text Content */}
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

            <div className="border-l-2 border-border pl-4">
              <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Perspective</I18n>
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
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {/* Highlighted Quote Callout Box */}
            <div className="bg-card/80 border-l-4 border-primary border-y border-r border-border rounded-r-xl p-8 sm:p-10 mb-12 shadow-sm relative overflow-hidden">
              <Quote className="absolute -bottom-6 -right-6 h-32 w-32 text-primary/5 pointer-events-none" />
              <p className="text-foreground text-xl sm:text-2xl font-semibold leading-relaxed tracking-tight italic">
                &ldquo;{quote.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-border flex items-center gap-3">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">— {authorName}</span>
                <span className="text-muted-foreground text-xs">{designation}</span>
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
                <I18n>Share Perspective:</I18n>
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
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>See the impact behind the vision</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Our culture of architectural rigor translates directly into production value. Discover how our teams engineer high-scale software solutions.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/case-studies"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>View Case Studies</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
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