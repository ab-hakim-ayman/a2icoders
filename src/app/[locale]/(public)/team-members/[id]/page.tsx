"use client";

import { useTeamMember } from "@/features/team-member";
import { TeamPreviewSection } from "@/features/team";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { ArrowRight, Link as LinkIcon } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";

function getMemberName(member: {
  user: {
    profile: { fullName: string | null } | null;
    name: string | null;
    email: string;
  };
}) {
  return member.user.profile?.fullName || member.user.name || member.user.email;
}

export default function PublicTeamMemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useTeamMember(id);

  if (isLoading)
    return (
      <div className="container-custom py-10">
        <div className="border-border bg-surface-elevated text-muted-foreground rounded-none sm:rounded-xl border p-8 text-sm shadow-md">
          <>
            <I18n>teammembers.page.team-members.[id].page.loading</I18n>
          </>
        </div>
      </div>
    );
  if (error || !data?.data)
    return (
      <div className="container-custom py-10">
        <div className="bg-destructive/10 text-destructive border-destructive/20 rounded-none sm:rounded-xl border p-6 px-4 py-3 text-sm">
          <>
            <I18n>teammembers.page.team-members.[id].page.notFound</I18n>
          </>
        </div>
      </div>
    );

  const member = data.data;
  const profile = member.user.profile;
  const socialLinks = {
    github: profile?.githubUrl,
    linkedin: profile?.linkedinUrl,
    portfolio: profile?.portfolioUrl,
    facebook: profile?.facebookUrl,
  };

  return (
    <>
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/team-members"
        backLabel="teammembers.page.team-members.[id].page.detailBack"
        eyebrow={member.team.type
          .split("_")
          .map((word: string) => word.charAt(0) + word.slice(1).toLowerCase())
          .join(" ")}
        title={getMemberName(member)}
        description={profile?.bio || "teammembers.page.team-members.[id].page.noBio"}
        badges={[]}
        stats={[
          { label: "Team", value: member.team.title },
          { label: "Role", value: member.role
              .split("_")
              .map((word: string) => word.charAt(0) + word.slice(1).toLowerCase())
              .join(" ") }
        ]}
        videoSrc={undefined}
        imageSrc={profile?.avatar || member.user.avatar || undefined}
        imageAlt={`${getMemberName(member)} profile`}
        imagePosition="center"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="border-border/70 bg-background/50 text-foreground/70 inline-flex items-center rounded-full border px-4 py-2 text-sm">
            {profile?.designation ||
              profile?.headline ||
              "teammembers.page.team-members.[id].page.noBio"}
          </span>
          <span className="border-border/70 bg-background/50 text-foreground/70 inline-flex items-center rounded-full border px-4 py-2 text-sm">
            {member.role
              .split("_")
              .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
              .join(" ")}
          </span>
        </div>
      </FeatureDetailsBanner>

      <section className="bg-muted py-16 sm:py-20">
        <div className="container-custom grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start 3xl:grid-cols-5 5xl:grid-cols-8">
          <div className="ui-reveal-up ui-reveal-delay-1 border-border bg-background rounded-none sm:rounded-xl border p-6 sm:p-8">
            <h2 className="text-foreground text-2xl font-semibold tracking-[-0.03em]">
              <>
                <I18n>teammembers.page.team-members.[id].page.profile</I18n>
              </>
            </h2>
            <div className="text-muted-foreground mt-6 space-y-4 text-sm">
              <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
                <span className="text-muted-foreground">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.detailTeam</I18n>
                  </>
                </span>
                <span>{member.team.title}</span>
              </div>
              <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
                <span className="text-muted-foreground">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.detailTeamType</I18n>
                  </>
                </span>
                <span>
                  {member.team.type
                    .split("_")
                    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
                    .join(" ")}
                </span>
              </div>
              <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
                <span className="text-muted-foreground">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.detailRole</I18n>
                  </>
                </span>
                <span>
                  {member.role
                    .split("_")
                    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
                    .join(" ")}
                </span>
              </div>
              <div className="border-border flex items-center justify-between gap-4 border-b pb-4">
                <span className="text-muted-foreground">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.detailEmail</I18n>
                  </>
                </span>
                <span>
                  {member.user.email || "teammembers.page.team-members.[id].page.notAvailable"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.detailPhone</I18n>
                  </>
                </span>
                <span>
                  {member.user.phone || "teammembers.page.team-members.[id].page.notAvailable"}
                </span>
              </div>
            </div>
            {profile?.skills?.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="bg-muted text-muted-foreground rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {skill.title}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="ui-reveal-up ui-reveal-delay-2 border-border bg-background rounded-none sm:rounded-xl border p-6 sm:p-8">
            <div className="text-muted-foreground flex items-center gap-2 text-[10px] font-semibold tracking-[0.3em] uppercase">
              <LinkIcon className="h-4 w-4" />
              <>
                <I18n>teammembers.page.team-members.[id].page.socialLinks</I18n>
              </>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              {Object.entries(socialLinks).map(([key, value]) => (
                <div
                  key={key}
                  className="border-border bg-muted /80 flex items-center justify-between gap-3 rounded-none sm:rounded-xl border px-4 py-4"
                >
                  <span className="text-muted-foreground font-medium capitalize">{key}</span>
                  {value ? (
                    <a
                      href={value}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary inline-flex items-center gap-2 font-semibold"
                    >
                      <>
                        <I18n>teammembers.page.team-members.[id].page.open</I18n>
                      </>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">
                      <>
                        <I18n>teammembers.page.team-members.[id].page.notAvailable</I18n>
                      </>
                    </span>
                  )}
                </div>
              ))}
              {!Object.values(socialLinks).some(Boolean) ? (
                <div className="text-muted-foreground text-sm">
                  <>
                    <I18n>teammembers.page.team-members.[id].page.noSocialLinks</I18n>
                  </>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <TeamPreviewSection />
    </>
  );
}
