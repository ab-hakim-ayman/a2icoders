import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { enumLabel } from "@/shared/utils/enum-label";

export type StatusType = "PUBLISHED" | "DRAFT" | "ARCHIVED" | "PENDING" | "ACTIVE" | "INACTIVE";

export interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalizedStatus = (status || "").toUpperCase();

  let variant: "default" | "secondary" | "destructive" | "outline" = "default";

  switch (normalizedStatus) {
    case "PUBLISHED":
    case "ACTIVE":
      variant = "default";
      break;
    case "DRAFT":
    case "PENDING":
      variant = "secondary";
      break;
    case "ARCHIVED":
    case "INACTIVE":
      variant = "outline";
      break;
    default:
      variant = "secondary";
  }

  return (
    <Badge variant={variant} className={cn("font-medium", className)}>
      {enumLabel(status)}
    </Badge>
  );
}
