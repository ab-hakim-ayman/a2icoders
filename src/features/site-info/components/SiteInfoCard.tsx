"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { FormattedDate } from "@/shared/components/FormattedDate";
import { SiteInfoRecord } from "../types/site-info.types";

export interface SiteInfoCardProps extends React.HTMLAttributes<HTMLElement> {
  siteInfo: SiteInfoRecord;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function SiteInfoCard({
  siteInfo,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: SiteInfoCardProps) {
  if (hide || !siteInfo) return null;

  const config: CardConfig<SiteInfoRecord> = {
    href: `/site-infos/${siteInfo.id}`,
    titleKey: "siteTitle" as any,
    descriptionKey: "tagline" as any,
    logoKey: "logo",
    isLogo: true,
    logoAlignment: "start",
    actionLabel: "View details",
    getMetaItems: (s) =>
      [
        s.email
          ? {
            icon: <Mail className="h-3.5 w-3.5" />,
            text: s.email,
          }
          : null,
        s.phone
          ? {
            icon: <Phone className="h-3.5 w-3.5" />,
            text: s.phone,
          }
          : null,
        s.address
          ? {
            icon: <MapPin className="h-3.5 w-3.5" />,
            text: s.address,
          }
          : null,
        {
          icon: <MapPin className="h-3.5 w-3.5" />,
          text: (<FormattedDate date={s.updatedAt} />) as any,
        },
      ].filter(Boolean) as any,
  };

  return (
    <CardEngine
      data={siteInfo}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
