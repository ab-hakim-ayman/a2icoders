"use client";

import { ImageIcon, PlayCircle, FileText } from "lucide-react";
import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { FormattedDate } from "@/shared/components/FormattedDate";
import type { MediaRecord } from "../types/media.types";

export interface MediaCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "media"> {
  media: MediaRecord;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  hide?: boolean;
}

export function MediaCard({
  media,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: MediaCardProps) {
  if (hide || !media) return null;

  const config: CardConfig<MediaRecord> = {
    href: `/media/${media.id}`,
    titleKey: "originalFilename",
    descriptionKey: "altText",
    imageKey: "url",
    actionLabel: "View details",
    getMetaItems: (m) => [
      {
        icon:
          m.resourceType === "IMAGE" ? (
            <ImageIcon className="h-3.5 w-3.5" />
          ) : m.resourceType === "VIDEO" ? (
            <PlayCircle className="h-3.5 w-3.5" />
          ) : (
            <FileText className="h-3.5 w-3.5" />
          ),
        text: `${m.resourceType} · ${m.provider}`,
      },
      {
        icon: <FileText className="h-3.5 w-3.5" />,
        text: m.folder || "root",
      },
      {
        icon: <FileText className="h-3.5 w-3.5" />,
        text: (<FormattedDate date={m.createdAt} />) as any,
      },
    ],
  };

  return (
    <CardEngine
      data={media}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
