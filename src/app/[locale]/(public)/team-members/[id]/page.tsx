import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { teamMemberService } from "@/features/team-member/server";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  Users,
  Briefcase,
  Code2,
  Mail,
  CheckCircle2,
  Globe,
  User as UserIcon,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import I18n from "@/shared/components/I18n";

// 🎯 Universal Ecosystem Components Integration
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { BlogPreviewSection } from "@/features/blog/components/BlogPreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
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
  const { id } = await params;
  try {
    const member = await teamMemberService.getById(id);
    const name = getMemberName(member);
    const designation = member.user.profile?.designation || member.role;
    const title = `${name} | ${designation} - Engineering Squad`;
    const description =
      member.user.profile?.bio || `${name} is an active contributor on our software team.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images:
          member.user.profile?.avatar || member.user.avatar
            ? [member.user.profile?.avatar || member.user.avatar || ""]
            : [],
      },
    };
  } catch {
    return { title: "Team Member Not Found" };
  }
}

export default async function PublicTeamMemberDetailPage({ params }: PageProps) {
  const { id } = await params;

  let member;
  try {
    member = await teamMemberService.getById(id);
  } catch {
    notFound();
  }

  const profile = member.user.profile;

  const socialLinks = [
    { label: "GitHub", url: profile?.githubUrl, icon: FaGithub },
    { label: "LinkedIn", url: profile?.linkedinUrl, icon: FaLinkedin },
    { label: "Portfolio", url: profile?.portfolioUrl, icon: Globe },
  ].filter((item) => Boolean(item.url));

  const formattedRole = member.role
    .split("_")
    .map((word: string) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");

  const formattedTeamType = member.team.type
    .split("_")
    .map((word: string) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      {/* 🟢 1. Hero Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/team-members"
        backLabel="All Engineers"
        eyebrow={formattedTeamType}
        title={getMemberName(member)}
        description={
          profile?.bio ||
          profile?.headline ||
          `Software Engineer & Architect within ${member.team.title}.`
        }
        badges={[formattedRole, member.team.title]}
        stats={[
          { label: "Squad", value: member.team.title },
          { label: "Role Tier", value: formattedRole },
        ]}
        videoSrc={undefined}
        imageSrc={profile?.avatar || member.user.avatar || undefined}
        imageAlt={`${getMemberName(member)} profile avatar`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
          >
            <I18n>Collaborate with Squad</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Corporate Telemetry Strip */}
      <section className="container-custom mx-auto mt-8 mb-16 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="bg-card/60 border-border grid grid-cols-2 gap-4 rounded-xl border p-6 shadow-xs backdrop-blur-md sm:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Users className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Squad</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">{member.team.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Designation</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">
                  {profile?.designation || formattedRole}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary rounded-lg p-2.5">
                <Code2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs font-bold tracking-widest uppercase">
                  <I18n>Skills</I18n>
                </p>
                <p className="text-foreground truncate text-xs font-bold">
                  {profile?.skills?.length || 0} <I18n>Verified</I18n>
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
                  <I18n>Active Contributor</I18n>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Profile Information & Social Directory */}
      <section className="container-custom mb-20 px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left Block: Bio & Contact Metadata */}
          <ScrollReveal>
            <div className="bg-card border-border space-y-6 rounded-xl border p-6 shadow-2xs sm:p-8">
              <div>
                <span className="text-primary mb-1 block text-xs font-bold tracking-[0.2em] uppercase">
                  <I18n>Professional Profile</I18n>
                </span>
                <h2 className="text-foreground text-xl font-bold tracking-tight">
                  {getMemberName(member)}
                </h2>
                {profile?.headline && (
                  <p className="text-muted-foreground mt-1 text-xs font-medium">
                    {profile.headline}
                  </p>
                )}
              </div>

              {profile?.bio && (
                <p className="text-muted-foreground border-border border-t pt-4 text-sm leading-relaxed">
                  {profile.bio}
                </p>
              )}

              {/* Skills Badge Tags */}
              {profile?.skills && profile.skills.length > 0 && (
                <div className="border-border space-y-3 border-t pt-6">
                  <span className="text-foreground block text-xs font-bold tracking-wider uppercase">
                    <I18n>Core Competencies</I18n>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill: any) => (
                      <span
                        key={skill.id}
                        className="bg-primary/10 text-primary border-primary/20 rounded-md border px-3 py-1 text-xs font-bold"
                      >
                        {skill.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Directives */}
              <div className="border-border space-y-3 border-t pt-6 text-xs">
                {member.user.email && (
                  <div className="flex items-center justify-between py-1">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Mail className="text-primary h-3.5 w-3.5" /> <I18n>Email</I18n>
                    </span>
                    <span className="text-foreground font-semibold">{member.user.email}</span>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Block: Social Links & Squad Info */}
          <ScrollReveal delay={100}>
            <div className="bg-card border-border space-y-6 rounded-xl border p-6 shadow-2xs sm:p-8">
              <div>
                <span className="text-primary mb-1 block text-xs font-bold tracking-[0.2em] uppercase">
                  <I18n>Squad & Networks</I18n>
                </span>
                <h3 className="text-foreground text-lg font-bold">
                  <I18n>Public Profiles & Channels</I18n>
                </h3>
              </div>

              <div className="space-y-3">
                {socialLinks.length > 0 ? (
                  socialLinks.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={idx}
                        href={item.url!}
                        target="_blank"
                        rel="noreferrer"
                        className="group bg-surface-elevated hover:bg-card border-border hover:border-primary/40 flex items-center justify-between rounded-lg border p-4.5 transition-all"
                      >
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 text-primary rounded-md p-2">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="text-foreground group-hover:text-primary text-xs font-bold transition-colors">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="text-muted-foreground group-hover:text-primary h-4 w-4 transition-colors" />
                      </a>
                    );
                  })
                ) : (
                  <p className="text-muted-foreground text-xs">
                    <I18n>No external social links listed.</I18n>
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 🟢 4. Projects Engineered by Squad */}
      <Suspense
        fallback={
          <div className="container-custom bg-muted mb-20 h-48 w-full animate-pulse rounded-xl" />
        }
      >
        <ProjectPreviewSection
          limit={4}
          eyebrow="Software Deliveries"
          title={`Production products built by ${member.team.title}`}
          description="Systems, platforms, and architectures built by our engineering squad."
        />
      </Suspense>

      {/* 🟢 5. Core Technologies Employed */}
      <Suspense
        fallback={
          <div className="container-custom bg-muted mb-20 h-48 w-full animate-pulse rounded-xl" />
        }
      >
        <TechnologyPreviewSection
          limit={12}
          eyebrow="Engine Stack"
          title="Tools & frameworks used across our engineering teams"
        />
      </Suspense>

      {/* 🟢 6. Thought Leadership Dispatches */}
      <Suspense
        fallback={
          <div className="container-custom bg-muted mb-20 h-48 w-full animate-pulse rounded-xl" />
        }
      >
        <BlogPreviewSection
          limit={4}
          eyebrow="Engineering Dispatches"
          title="Technical articles & architectural guidelines"
          description="Deep dive insights and benchmarks published by our senior architecture team."
          href="/blogs"
          ctaLabel="Explore all articles"
        />
      </Suspense>

      {/* 🟢 7. Fellow Squad Peers */}
      <Suspense
        fallback={
          <div className="container-custom bg-muted mb-20 h-48 w-full animate-pulse rounded-xl" />
        }
      >
        <TeamMemberPreviewSection
          limit={4}
          eyebrow="Squad Colleagues"
          title="Meet other engineering leads & peers"
        />
      </Suspense>

      {/* 🟢 8. Leadership Perspectives */}
      <Suspense
        fallback={
          <div className="container-custom bg-muted mb-20 h-48 w-full animate-pulse rounded-xl" />
        }
      >
        <PublicQuotePreviewSection
          limit={2}
          eyebrow="Culture & Vision"
          title="Perspectives on engineering excellence & craftsmanship"
        />
      </Suspense>

      {/* 🟢 9. Final Action CTA */}
      <section className="container-custom mt-16 px-4 text-center sm:px-6">
        <ScrollReveal>
          <div className="bg-card border-border relative overflow-hidden rounded-2xl border p-10 text-center shadow-xl sm:p-14">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <h2 className="text-foreground text-2xl font-bold tracking-tight sm:text-4xl">
                <I18n>Build with our software team</I18n>
              </h2>
              <p className="text-muted-foreground text-xs leading-relaxed sm:text-sm">
                <I18n>
                  Collaborate directly with senior software architects and developers to build,
                  scale, and deploy your enterprise software.
                </I18n>
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Start a Project</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/team-members"
                  className="bg-surface-elevated border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg border px-8 py-3 text-xs font-bold tracking-wider uppercase transition-all"
                >
                  <I18n>Browse All Engineers</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}
