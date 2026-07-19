import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { teamService } from "@/features/team/server";
import { TeamMemberPreviewSection } from "@/features/team-member";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ContentRenderer, extractToc } from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { Link } from "@/shared/i18n";
import { ArrowUpRight, User } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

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
    return {
      title: `${team.title} | Team`,
      description: team.shortDesc || `Meet the ${team.title} team at A2ICoders.`,
      openGraph: {
        title: team.title,
        description: team.shortDesc || `Meet the ${team.title} team at A2ICoders.`,
        images: team.heroImage || team.ogImage ? [team.heroImage || team.ogImage || ""] : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: team.title,
        description: team.shortDesc || `Meet the ${team.title} team at A2ICoders.`,
        images: team.heroImage || team.ogImage ? [team.heroImage || team.ogImage || ""] : [],
      },
    };
  } catch {
    return { title: "Team not found" };
  }
}

export default async function PublicTeamDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let team;
  try {
    team = await teamService.getBySlug(slug);
  } catch {
    notFound();
  }

  const json = team.contentJson || {};
  const hasContent = Object.keys(json).length > 0;
  const toc = extractToc(json, "team") || [];
  const showToc = toc.length >= 2;
  const shareUrl = `https://a2icoders.com/teams/${team.slug}`;
  const shareTitle = encodeURIComponent(team.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: team.title,
    description: team.shortDesc || `${team.title} team`,
    image: team.heroImage ? [team.heroImage] : [],
  };

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/teams"
        backLabel="Teams"
        eyebrow="Team Profile"
        title={team.title}
        description={team.shortDesc || `Meet the ${team.title} team at A2ICoders.`}
        badges={[team.type.replace(/_/g, " ")]}
        stats={[
          { label: "Members", value: String(team.members?.length || 0) },
          { label: "Role", value: "Core Team" },
        ]}
        videoSrc={undefined}
        imageSrc={team.heroImage || undefined}
        imageAlt={`${team.title} team banner`}
        imagePosition="center"
      />

      {hasContent && (
        <section className="container-custom mx-auto mt-12 mb-24 px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block sticky top-28 self-start space-y-12">
              {showToc && (
                <div className="border-border border-l pl-4">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>On This Page</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <div className="pl-4">
                <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Share Team</I18n>
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                  >
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
                      <FaTwitter className="h-4 w-4" />
                    </div>{" "}
                    Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                  >
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
                      <FaLinkedin className="h-4 w-4" />
                    </div>{" "}
                    LinkedIn
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                  >
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
                      <FaFacebook className="h-4 w-4" />
                    </div>{" "}
                    Facebook
                  </a>
                </div>
              </div>
            </aside>

            <div className="w-full min-w-0">
              {showToc && (
                <div className="border-border mb-10 border-l pl-4 lg:hidden">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>On This Page</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <ScrollReveal delay={200}>
                <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                  <ContentRenderer variant="team" content={json} />
                </div>
              </ScrollReveal>

              {/* Mobile Share */}
              <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Team:</I18n>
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



      {/* Member Roster Grid */}
      <section className="bg-muted/30 border-border border-y py-20 sm:py-28">
        <div className="container-custom">
          <ScrollReveal className="mb-16 text-center">
            <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
              <I18n>Meet the Experts</I18n>
            </span>
            <h2 className="text-foreground text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              <I18n>Team Roster</I18n>
            </h2>
          </ScrollReveal>

          <div className="3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {(team.members || []).map((member, index) => (
              <ScrollReveal key={member.id} delay={index * 50} className="flex h-full">
                <div className="group bg-surface-elevated border-border shadow-soft hover:shadow-soft-hover flex w-full flex-col items-center rounded-none border p-6 text-center transition-all duration-300 sm:rounded-lg sm:p-8">
                  <div className="border-background relative mb-6 h-28 w-28 overflow-hidden rounded-full border-4 shadow-md sm:h-32 sm:w-32">
                    {member.user.profile?.avatar || member.user.avatar ? (
                      <Image
                        src={member.user.profile?.avatar || member.user.avatar || ""}
                        alt={getMemberName(member)}
                        fill
                        sizes="128px"
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="bg-muted text-muted-foreground flex h-full w-full items-center justify-center">
                        <User className="h-10 w-10 opacity-50" />
                      </div>
                    )}
                  </div>

                  <div className="flex w-full flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-foreground group-hover:text-primary mb-1 text-xl font-bold tracking-tight transition-colors">
                        {getMemberName(member)}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm font-medium">
                        {member.user.profile?.designation ||
                          member.user.profile?.headline ||
                          "Team Member"}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-col gap-4">
                      {member.user.profile?.bio && (
                        <p className="text-muted-foreground line-clamp-3 text-xs leading-relaxed">
                          {member.user.profile.bio}
                        </p>
                      )}

                      <div className="border-border/50 flex flex-wrap items-center justify-center gap-2 border-t pt-4">
                        <span className="bg-primary/5 text-primary border-primary/10 rounded-full border px-3 py-1.5 text-[9px] font-bold tracking-widest uppercase">
                          {member.role.replace(/_/g, " ")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            {(team.members || []).length === 0 && (
              <div className="border-border bg-surface-elevated text-muted-foreground shadow-soft col-span-full rounded-none border p-12 text-center sm:rounded-xl">
                <I18n>No team members to display.</I18n>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="bg-background">
        <TeamMemberPreviewSection />
      </div>

      {/* Final CTA */}
      <section className="border-border bg-background border-t py-16 sm:py-24">
        <div className="container-custom px-4 text-center sm:px-6">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand relative flex flex-col items-center justify-center overflow-hidden rounded-none border border-transparent px-8 py-16 text-center sm:rounded-lg sm:py-20">
              <div className="bg-primary/20 absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/2 rounded-full blur-3xl"></div>
              <div className="bg-primary/20 absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/2 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-black tracking-tight md:text-5xl">
                  <I18n>Want to collaborate with this team?</I18n>
                </h2>
                <p className="text-background/80 mx-auto mt-6 max-w-xl text-sm leading-relaxed font-medium md:text-lg">
                  <I18n>
                    Our experts are ready to bring your vision to life. Let&apos;s discuss your
                    project requirements today.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
                  >
                    <span>
                      <I18n>Start a Conversation</I18n>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="bg-background/10 hover:bg-background/20 text-background border-background/20 inline-flex items-center gap-2 rounded-md border px-8 py-4 text-sm font-bold backdrop-blur-sm transition-all"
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
