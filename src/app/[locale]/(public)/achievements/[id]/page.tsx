import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Award, CalendarDays, ShieldCheck, BadgeCheck, FileCheck, ArrowUpRight } from "lucide-react";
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
import {
  StickyTableOfContents,
} from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getAchievement(id: string) {
  const achievement = await achievementService.getById(id);
  if (achievement.status !== "PUBLISHED") notFound();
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
    return { title: "Achievement" };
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

  // TOC
  const toc = extractToc(achievement.contentJson, "achievement") || [];
  const showToc = toc.length >= 2;

  const mainImage = achievement.heroImage || achievement.image || achievement.cardImage;
  const shareUrl = `https://a2icoders.com/achievements/${achievement.slug || achievement.id}`;
  const shareTitle = encodeURIComponent(achievement.title);

  // Fetch related achievements
  const publishedAchievementsRes = await achievementService.getPublished(4);
  const otherAchievements = publishedAchievementsRes
    .filter((a: any) => a.id !== achievement.id)
    .slice(0, 3);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/achievements"
        backLabel="Achievements"
        eyebrow="Official Recognition"
        title={achievement.title}
        description={`Awarded by ${achievement.issuer} for outstanding excellence and industry leadership.`}
        badges={["Award"]}
        stats={[
          { label: "Issuer", value: achievement.issuer },
          { label: "Date", value: displayDate },
        ]}
        videoSrc={undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${achievement.title} achievement banner`}
        imagePosition="center"
      />

      {/* At A Glance Metrics Grid */}
      <section className={`container-custom mx-auto mb-20 mt-12 px-4 sm:px-6`}>
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 bg-surface-elevated border border-border rounded-none sm:rounded-xl p-8 md:p-12 shadow-soft">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Awarding Body</I18n></span>
              </div>
              <p className="text-foreground text-lg font-bold">{achievement.issuer}</p>
            </div>
            
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4" />
                <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Date Received</I18n></span>
              </div>
              <p className="text-foreground text-lg font-bold">{displayDate}</p>
            </div>
            
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground">
                <BadgeCheck className="h-4 w-4" />
                <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Recognition Type</I18n></span>
              </div>
              <p className="text-foreground text-lg font-bold">{achievement.type}</p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Content Area (Two-Column Layout) */}
      <section className="container-custom px-4 sm:px-6 mb-24">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
          
          {/* Left Rail (Sticky TOC & Share) */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-12">
            {showToc && (
              <div className="border-l border-border pl-4">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="pl-4">
              <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                <I18n>Share Recognition</I18n>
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
                  <I18n>Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}
            
            <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
              {achievement.contentJson ? (
                <ContentRenderer content={achievement.contentJson} variant="achievement" />
              ) : (
                <p className="text-xl leading-relaxed text-foreground">{achievement.shortDesc}</p>
              )}
            </div>

            {/* Official Verification (Certificate) */}
            {achievement.certificateUrl && (
              <div className="mt-16 bg-muted/30 border border-border rounded-none sm:rounded-xl p-8 sm:p-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-background rounded-full border border-border flex items-center justify-center shadow-soft mb-6">
                  <FileCheck className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Official Verification</h3>
                <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                  View the official certificate or verification document provided by {achievement.issuer}.
                </p>
                <a 
                  href={achievement.certificateUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                >
                  <I18n>View Official Certificate</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}

            {/* Mobile Share */}
            <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Recognition:</I18n>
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

      {/* Other Recognitions */}
      {otherAchievements.length > 0 && (
        <section className="bg-muted/30 border-y border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                  <I18n>Track Record</I18n>
                </span>
                <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                  <I18n>Other Recognitions</I18n>
                </h2>
              </div>
              <Link
                href="/achievements"
                className="text-primary hover:text-primary-hover hidden items-center gap-2 font-bold tracking-wider uppercase text-xs transition-colors sm:flex"
              >
                <I18n>View All Achievements</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {otherAchievements.map((otherAchievement: any, idx: number) => (
                <ScrollReveal key={otherAchievement.id} delay={idx * 100}>
                  <Link
                    href={`/achievements/${otherAchievement.id}`}
                    className="group border-border bg-card shadow-soft hover:shadow-soft-hover ui-card-hover flex h-full flex-col overflow-hidden rounded-2xl border transition-all"
                  >
                    {otherAchievement.cardImage ? (
                      <div className="bg-muted relative aspect-[16/10] w-full overflow-hidden border-b border-border/50">
                        <Image
                          src={otherAchievement.cardImage}
                          alt={otherAchievement.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="bg-muted/50 flex aspect-[16/10] w-full items-center justify-center border-b border-border/50">
                        <Award className="text-muted-foreground/30 h-10 w-10" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 lg:p-8">
                      <div className="text-primary mb-4 flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase border border-primary/20 bg-primary/5 w-fit px-3 py-1.5 rounded-full">
                        {otherAchievement.type}
                      </div>
                      <h3 className="text-foreground group-hover:text-primary mb-4 line-clamp-2 text-xl font-bold leading-tight transition-colors">
                        {otherAchievement.title}
                      </h3>
                      <div className="mt-auto pt-4 border-t border-border/50">
                        <p className="text-muted-foreground flex items-center gap-3 text-sm font-medium">
                          <ShieldCheck className="text-foreground/50 h-4 w-4" />
                          <span className="truncate">{otherAchievement.issuer}</span>
                        </p>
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
      <section className="bg-background py-16 sm:py-24">
        <div className="container-custom px-4 sm:px-6 text-center">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand ui-reveal-up flex flex-col items-center justify-center rounded-[2rem] border border-transparent px-8 py-16 sm:py-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
              
              <div className="relative z-10">
                <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                  <I18n>See our expertise in action</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                  <I18n>
                    Our recognitions are a byproduct of the incredible value we deliver to our clients every day. Discover how we can help your business grow.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/case-studies"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                  >
                    <span><I18n>View Case Studies</I18n></span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                  >
                    <I18n>Explore Services</I18n>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
