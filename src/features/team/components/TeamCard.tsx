"use client";

import { Link } from "@/shared/i18n";
import { Users, Shield, Lightbulb, UserCog, ArrowRight, Layers } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { Team } from "../types/team.types";

const teamCardVariants = cva(
  "group relative flex h-full w-full flex-col justify-between overflow-hidden shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
  {
    variants: {
      variant: {
        classic:
          "border-border bg-card hover:border-border-strong hover:bg-muted/30 border rounded-xl",
        glassmorphic:
          "border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-white/20 border rounded-xl hover:shadow-lg",
        brutalist:
          "border-2 border-border-strong bg-background rounded-none shadow-brand hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none",
        "gradient-glow":
          "border-border bg-gradient-to-b from-card/90 to-muted/40 hover:from-card hover:to-muted/70 border rounded-xl",
        minimal:
          "border-transparent bg-transparent hover:bg-muted/40 rounded-xl",
      },
      size: {
        sm: "p-4 gap-2",
        default: "p-6 gap-3",
        lg: "p-6 gap-4",
      },
    },
    defaultVariants: {
      variant: "classic",
      size: "default",
    },
  }
);

export interface TeamCardProps
  extends React.HTMLAttributes<HTMLElement>,
  VariantProps<typeof teamCardVariants> {
  team: Team;
  hide?: boolean;
}

export function TeamCard({
  team,
  variant = "classic",
  size,
  className,
  hide,
  ...props
}: TeamCardProps) {
  if (hide) return null;
  const isBrutalist = variant === "brutalist";

  const getTypeIcon = () => {
    switch (team.type) {
      case "LEADERSHIP":
        return <Shield className="h-4 w-4" />;
      case "DEPARTMENT":
        return <UserCog className="h-4 w-4" />;
      case "PROJECT":
        return <Lightbulb className="h-4 w-4" />;
      case "PUBLIC_GROUP":
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const visibleMembers = team.members?.filter((member) => member.isVisible).length || 0;

  return (
    <article
      className={cn(teamCardVariants({ variant, size, className }))}
      {...props}
    >
      {/* 🟢 ১. হেডার ও টাইপ ব্যাজ */}
      <div className="space-y-3 min-w-0">
        <div className="flex w-full items-center justify-between gap-3">
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center border transition-transform duration-300 group-hover:scale-105",
              isBrutalist
                ? "border-border-strong bg-warning rounded-none text-zinc-950"
                : "border-primary/10 bg-primary/5 text-primary rounded-lg"
            )}
          >
            {getTypeIcon()}
          </div>

          <span
            className={cn(
              "text-xs font-black tracking-widest uppercase",
              isBrutalist ? "text-foreground font-mono" : "text-muted-foreground/80"
            )}
          >
            {team.type?.split("_").join(" ")}
          </span>
        </div>

        {/* 🟢 ২. টাইটেল (২ লাইনের মিনিমাম স্পেস ফিক্সড) */}
        <div className="space-y-1">
          <h3
            className={cn(
              "text-foreground group-hover:text-primary line-clamp-2 min-h-[2.75rem] text-base leading-snug font-bold tracking-tight transition-colors",
              isBrutalist && "font-mono uppercase"
            )}
          >
            <Link
              href={`/teams/${team.slug}`}
              className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
            >
              {team.title}
            </Link>
          </h3>

          {team._count !== undefined && (
            <div className="text-muted-foreground flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase">
              <Layers className="text-primary/70 h-3 w-3 shrink-0" />
              <span>
                {visibleMembers} <I18n>Visible Members</I18n>
              </span>
            </div>
          )}
        </div>

        {/* 🟢 ৩. ডেসক্রিপশন (flex-1 স্পেস লক) */}
        <div className="pt-0.5 min-h-[2.5rem] flex-1">
          {team.shortDesc ? (
            <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed font-medium">
              {team.shortDesc}
            </p>
          ) : (
            <p className="text-muted-foreground/60 text-xs leading-relaxed italic">
              <I18n>No description provided.</I18n>
            </p>
          )}
        </div>
      </div>

      {/* 🟢 ৪. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
      <div className="border-border relative z-10 mt-auto flex items-center justify-between gap-3 border-t pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {team.status === "PUBLISHED" ? (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-xs font-black tracking-wider uppercase",
                isBrutalist
                  ? "text-background border-border-strong rounded-none bg-black font-mono"
                  : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
              )}
            >
              <I18n>Active</I18n>
            </span>
          ) : (
            <span
              className={cn(
                "rounded-full border px-2 py-0.5 text-xs font-black tracking-wider uppercase",
                isBrutalist
                  ? "border-border bg-surface-elevated text-foreground rounded-none font-mono"
                  : "bg-amber-500/10 text-amber-500 border-amber-500/20"
              )}
            >
              <I18n>Draft</I18n>
            </span>
          )}
        </div>

        <Button
          variant={isBrutalist ? "default" : "link"}
          className={cn(
            "text-primary hover:text-foreground relative z-20 h-auto justify-end gap-1 p-0 text-xs font-bold transition-colors",
            isBrutalist
              ? "border-border-strong bg-info hover:bg-info/80 rounded-md border-2 px-3 py-2 font-mono text-zinc-950 shadow-md"
              : ""
          )}
          onClick={() => window.open(`/teams/${team.slug}`, "_self")}
        >
          <span>
            <I18n>View team</I18n>
          </span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </div>
    </article>
  );
}