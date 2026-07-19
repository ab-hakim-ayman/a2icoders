"use client";
import Image from "next/image";
import { ChevronRight, Shield, Briefcase } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { TeamMember } from "../types/team-member.types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const profile = member.user.profile;
  const avatarUrl = profile?.avatar || member.user.avatar;
  const displayName = profile?.fullName || member.user.name || "Unknown User";

  return (
    <article className="group hover:border-border-strong border-border bg-card hover:bg-muted relative flex h-full min-h-[420px] w-full flex-col overflow-hidden border p-6 shadow-sm transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md">
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="border-border bg-muted text-muted-foreground inline-flex max-w-full items-center rounded-full border px-3.5 py-1.5 text-[10px] font-semibold tracking-wider uppercase">
          <span className="truncate">{member.team.title}</span>
        </span>
      </div>

      <div className="mb-6 flex flex-col items-center justify-center text-center">
        <div className="border-border bg-muted relative mb-4 h-24 w-24 shrink-0 overflow-hidden rounded-full border">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName}
              fill
              unoptimized
              className="object-cover transition duration-500 group-hover:scale-110 rounded-md"
            />
          ) : (
            <div className="bg-muted text-muted-foreground flex h-full w-full items-center justify-center text-xl font-bold uppercase">
              {displayName.charAt(0)}
            </div>
          )}
        </div>

        <h3 className="text-foreground line-clamp-1 text-xl font-semibold">
          <Link
            href={`/team-members/${member.id}`}
            className="hover:text-primary before:absolute before:inset-0 before:content-['']"
          >
            {displayName}
          </Link>
        </h3>

        {profile?.designation && (
          <p className="text-primary mt-1 line-clamp-1 text-sm font-medium">
            {profile.designation}
          </p>
        )}
      </div>

      <div className="text-muted-foreground mb-6 flex-1 space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 shrink-0" />
          <span className="capitalize">{member.role.toLowerCase()}</span>
        </div>
        {profile?.experienceYears != null && (
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {profile.experienceYears} <I18n>years</I18n>
            </span>
          </div>
        )}
      </div>

      <div className="border-border/70 relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <div className="flex flex-wrap gap-2">
          {member.isVisible ? (
            <span className="border-success/20 bg-success/10 text-success inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold">
              <I18n>Visible</I18n>
            </span>
          ) : (
            <span className="border-warning/20 bg-warning/10 text-warning inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold">
              <I18n>Hidden</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/team-members/${member.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors"
        >
          <I18n>View profile</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
