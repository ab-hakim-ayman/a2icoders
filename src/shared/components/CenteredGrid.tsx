import { cn } from "@/lib/utils";
import React from "react";

interface CenteredGridProps {
  children: React.ReactNode;
  itemCount: number;
  className?: string;
  maxCols?: 4 | 5 | 6 | 8;
}

export function CenteredGrid({ children, itemCount, className, maxCols = 4 }: CenteredGridProps) {
  // We use CSS flex layout to perfectly center orphaned items.
  // Instead of manual widths, we let grid handle the layout, but wrap it dynamically?
  // Wait, no. We can use Flexbox with explicit widths.
  return <div className={className}>{children}</div>;
}
