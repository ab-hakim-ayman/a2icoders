"use client";

import Image from "next/image";
import { ChevronRight, Shield, Briefcase } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { Link } from "@/shared/i18n";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { TeamMember } from "../types/team-member.types";

// 🎯 CVA Variance ডেফিনিশন (TeamMemberCard এর জন্য)
const teamMemberCardVariants = cva(
  "group relative flex h-full w-full flex-col overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card hover:border-border-strong hover:bg-muted/30 border rounded-xl",
        outline:
          "border-border bg-transparent hover:border-primary/50 hover:bg-primary/5 border rounded-xl",
        glass:
          "border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 border rounded-xl hover:shadow-lg",
        gradient:
          "border-border bg-gradient-to-b from-card/90 to-muted/40 hover:from-card hover:to-muted/70 border rounded-xl",
        minimal:
          "border-transparent bg-transparent hover:bg-muted/40 rounded-xl",
      },
      size: {
        sm: "p-4 gap-2",
        md: "p-6 gap-3",
        lg: "p-6 gap-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface TeamMemberCardProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof teamMemberCardVariants> {
  member: TeamMember;
  hide?: boolean;
}

export function TeamMemberCard({
  member,
  hide,
  variant,
  size,
  className,
  ...props
}: TeamMemberCardProps) {
  if (hide) return null;
  const profile = member.user.profile;
  const avatarUrl = profile?.avatar || member.user.avatar;
  const displayName = profile?.fullName || member.user.name || "Unknown User";

  return (
    <article
      className={cn(teamMemberCardVariants({ variant, size, className }))}
      {...props}
    >
      {/* 🟢 ১. টপ টিম ব্যাজ */}
      <div className="mb-2 flex items-start justify-between gap-3">
        <span className="bg-muted/60 text-muted-foreground border-border inline-flex max-w-full items-center rounded-full border px-3 py-0.5 text-xs font-semibold tracking-wider uppercase">
          <span className="truncate">{member.team?.title || "Team"}</span>
        </span>
      </div>

      {/* 🟢 ২. প্রোফাইল আভাটার ও নাম সেকশন */}
      <div className="mb-3 flex flex-col items-center justify-center text-center">
        <div className="border-border bg-muted/50 relative mb-3 h-20 w-20 shrink-0 overflow-hidden rounded-full border shadow-2xs">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName}
              fill
              unoptimized
              className="object-cover transition duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="bg-muted text-muted-foreground flex h-full w-full items-center justify-center text-lg font-bold uppercase">
              {displayName.charAt(0)}
            </div>
          )}
        </div>

        <h3 className="text-foreground line-clamp-1 font-bold tracking-tight text-base min-h-[1.5rem]">
          <Link
            href={`/team-members/${member.id}`}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {displayName}
          </Link>
        </h3>

        <p className="text-primary mt-0.5 line-clamp-1 min-h-[1.25rem] text-xs font-semibold">
          {profile?.designation || ""}
        </p>
      </div>

      {/* 🟢 ৩. মেটা ইনফো (flex-1 স্পেস লক) */}
      <div className="text-muted-foreground mb-3 flex-1 space-y-1.5 min-h-[2.5rem] text-xs">
        <div className="flex items-center gap-2">
          <Shield className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="capitalize">{member.role?.toLowerCase()}</span>
        </div>
        {profile?.experienceYears != null && (
          <div className="flex items-center gap-2">
            <Briefcase className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70" />
            <span className="truncate">
              {profile.experienceYears} <I18n>years exp.</I18n>
            </span>
          </div>
        )}
      </div>

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3">
        <div className="flex flex-wrap gap-1.5">
          {member.isVisible ? (
            <span className="border-emerald-500/20 bg-emerald-500/10 text-emerald-500 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
              <I18n>Visible</I18n>
            </span>
          ) : (
            <span className="border-amber-500/20 bg-amber-500/10 text-amber-500 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
              <I18n>Hidden</I18n>
            </span>
          )}
        </div>

        <Link
          href={`/team-members/${member.id}`}
          className="text-primary hover:text-foreground flex shrink-0 items-center gap-1 text-xs font-semibold transition-colors"
        >
          <I18n>View profile</I18n>
          <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}