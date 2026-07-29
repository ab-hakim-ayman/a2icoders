"use client";

import { Globe } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { Client } from "../types/client.types";

export interface ClientCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "client"> {
  client: Client;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function ClientCard({
  client,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: ClientCardProps) {
  if (hide || !client) return null;

  const config: CardConfig<Client> = {
    href: `/clients/${client.id}`,
    titleKey: "title",
    logoKey: "logo",
    isLogo: true,
    logoAlignment: "start",
    actionLabel: "View details",
    getMetaItems: (c) =>
      c.website
        ? [
          {
            icon: <Globe className="h-3.5 w-3.5" />,
            text: c.website.replace(/^https?:\/\//, ""),
          },
        ]
        : [],
  };

  return (
    <CardEngine
      data={client}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
