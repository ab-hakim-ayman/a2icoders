"use client";

import I18n from "@/shared/components/I18n";

import Image from "next/image";
import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { usePublishedTeamMembers } from "../hooks/useTeamMember";

function getMemberName(member: {
  user: {
    profile: { fullName: string | null } | null;
    name: string | null;
    email: string;
  };
}) {
  return member.user.profile?.fullName || member.user.name || member.user.email;
}

function getMemberDesignation(member: {
  user: {
    profile: {
      designation: string | null;
      headline: string | null;
      department?: string | null;
    } | null;
  };
}) {
  return (
    member.user.profile?.designation ||
    member.user.profile?.headline ||
    member.user.profile?.department ||
    "Team member"
  );
}

function truncate(input: string, maxLength: number) {
  if (input.length <= maxLength) {
    return input;
  }

  return `${input.slice(0, maxLength).trimEnd()}...`;
}

interface TeamMemberPreviewSectionProps {
  limit?: number;
}

export function TeamMemberPreviewSection({ limit = 4 }: TeamMemberPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedTeamMembers({ limit });

  if (isLoading) {
    return (
      <section className="bg-background relative isolate w-full overflow-hidden py-6 sm:py-8">
        <div className="container-custom">
          <div className="bg-surface-elevated/50 mb-4 h-10 w-56 animate-pulse rounded" />
          <div className="bg-surface-elevated/50 mb-10 h-4 w-72 animate-pulse rounded" />

          <div className="mt-10 grid w-full grid-cols-1 md:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-5">
            {[1, 2, 3, 4].map((_, idx) => (
              <div
                key={idx}
                className="w-full border-border bg-surface-elevated/40 h-[400px] animate-pulse rounded-none sm:rounded-xl border"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) return null;

  const members = (data?.data || []).filter((member) => member.isVisible);

  if (members.length === 0) return null;

  return (
    <section className="bg-background relative isolate w-full overflow-hidden py-6 sm:py-8">
      <div className="container-custom">
        <PreviewSectionHeader
          eyebrow="Public team profiles"
          title="A few of the people behind execution and leadership."
          description="These preview cards stay compact and clickable, while the full team-members page handles broader storytelling and profile discovery."
          href="/team-members"
          ctaLabel="Explore all profiles"
        />

        <div className="mt-10 grid w-full grid-cols-1 md:grid-cols-2 xl:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-5">
          {members.map((member) => {
            const displayName = getMemberName(member);
            const designation = getMemberDesignation(member);

            return (
              <Link
                key={member.id}
                href={`/team-members/${member.id}`}
                className="w-full group border-border bg-background flex h-full flex-col overflow-hidden rounded-xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="bg-surface-elevated/40 relative aspect-[1/1.08] overflow-hidden">
                  {member.user.profile?.avatar || member.user.avatar ? (
                    <Image
                      src={member.user.profile?.avatar || member.user.avatar || ""}
                      alt={displayName}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 768px) 40vw, 100vw"
                      unoptimized
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="bg-surface-elevated/40 text-muted-foreground flex h-full w-full items-center justify-center text-4xl font-semibold">
                      {displayName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex flex-wrap gap-2">
                    <span className="border-border bg-surface-elevated/40 text-muted-foreground inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase">
                      {member.role
                        .split("_")
                        .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
                        .join(" ")}
                    </span>
                  </div>
                  <h3 className="text-foreground group-hover:text-primary mt-4 min-h-13 text-xl font-semibold tracking-[-0.04em] transition-colors">
                    {displayName}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm font-medium">
                    {truncate(designation, 52)}
                  </p>
                  <p className="text-muted-foreground mt-3 text-sm">{member.team.title}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
