"use client";
import Image from "next/image";
import { ArrowUpRight, Globe, Star } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { Project } from "../types/project.types";

interface ProjectCardProps {
  project: Project;
  cardImageAlt?: string;
}

function getProjectMonogram(project: Project) {
  const clientName = project.client?.title;
  const source = (clientName || project.title).trim();
  return (source[0] || "P").toUpperCase();
}

export function ProjectCard({ project, cardImageAlt }: ProjectCardProps) {
  const technologies = project.technologies?.slice(0, 3) || [];
  const extraTechnologyCount = Math.max(
    (project.technologies?.length || 0) - technologies.length,
    0
  );

  return (
    <article className="group border-border/60 bg-card hover:border-border-strong flex h-full flex-col overflow-hidden rounded-none sm:rounded-lg border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      { }
      <div className="border-border/50 bg-muted/30 relative aspect-16/10 w-full overflow-hidden border-b">
        {project.cardImage ? (
          <Image
            src={project.cardImage}
            alt={cardImageAlt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 rounded-none sm:rounded-md"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.15),transparent_50%),linear-gradient(to_bottom_right,hsl(var(--muted)),hsl(var(--background)))]">
            <div className="border-border/50 bg-background/80 text-foreground flex h-20 w-20 items-center justify-center rounded-none sm:rounded-lg border text-3xl font-bold tracking-tight shadow-sm backdrop-blur-xs">
              {getProjectMonogram(project)}
            </div>
          </div>
        )}

        { }
        {project.isFeatured && (
          <div className="absolute top-4 right-4 z-10">
            <span className="border-warning/20 bg-warning/10 text-warning inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase backdrop-blur-md">
              <Star className="fill-warning text-warning h-3.5 w-3.5" />
              <I18n>Featured</I18n>
            </span>
          </div>
        )}
      </div>

      { }
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="bg-muted text-muted-foreground inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase">
            {project.client?.title || "In-house"}
          </span>
        </div>

        <h3 className="text-foreground line-clamp-2 text-xl leading-tight font-bold tracking-tight">
          <Link href={"/projects/" + project.slug} className="hover:text-primary transition-colors">
            {project.title}
          </Link>
        </h3>

        <p className="text-muted-foreground mt-3 line-clamp-2 text-sm leading-relaxed">
          {project.shortDesc}
        </p>

        { }
        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech.id}
              className="border-border/60 bg-muted/50 text-foreground group-hover:border-border group-hover:bg-muted inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors"
            >
              {tech.title}
            </span>
          ))}
          {extraTechnologyCount > 0 && (
            <span className="border-border/60 text-muted-foreground inline-flex items-center rounded-md border border-dashed bg-transparent px-2.5 py-1 text-[11px] font-medium">
              +{extraTechnologyCount} <I18n>more</I18n>
            </span>
          )}
        </div>

        <div className="mt-auto pt-6">
          { }
          <div className="border-border/40 bg-muted/30 mb-6 flex items-center justify-between gap-4 rounded-none sm:rounded-lg border px-4 py-3">
            <div>
              <p className="text-muted-foreground text-[9px] font-bold tracking-wider uppercase">
                <I18n>Availability</I18n>
              </p>
              <p className="text-foreground mt-0.5 text-xs font-semibold">
                {project.liveUrl ? "Live demo ready" : "Case study"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-muted-foreground text-[9px] font-bold tracking-wider uppercase">
                <I18n>Source</I18n>
              </p>
              <p className="text-foreground mt-0.5 text-xs font-semibold">
                {project.githubUrl ? "Open repo" : "Private"}
              </p>
            </div>
          </div>

          { }
          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold shadow-sm transition-all hover:shadow-md"
              >
                <I18n>Live Demo</I18n>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href={"/projects/" + project.slug}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold shadow-sm transition-all hover:shadow-md"
              >
                <I18n>View Details</I18n>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border/80 bg-background text-foreground hover:bg-muted inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold shadow-sm transition-all"
                aria-label="View source code on GitHub"
              >
                <Globe className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
