"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const metadataCardVariants = cva(
  "rounded-xl border transition-all duration-300 shadow-sm bg-surface-elevated",
  {
    variants: {
      variant: {
        classic: "border-border hover:border-border-strong",
        glassmorphic: "bg-card/40 border-border backdrop-blur-xl hover:border-border-strong",
        ghost: "bg-transparent border-transparent shadow-none hover:bg-background/50 hover:border-border",
        destructive: "bg-destructive/[0.02] border-destructive/20 hover:border-destructive/40 text-destructive",
        premium: "border-border bg-gradient-to-b from-surface-elevated to-card hover:border-border-strong",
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

const itemVariants = cva(
  "rounded-lg border bg-muted/30 border-border p-4 flex flex-col min-w-0 transition-all duration-200 hover:bg-muted/50",
  {
    variants: {
      variant: {
        classic: "",
        glassmorphic: "bg-background/20 border-border/20",
        ghost: "bg-transparent border-border",
        destructive: "bg-destructive/[0.01] border-destructive/10",
        premium: "backdrop-blur-xs",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

type MetadataItem = {
  label: string;
  value: string;
};

export interface RecordMetadataCardProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof metadataCardVariants> {
  title?: string;
  items: MetadataItem[];
  /**
   * 🎯 কলাম সংখ্যা ম্যানুয়ালি কন্ট্রোল করার জন্য কাস্টম প্রপ।
   * পাস না করলে আগের মতোই ডিফল্ট ৫-কলাম রেসপনসিভ গ্রিড কাজ করবে,
   * যার ফলে কোনো ওরিজিনাল ফিচার ব্রেক করবে না।
   */
  cols?: 1 | 2 | 3 | 4 | 5;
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
  cols,
  ...props
}: RecordMetadataCardProps) {
  const isDestructive = variant === "destructive";

  // 🎯 কলাম প্রপ্স পাস করলে সেই অনুযায়ী সিএসএস ট্রিগার হবে, না দিলে ডিফল্ট ম্যাপ কাজ করবে
  const gridColumnsClass = cols
    ? {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
      4: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
      5: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-5",
    }[cols]
    : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4 5xl:grid-cols-5"; // প্রজেক্টের ওরিজিনাল ডিফল্ট

  return (
    <Card className={cn(metadataCardVariants({ variant, size }), className)} {...props}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 p-6 pb-4">
        <CardTitle className={cn("flex items-center gap-2 text-base font-bold tracking-tight", isDestructive ? "text-destructive" : "text-foreground")}>
          <ShieldCheck className={cn("h-5 w-5", isDestructive ? "text-destructive" : "text-muted-foreground")} />
          <span>{title ?? "Record Metadata"}</span>
        </CardTitle>
        <Badge variant={isDestructive ? "destructive" : "secondary"} className={cn("rounded-full px-3 py-0.5 text-xs font-bold tracking-wider uppercase", !isDestructive && "border-border bg-background text-muted-foreground border")}>
          {isDestructive ? "Deleted/Alert" : "Audit Trail"}
        </Badge>
      </CardHeader>

      <CardContent className="p-6 pt-0">
        <dl className={cn("grid gap-3 w-full", gridColumnsClass, size === "compact" && "gap-2")}>
          {items.map((item) => (
            <div key={item.label} className={itemVariants({ variant })}>
              <dt className={cn("text-xs font-bold tracking-wider uppercase", isDestructive ? "text-destructive/70" : "text-muted-foreground/70")}>
                {item.label}
              </dt>
              {/* 🛠️ ফিক্সড: দীর্ঘ টেক্সট (যেমন দীর্ঘ স্ল্যাগ বা ইমেইল) যেন গ্রিড চিপে ভেঙে না যায়, তার জন্য truncate ও প্রপার ওভারফ্লো হ্যান্ডেল যোগ করা হলো */}
              <dd className={cn("mt-1 text-sm font-semibold truncate select-all", isDestructive ? "text-destructive/95" : "text-foreground/90")} title={item.value}>
                {isImageLike(item.value) ? (
                  <div className="border-border bg-background group relative mt-2 h-14 w-14 overflow-hidden rounded-md border shadow-xs">
                    <Image src={item.value} alt={item.label} fill sizes="56px" unoptimized className="object-cover transition-transform duration-300 group-hover:scale-105 rounded-md" />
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