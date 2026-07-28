"use client";

import Image from "next/image";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import { type VariantProps } from "class-variance-authority";

import { Link } from "@/shared/i18n";
import { cardVariants } from "@/shared/components/card-variants";
import I18n from "@/shared/components/I18n";
import { Project } from "../types/project.types";
import { cn } from "@/lib/utils";

export interface ProjectCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  project: Project;
  cardImageAlt?: string;
  hide?: boolean;
}

function getProjectMonogram(project: Project) {
  const clientName = project.client?.title;
  const source = (clientName || project.title).trim();
  return (source[0] || "P").toUpperCase();
}

export function ProjectCard({
  project,
  cardImageAlt,
  hide,
  variant,
  size,
  className,
  ...props
}: ProjectCardProps) {
  if (hide) return null;

  const technologies = project.technologies?.slice(0, 3) || [];
  const extraTechnologyCount = Math.max(
    (project.technologies?.length || 0) - technologies.length,
    0
  );

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. কার্ড ইমেজ ও ব্যানার */}
      <div className="border-border bg-muted/30 relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-lg border-b">
        {project.cardImage ? (
          <Image
            src={project.cardImage}
            alt={cardImageAlt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.15),transparent_50%),linear-gradient(to_bottom_right,hsl(var(--muted)),hsl(var(--background)))]">
            <div className="border-border bg-background/80 text-foreground flex h-16 w-16 items-center justify-center rounded-lg border text-2xl font-bold tracking-tight shadow-sm backdrop-blur-xs">
              {getProjectMonogram(project)}
            </div>
          </div>
        )}

        {/* ফিচারড ব্যাজ */}
        {project.isFeatured && (
          <div className="absolute top-3 right-3 z-10">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-xs font-bold tracking-wider text-amber-400 uppercase backdrop-blur-md">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
              <I18n>Featured</I18n>
            </span>
          </div>
        )}
      </div>

      {/* 🟢 ২. ক্লায়েন্ট ব্যাজ ও টাইটেল */}
      <div className="flex flex-1 flex-col pt-1">
        <div className="mb-2 flex items-center justify-between">
          <span className="bg-muted/60 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold tracking-widest uppercase">
            {project.client?.title || "In-house"}
          </span>
        </div>

        <h3
          className={cn(
            "text-foreground line-clamp-2 min-h-[3rem] leading-snug font-bold",
            size === "sm"
              ? "min-h-[2.5rem] text-sm"
              : size === "lg"
                ? "min-h-[3.5rem] text-xl"
                : "text-lg"
          )}
        >
          <Link
            href={"/projects/" + project.slug}
            className="hover:text-primary transition-colors before:absolute before:inset-0 before:content-['']"
          >
            {project.title}
          </Link>
        </h3>

        {/* শর্ট ডেসক্রিপশন (flex-1 স্পেস লক) */}
        <div className="mt-2 mb-3 min-h-[2.5rem] flex-1">
          <p
            className={cn(
              "text-muted-foreground line-clamp-2 leading-relaxed",
              size === "sm" ? "text-xs" : "text-sm"
            )}
          >
            {project.shortDesc}
          </p>
        </div>

        {/* টেকনোলজি ট্যাগস */}
        <div className="mb-4 flex min-h-[1.75rem] flex-wrap gap-1.5">
          {technologies.map((tech) => (
            <span
              key={tech.id}
              className="border-border bg-muted/40 text-muted-foreground inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium transition-colors"
            >
              {tech.title}
            </span>
          ))}
          {extraTechnologyCount > 0 && (
            <span className="border-border text-muted-foreground/70 inline-flex items-center rounded-md border border-dashed bg-transparent px-2 py-0.5 text-xs font-medium">
              +{extraTechnologyCount} <I18n>more</I18n>
            </span>
          )}
        </div>

        {/* 🟢 ৩. ফুটার (mt-auto দিয়ে বটমে এলাইনড রাখা হয়েছে) */}
        <div className="mt-auto pt-2">
          {/* স্ট্যাটাস ও সোর্স বক্স */}
          <div className="border-border bg-muted/30 mb-4 flex items-center justify-between gap-3 rounded-lg border px-3 py-2">
            <div>
              <p className="text-muted-foreground/70 text-xs font-bold tracking-wider uppercase">
                <I18n>Availability</I18n>
              </p>
              <p className="text-foreground mt-0.5 text-xs font-semibold">
                {project.liveUrl ? "Live demo ready" : "Case study"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground/70 text-xs font-bold tracking-wider uppercase">
                <I18n>Source</I18n>
              </p>
              <p className="text-foreground mt-0.5 text-xs font-semibold">
                {project.githubUrl ? "Open repo" : "Private"}
              </p>
            </div>
          </div>

          {/* বাটন্স */}
          <div className="relative z-20 flex items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold shadow-xs transition-all hover:shadow-sm"
              >
                <I18n>Live Demo</I18n>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <Link
                href={"/projects/" + project.slug}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold shadow-xs transition-all hover:shadow-sm"
              >
                <I18n>View Details</I18n>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center justify-center rounded-lg border p-2 text-xs font-semibold shadow-xs transition-all"
                aria-label="View source code on GitHub"
              >
                <Globe className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
