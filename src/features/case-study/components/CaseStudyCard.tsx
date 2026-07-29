"use client";

import { CardEngine } from "@/shared/components/cards/CardEngine";
import {
  CardConfig,
  CardLayout,
  CardSize,
  CardVariant,
} from "@/shared/components/cards/card-engine.types";
import { CaseStudy } from "../types/case-study.types";

export interface CaseStudyCardProps extends React.HTMLAttributes<HTMLElement> {
  caseStudy: CaseStudy;
  variant?: CardVariant;
  layout?: CardLayout;
  size?: CardSize;
  description?: string;
  detailHref?: string;
  actionHref?: string;
  actionLabel?: string;
  hide?: boolean;
}

export function CaseStudyCard({
  caseStudy,
  description,
  detailHref,
  actionHref,
  actionLabel,
  variant = "classic",
  layout = "vertical",
  size = "md",
  hide,
  className,
  ...props
}: CaseStudyCardProps) {
  if (hide || !caseStudy) return null;

  const config: CardConfig<CaseStudy> = {
    href: actionHref || detailHref || `/case-studies/${caseStudy.slug}`,
    titleKey: "title",
    imageKey: "cardImage",
    actionLabel: actionLabel || "View details",
    getDescription: () => description || caseStudy.shortDesc || "",
    getBadges: (cs) =>
      cs.project?.client?.title
        ? [{ label: cs.project.client.title }]
        : cs.project?.industry?.title
          ? [{ label: cs.project.industry.title }]
          : [],
  };

  return (
    <CardEngine
      data={caseStudy}
      config={config}
      variant={variant}
      layout={layout}
      size={size}
      className={className}
      {...props}
    />
  );
}
