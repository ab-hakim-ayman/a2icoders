"use client";

import { Shield, Briefcase } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { TeamMember } from "../types/team-member.types";
import I18n from "@/shared/components/I18n";

export interface TeamMemberCardProps extends React.HTMLAttributes<HTMLElement> {
  member: TeamMember;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function TeamMemberCard({
  member,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: TeamMemberCardProps) {
  if (hide || !member) return null;

  const config: CardConfig<TeamMember> = {
    href: `/team-members/${member.id}`,
    titleKey: "id",
    getTitle: (m) => m.user.profile?.fullName || m.user.name || "Unknown User",
    getImage: (m) => m.user.profile?.avatar || m.user.avatar || undefined,
    actionLabel: "View profile",
    getMetaItems: (m) => [
      {
        icon: <Shield className="h-3.5 w-3.5" />,
        text: m.role?.toLowerCase(),
      },
      ...(m.user.profile?.experienceYears != null
        ? [
            {
              icon: <Briefcase className="h-3.5 w-3.5" />,
              text: `${m.user.profile.experienceYears} years exp.`,
            },
          ]
        : []),
    ],
    getBadges: (m) => (m.user.profile?.designation ? [{ label: m.user.profile.designation }] : []),
  };

  return (
    <CardEngine
      data={member}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
