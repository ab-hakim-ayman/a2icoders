"use client";

import { useMemo } from "react";
import Image from "next/image";
import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import { usePublishedTeamMembers } from "../hooks/useTeamMember";
import type { TeamMember } from "../types/team-member.types"; // 👈 আপনার প্রজেক্টের TeamMember টাইপ নিশ্চিত করুন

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

  // 🟢 ১. যেকোনো Details Page থেকে কাস্টম টিম মেম্বার অ্যারে পাস করার প্রপ্স
  items?: TeamMember[];
  members?: TeamMember[]; // Legacy prop alias

  // 🟢 ২. কাস্টম হেডার কনফিগারেশন প্রপ্স
  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
  hideHeader?: boolean;
}

export function TeamMemberPreviewSection({
  limit = 4,
  items: externalItems,
  members: legacyMembers,
  eyebrow = "Public team profiles",
  title = "A few of the people behind execution and leadership.",
  description = "These preview cards stay compact and clickable, while the full team-members page handles broader storytelling and profile discovery.",
  href = "/team-members",
  ctaLabel = "Explore all profiles",
  hideHeader = false,
}: TeamMemberPreviewSectionProps) {
  const requestedLimit = Math.max(limit, 1);
  const initialItems = externalItems || legacyMembers;

  // 🎯 যদি বাইর থেকে items/members না আসে, কেবল তখনই API ফেচ হবে
  const shouldFetch = !initialItems;

  const { data, isLoading: isApiLoading, error } = usePublishedTeamMembers(
    shouldFetch ? { limit: requestedLimit } : undefined
  );

  const members = useMemo<TeamMember[]>(() => {
    if (initialItems) {
      return [...initialItems]
        .filter((member: any) => member.isVisible ?? true)
        .slice(0, requestedLimit);
    }

    const rawList = (data?.data || (Array.isArray(data) ? data : [])) as TeamMember[];
    return [...rawList]
      .filter((member: any) => member.isVisible ?? true)
      .slice(0, requestedLimit);
  }, [initialItems, data, requestedLimit]);

  const isLoading = shouldFetch && isApiLoading;

  if (isLoading) {
    return (
      <section className="bg-background relative isolate w-full overflow-hidden py-6 sm:py-8">
        <div className="container-custom">
          {!hideHeader && (
            <div className="mb-10 space-y-2">
              <div className="bg-surface-elevated/50 h-10 w-56 animate-pulse rounded" />
              <div className="bg-surface-elevated/50 h-4 w-72 animate-pulse rounded" />
            </div>
          )}

          <div className="mt-10 flex w-full flex-wrap items-stretch justify-center gap-5">
            {Array.from({ length: Math.min(requestedLimit, 4) }).map((_, index) => (
              <div
                key={index}
                className="border-border bg-surface-elevated/40 min-h-[400px] w-full shrink-0 animate-pulse rounded-none border sm:w-[calc(50%-12px)] sm:rounded-xl lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 🎯 এরর থাকলে বা কোনো মেম্বার ডাটা না থাকলে পুরো সেকশনটি অটোমেটিক হাইড থাকবে
  if ((shouldFetch && error) || members.length === 0) return null;

  return (
    <section className="bg-background relative isolate w-full overflow-hidden py-6 sm:py-8">
      <div className="container-custom">
        {!hideHeader && (
          <PreviewSectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            href={href}
            ctaLabel={ctaLabel}
          />
        )}

        <div className="mt-10 flex w-full flex-wrap items-stretch justify-center gap-5">
          {members.map((member: any, index: number) => {
            const displayName = getMemberName(member);
            const designation = getMemberDesignation(member);

            return (
              <Link
                key={member.id ? String(member.id) : index}
                href={`/team-members/${member.id}`}
                className="group border-border bg-background flex w-full shrink-0 flex-col overflow-hidden rounded-xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              >
                <div className="bg-surface-elevated/40 relative aspect-[1/1.08] overflow-hidden">
                  {member.user?.profile?.avatar || member.user?.avatar ? (
                    <Image
                      src={member.user?.profile?.avatar || member.user?.avatar || ""}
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
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {member.role && (
                      <span className="border-border bg-surface-elevated/40 text-muted-foreground inline-flex rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.18em] uppercase">
                        {member.role
                          .split("_")
                          .map((word: string) => word.charAt(0) + word.slice(1).toLowerCase())
                          .join(" ")}
                      </span>
                    )}
                  </div>
                  <h3 className="text-foreground group-hover:text-primary mt-4 min-h-13 text-xl font-semibold tracking-[-0.04em] transition-colors">
                    {displayName}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm font-medium">
                    {truncate(designation, 52)}
                  </p>
                  {member.team?.title && (
                    <p className="text-muted-foreground mt-3 text-sm">{member.team.title}</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}