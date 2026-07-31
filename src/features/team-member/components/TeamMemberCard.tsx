import React from "react";
import { Shield, Briefcase } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import { cn } from "@/lib/utils";

interface TeamMemberCardProps {
  member: {
    id: string;
    role: string;
    user: {
      name?: string | null;
      avatar?: string | null;
      profile?: {
        fullName?: string | null;
        avatar?: string | null;
        experienceYears?: number | null;
        designation?: string | null;
      } | null;
    };
  };
  className?: string;
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "vertical";
  variant?: any;
}

export function TeamMemberCard({ member, className, size = "md", layout }: TeamMemberCardProps) {
  return (
    <CardEngine
      data={member}
      size={size}
      layout={layout}
      mediaPosition="top"
      imageBleed="edge-to-edge"
      shadow="md"
      className={cn("border border-border/80 hover:border-primary/50 transition-all", className)}
      config={{
        titleKey: "id",
        getTitle: (item) => item.user.profile?.fullName || item.user.name || "Unknown User",
        getImage: (item) => item.user.profile?.avatar || item.user.avatar || undefined,
        href: (item) => `/team-members/${item.id}`,
        actionLabel: "View profile",
        getMetaItems: (item) => [
          {
            icon: <Shield className="h-3.5 w-3.5" />,
            text: item.role?.toLowerCase(),
          },
          ...(item.user.profile?.experienceYears != null
            ? [
                {
                  icon: <Briefcase className="h-3.5 w-3.5" />,
                  text: `${item.user.profile.experienceYears} years exp.`,
                },
              ]
            : []),
        ],
        getBadges: (item) => (item.user.profile?.designation ? [{ label: item.user.profile.designation }] : []),
      }}
    />
  );
}
