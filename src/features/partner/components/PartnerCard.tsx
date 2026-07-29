"use client";

import { Globe, Handshake } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Partner } from "../types/partner.types";

export interface PartnerCardProps extends React.HTMLAttributes<HTMLElement> {
  partner: Partner;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

function normalizeWebsite(url: string | null | undefined) {
  if (!url) return null;
  return url.startsWith("http://") || url.startsWith("https://") ? url : "https://" + url;
}

export function PartnerCard({
  partner,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: PartnerCardProps) {
  if (hide || !partner) return null;

  const config: CardConfig<Partner> = {
    href: `/partners/${partner.id}`,
    titleKey: "title",
    descriptionKey: "shortDesc",
    logoKey: "logo",
    isLogo: true,
    logoAlignment: "start",
    actionLabel: "View details",
    getBadges: (p) => [{ label: p.type }],
    getMetaItems: (p) => {
      const website = normalizeWebsite(p.website);
      return website
        ? [
          {
            icon: <Globe className="h-3.5 w-3.5" />,
            text: website.replace(/^https?:\/\//, ""),
          },
        ]
        : [];
    },
  };

  return (
    <CardEngine
      data={partner}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
