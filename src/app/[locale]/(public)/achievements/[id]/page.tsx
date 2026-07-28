import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CalendarDays,
  ShieldCheck,
  BadgeCheck,
  FileCheck,
  ArrowUpRight,
  CheckCircle2,
  Trophy
} from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { achievementService } from "@/features/achievement/server";
import I18n from "@/shared/components/I18n";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import {
  ContentRenderer,
  extractToc,
  extractPlainText,
} from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Reusable Preview Sections Integration
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getAchievement(id: string) {
  const achievement = await achievementService.getById(id);
  if (!achievement || achievement.status !== "PUBLISHED") notFound();
  return achievement;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const achievement = await getAchievement(id);
    const plainContent = achievement.contentJson ? extractPlainText(achievement.contentJson) : "";
    const description =
      achievement.shortDesc ||
      (plainContent.length > 160 ? plainContent.substring(0, 160) + "..." : plainContent) ||
      achievement.issuer;

    return {
      title: `${achievement.title} - ${achievement.issuer}`,
      description,
      openGraph: {
        title: achievement.title,
        description,
        images: achievement.ogImage || achievement.heroImage || achievement.cardImage ? [achievement.ogImage || achievement.heroImage || achievement.cardImage || ""] : [],
      },
    };
  } catch {
    return { title: "Achievement Details" };
  }
}

export default async function PublicAchievementDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  const achievement = await getAchievement(id).catch(() => notFound());

  const achievedOn = achievement.achievedAt
    ? new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(achievement.achievedAt))
    : null;

  const displayDate = achievedOn || "Recognition Date";

  // Table of Contents
  const toc = extractToc(achievement.contentJson, "achievement") || [];
  const showToc = toc.length >= 2;

  const mainImage = achievement.heroImage || achievement.image || achievement.cardImage;
  const shareUrl = `https://a2icoders.com/achievements/${achievement.slug || achievement.id}`;
  const shareTitle = encodeURIComponent(achievement.title);

  // Fetch related achievements
  const publishedAchievementsRes = await achievementService.getPublished(4);
  const otherAchievements = (publishedAchievementsRes || [])
    .filter((a: any) => a.id !== achievement.id)
    .slice(0, 3);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      {/* 🟢 1. Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/achievements"
        backLabel="Achievements"
        eyebrow="Official Recognition"
        title={achievement.title}
        description={achievement.shortDesc || `Awarded by ${achievement.issuer} for outstanding excellence and technical leadership.`}
        badges={[achievement.type || "AWARD"]}
        stats={[
          { label: "Issuer", value: achievement.issuer },
          { label: "Date Received", value: displayDate },
        ]}
        imageSrc={mainImage || undefined}
        imageAlt={`${achievement.title} achievement banner`}
        imagePosition="center"
      />

      {/* 🟢 2. At A Glance Key Metrics & Verification Status */}
      <section className="container-custom mx-auto mb-16 mt-12 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 text-primary p-4 rounded-xl">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Awarding Body</I18n></p>
                <p className="text-foreground text-sm font-bold truncate max-w-[180px]">{achievement.issuer}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-primary/10 text-primary p-4 rounded-xl">
                <CalendarDays className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Date Honored</I18n></p>
                <p className="text-foreground text-sm font-bold">{displayDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-primary/10 text-primary p-4 rounded-xl">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Category</I18n></p>
                <p className="text-foreground text-sm font-bold">{achievement.type}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-emerald-500/10 text-emerald-500 p-4 rounded-xl">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Status</I18n></p>
                <p className="text-foreground text-sm font-bold"><I18n>Verified & Active</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Content Area (Two-Column Layout) */}
      <section className="container-custom px-4 sm:px-6 mb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Left Sticky Rail */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-10">
            {showToc && (
              <div className="border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Table of Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="border-l-2 border-border pl-4">
              <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Recognition</I18n>
              </p>
              <div className="flex flex-col gap-3">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-3.5 h-3.5" /></div> Twitter
                </a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-3.5 h-3.5" /></div> LinkedIn
                </a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-3.5 h-3.5" /></div> Facebook
                </a>
              </div>
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {showToc && (
              <div className="mb-8 lg:hidden border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Table of Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none font-medium prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary">
              {achievement.contentJson ? (
                <ContentRenderer content={achievement.contentJson} variant="achievement" />
              ) : (
                <p className="text-xl leading-relaxed text-foreground">{achievement.shortDesc}</p>
              )}
            </div>

            {/* Official Certificate Verification Box */}
            {achievement.certificateUrl && (
              <div className="mt-14 bg-card border border-border rounded-xl p-8 text-center flex flex-col items-center shadow-sm">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-5">
                  <FileCheck className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2"><I18n>Official Verification</I18n></h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-md">
                  <I18n>Validate the authentic credential document issued directly by</I18n> {achievement.issuer}.
                </p>
                <a
                  href={achievement.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:-translate-y-0.5"
                >
                  <I18n>View Verified Credential</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 🟢 4. Contextual Reusable Ecosystem Sections */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Leadership Word"
        title="Perspectives on excellence"
      />

      <TechnologyPreviewSection
        limit={12}
        eyebrow="Core Stack"
        title="Technologies powering this milestone"
      />

      <ProjectPreviewSection
        limit={4}
        eyebrow="Proven Delivery"
        title="Projects that contributed to this award"
      />

      <TestimonialPreviewSection
        limit={3}
        eyebrow="Endorsements"
        title="Client perspectives on our quality standards"
      />

      {/* 🟢 5. Other Recognitions Section */}
      {otherAchievements.length > 0 && (
        <section className="bg-surface-elevated/30 border-t border-border py-20 sm:py-24">
          <div className="container-custom">
            <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-2 inline-block text-xs font-bold tracking-[0.2em] uppercase">
                  <I18n>Track Record</I18n>
                </span>
                <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight">
                  <I18n>Other Recognitions & Honors</I18n>
                </h2>
              </div>
              <Link
                href="/achievements"
                className="text-primary hover:underline hidden items-center gap-1.5 text-xs font-bold uppercase tracking-wider sm:flex"
              >
                <I18n>View All Achievements</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherAchievements.map((item: any, idx: number) => (
                <ScrollReveal key={item.id} delay={idx * 100}>
                  <Link
                    href={`/achievements/${item.slug || item.id}`}
                    className="group border-border bg-card shadow-xs hover:border-primary/40 flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1"
                  >
                    {item.cardImage ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
                        <Image
                          src={item.cardImage}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="bg-surface-elevated/50 flex aspect-[16/10] w-full items-center justify-center border-b border-border">
                        <Trophy className="text-muted-foreground/30 h-10 w-10" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6">
                      <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2">
                        {item.type}
                      </span>
                      <h3 className="text-foreground group-hover:text-primary mb-3 line-clamp-2 text-lg font-bold transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mt-auto pt-4 text-xs font-medium border-t border-border truncate">
                        {item.issuer}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 🟢 6. High-Conversion Final CTA */}
      <section className="container-custom px-4 sm:px-6 mt-20 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-16 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Partner with an award-winning team</I18n>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                <I18n>Our recognitions are a reflection of the high engineering standards we bring to every client project. Let’s build your next digital capability together.</I18n>
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Start a Project</I18n>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Explore Services</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}