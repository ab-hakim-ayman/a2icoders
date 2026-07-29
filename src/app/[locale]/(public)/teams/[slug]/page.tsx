import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { teamService } from "@/features/team/server";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ContentRenderer, extractToc } from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  ArrowRight,
  Users,
  Briefcase,
  Code2,
  CheckCircle2,
  Sparkles,
  User as UserIcon,
  ShieldCheck,
} from "lucide-react";
import I18n from "@/shared/components/I18n";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { BlogPreviewSection } from "@/features/blog/components/BlogPreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

function getMemberName(member: {
  user: {
    profile: { fullName: string | null } | null;
    name: string | null;
    email: string;
  };
}) {
  return member.user.profile?.fullName || member.user.name || member.user.email;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const team = await teamService.getBySlug(slug);
    const description =
      team.shortDesc || `Meet the ${team.title} engineering squad and core system architects.`;
    return {
      title: `${team.title} | Engineering Squad`,
      description,
      openGraph: {
        title: `${team.title} - Core Engineering Squad`,
        description,
        images: team.heroImage || team.ogImage ? [team.heroImage || team.ogImage || ""] : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: team.title,
        description,
        images: team.heroImage || team.ogImage ? [team.heroImage || team.ogImage || ""] : [],
      },
    };
  } catch {
    return { title: "Team Not Found" };
  }
}

export default async function PublicTeamDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let team: any;
  try {
    team = await teamService.getBySlug(slug);
  } catch {
    notFound();
  }

  const json = team.contentJson || {};
  const hasContent = Object.keys(json).length > 0;

  const rawTocItems = extractToc(json, "team") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const shareUrl = `https://a2icoders.com/teams/${team.slug}`;
  const shareTitle = encodeURIComponent(team.title);

  const formattedType = team.type
    ? team.type
        .split("_")
        .map((w: string) => w.charAt(0) + w.slice(1).toLowerCase())
        .join(" ")
    : "Core Squad";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: team.title,
    description: team.shortDesc || `${team.title} engineering squad`,
    image: team.heroImage ? [team.heroImage] : [],
  };

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🟢 1. Hero Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/teams"
        backLabel="All Squads"
        eyebrow="Engineering Practice"
        title={team.title}
        description={
          team.shortDesc ||
          `Distributed team of software architects and engineers specialized in ${team.title}.`
        }
        badges={[formattedType, "Core Practice"]}
        stats={[
          { label: "Squad Size", value: `${team.members?.length || 0} Engineers` },
          { label: "Execution Tier", value: "Enterprise" },
        ]}
        videoSrc={undefined}
        imageSrc={team.heroImage || undefined}
        imageAlt={`${team.title} squad banner`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
          >
            <I18n>Collaborate With Squad</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Telemetry Metric Strip */}
      <section className="container-custom mx-auto mt-8 mb-16 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="bg-card/60 border-border grid grid-cols-2 gap-4 rounded-xl border p-6 shadow-xs backdrop-blur-md sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Users className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Engineers</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">
                  {team.members?.length || 0} <I18n>Specialists</I18n>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Practice Type</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">{formattedType}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Operation Model</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">
                  <I18n>Dedicated Pod</I18n>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-success/10 text-success rounded-lg p-2.5">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Status</I18n>
                </p>
                <p className="text-foreground text-xs font-bold">
                  <I18n>Production Verified</I18n>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Editorial Overview & Architectural Content */}
      {hasContent && (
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

              <div className="border-border space-y-4 border-l-2 pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Share Squad</I18n>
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
                    </div>{" "}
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
                    </div>{" "}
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
                    </div>{" "}
                    Facebook
                  </a>
                </div>

                <div className="border-border border-t pt-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold tracking-wider uppercase shadow-xs transition-all"
                  >
                    <I18n>Engage Squad</I18n>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Reading Column */}
            <div className="w-full min-w-0">
              {tocItems.length > 0 && (
                <div className="border-border mb-8 border-l-2 pl-4 lg:hidden">
                  <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                    <I18n>On This Page</I18n>
                  </p>
                  <StickyTableOfContents items={tocItems} />
                </div>
              )}

              {/* Core Rich Text Content */}
              <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed prose-img:rounded-xl max-w-none font-medium">
                <ContentRenderer variant="team" content={json} />
              </div>

              {/* Mobile Share Bar */}
              <div className="border-border mt-8 flex items-center justify-between border-t pt-8 lg:hidden">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Squad:</I18n>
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
      )}

      {/* 🟢 4. Core Team Member Roster Grid */}
      <section className="bg-card/40 border-border border-y py-16 sm:py-20">
        <div className="container-custom mx-auto px-4 sm:px-6">
          <ScrollReveal className="mb-12 text-center">
            <p className="text-primary mb-2 text-xs font-bold tracking-[0.2em] uppercase">
              <I18n>Engineering Roster</I18n>
            </p>
            <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-4xl">
              <I18n>Meet the Squad Members</I18n>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(team.members || []).map((member: any, index: number) => {
              const name = getMemberName(member);
              const avatar = member.user.profile?.avatar || member.user.avatar;
              const designation =
                member.user.profile?.designation ||
                member.user.profile?.headline ||
                "Software Engineer";
              const roleTitle = member.role ? member.role.replace(/_/g, " ") : "Member";

              return (
                <ScrollReveal key={member.id} delay={index * 60}>
                  <Link
                    href={`/team-members/${member.id}`}
                    className="group bg-card border-border hover:border-primary/30 flex h-full flex-col items-center justify-between rounded-xl border p-6 text-center shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex w-full flex-col items-center">
                      <div className="border-border group-hover:border-primary/40 relative mb-4 h-20 w-20 overflow-hidden rounded-full border-2 transition-colors">
                        {avatar ? (
                          <Image
                            src={avatar}
                            alt={name}
                            fill
                            sizes="80px"
                            unoptimized
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="bg-primary/10 text-primary flex h-full w-full items-center justify-center">
                            <UserIcon className="h-8 w-8 opacity-60" />
                          </div>
                        )}
                      </div>

                      <h3 className="text-foreground group-hover:text-primary line-clamp-1 text-base font-bold tracking-tight transition-colors">
                        {name}
                      </h3>
                      <p className="text-muted-foreground mb-3 line-clamp-1 text-xs font-semibold">
                        {designation}
                      </p>

                      {member.user.profile?.bio && (
                        <p className="text-muted-foreground mb-4 line-clamp-2 text-xs leading-relaxed font-medium">
                          {member.user.profile.bio}
                        </p>
                      )}
                    </div>

                    <div className="border-border mt-auto flex w-full items-center justify-center border-t pt-4">
                      <span className="bg-primary/10 text-primary border-primary/20 rounded-md border px-3 py-1 text-xs font-bold tracking-wider uppercase">
                        {roleTitle}
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          {(team.members || []).length === 0 && (
            <div className="bg-card border-border text-muted-foreground rounded-xl border p-10 text-center text-xs font-medium">
              <I18n>No squad members listed for this practice.</I18n>
            </div>
          )}
        </div>
      </section>

      {/* 🟢 5. Systems & Projects Engineered by Squad */}
      <ProjectPreviewSection
        limit={4}
        eyebrow="Squad Deliveries"
        title={`Systems engineered by ${team.title}`}
        description="Software products, cloud infrastructure, and enterprise architectures built by this squad."
      />

      {/* 🟢 6. Technologies Stack & Tools */}
      <TechnologyPreviewSection
        limit={12}
        eyebrow="Engine Stack"
        title="Tools & frameworks leveraged by this practice"
      />

      {/* 🟢 7. Thought Leadership & Dispatches */}
      <BlogPreviewSection
        limit={4}
        eyebrow="Engineering Notes"
        title={`Articles published by ${team.title}`}
        description="Technical guides, system benchmarks, and architectural notes."
        href="/blogs"
        ctaLabel="Explore all articles"
      />

      {/* 🟢 8. Other Squads & Practice Leads */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Peer Squads"
        title="Meet our engineering leads & architects"
      />

      {/* 🟢 9. Leadership Perspectives */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Culture & Vision"
        title="Perspectives on technical craftsmanship"
      />

      {/* 🟢 10. Final High-Conversion CTA */}
      <section className="container-custom mt-16 px-4 text-center sm:px-6">
        <ScrollReveal>
          <div className="bg-card border-border relative overflow-hidden rounded-2xl border p-10 text-center shadow-xl sm:p-14">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-4xl">
                <I18n>Build with our software teams</I18n>
              </h2>
              <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                <I18n>
                  Collaborate directly with specialized engineering pods to architect, develop, and
                  deploy your core digital capabilities.
                </I18n>
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Engage Engineering Squad</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="bg-surface-elevated border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg border px-8 py-3 text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <I18n>Explore Capabilities</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}
