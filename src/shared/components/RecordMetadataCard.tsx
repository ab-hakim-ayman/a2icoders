"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const metadataCardVariants = cva(
  "rounded-xl border transition-all duration-300 shadow-sm hover:shadow-md bg-surface-elevated",
  {
    variants: {
      variant: {
        classic: "border-border/50 hover:border-border-strong",
        glassmorphic: "bg-card/40 border-border/30 backdrop-blur-xl hover:border-border-strong",
        ghost:
          "bg-transparent border-transparent shadow-none hover:bg-background/50 hover:border-border/40",
        destructive:
          "bg-destructive/[0.02] border-destructive/20 hover:border-destructive/40 text-destructive",
        premium:
          "border-border/60 bg-gradient-to-b from-surface-elevated to-card hover:border-border-strong",
      },
      size: {
        default: "p-0",
        compact: "p-0 text-xs scale-[0.98]",
      },
    },
    defaultVariants: {
      variant: "classic",
      size: "default",
    },
  }
);

const itemVariants = cva("rounded-md border transition-colors p-3.5 sm:p-4", {
  variants: {
    variant: {
      classic: "bg-card border-border/40 hover:bg-background/50",
      glassmorphic: "bg-background/20 border-border/20 hover:bg-background/40",
      ghost: "bg-transparent border-border/30 hover:bg-background/40",
      destructive: "bg-destructive/[0.01] border-destructive/10 hover:bg-destructive/[0.03]",
      premium: "bg-background/40 border-border/40 hover:bg-background/70 backdrop-blur-xs",
    },
  },
  defaultVariants: {
    variant: "classic",
  },
});

type MetadataItem = {
  label: string;
  value: string;
};

export interface RecordMetadataCardProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof metadataCardVariants> {
  title?: string;
  items: MetadataItem[];
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /\.(jpeg|jpg|gif|png|webp|svg|avif)(\?.*)?$/i.test(value);
}

export function RecordMetadataCard({
  title,
  items,
  variant,
  size,
  className,
  ...props
}: RecordMetadataCardProps) {
  const isDestructive = variant === "destructive";

  return (
    <Card className={cn(metadataCardVariants({ variant, size }), className)} {...props}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 p-5 pb-3 sm:p-6 sm:pb-4 xl:p-7 xl:pb-5 3xl:p-8 3xl:pb-5 5xl:p-10 5xl:pb-6">
        <CardTitle
          className={cn(
            "flex items-center gap-2 text-base font-bold tracking-tight sm:text-lg",
            isDestructive ? "text-destructive" : "text-foreground"
          )}
        >
          <ShieldCheck
            className={cn(
              "h-4.5 w-4.5",
              isDestructive ? "text-destructive" : "text-muted-foreground/85"
            )}
          />
          <span>{title ?? "Record Metadata"}</span>
        </CardTitle>
        <Badge
          variant={isDestructive ? "destructive" : "secondary"}
          className={cn(
            "rounded-full px-3 py-0.5 text-[9px] font-bold tracking-wider uppercase",
            !isDestructive && "border-border/40 bg-background text-muted-foreground border"
          )}
        >
          {isDestructive ? "Deleted/Alert" : "Audit Trail"}
        </Badge>
      </CardHeader>

      <CardContent className="p-5 pt-0 sm:p-6 sm:pt-0 xl:p-7 xl:pt-0 3xl:p-8 3xl:pt-0 5xl:p-10 5xl:pt-0">
        <dl
          className={cn(
            "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 5xl:grid-cols-5",
            size === "compact" && "gap-2.5"
          )}
        >
          {items.map((item) => (
            <div key={item.label} className={itemVariants({ variant })}>
              <dt
                className={cn(
                  "text-[10px] font-bold tracking-wider uppercase",
                  isDestructive ? "text-destructive/70" : "text-muted-foreground/70"
                )}
              >
                {item.label}
              </dt>
              <dd
                className={cn(
                  "mt-1.5 text-sm font-semibold break-all whitespace-normal select-all",
                  isDestructive ? "text-destructive/95" : "text-foreground/90"
                )}
              >
                {isImageLike(item.value) ? (
                  <div className="border-border/50 bg-background group relative mt-2 h-14 w-14 overflow-hidden rounded-sm border shadow-xs">
                    <Image
                      src={item.value}
                      alt={item.label}
                      fill
                      sizes="56px"
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105 rounded-sm"
                    />
                  </div>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
