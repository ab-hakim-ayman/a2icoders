"use client";

import { Briefcase } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import type { ProfileRecord } from "../types/profile.types";

export interface ProfileCardProps extends React.HTMLAttributes<HTMLElement> {
  profile: ProfileRecord;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function ProfileCard({
  profile,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: ProfileCardProps) {
  if (hide || !profile) return null;

  const config: CardConfig<ProfileRecord> = {
    href: `/profiles/${profile.id}`,
    titleKey: "id",
    getTitle: (p) => p.fullName || "Untitled profile",
    descriptionKey: "bio" as any,
    actionLabel: "View profile",
    getMetaItems: (p) => [
      ...(p.designation || p.headline
        ? [
            {
              icon: <Briefcase className="h-3.5 w-3.5" />,
              text: p.designation || p.headline || "",
            },
          ]
        : []),
    ],
    getBadges: (p) => (p.experienceYears != null ? [{ label: `${p.experienceYears} yrs` }] : []),
  };

  return (
    <CardEngine
      data={profile}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
