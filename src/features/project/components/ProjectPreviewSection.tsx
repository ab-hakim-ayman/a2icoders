"use client";

import Image from "next/image";
import { ChevronRight, Sparkles } from "lucide-react";
import { useMemo } from "react";

import { PreviewSectionHeader } from "@/shared/components";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { usePublishedProjects } from "../hooks/useProject";
import { Project } from "../types/project.types";

interface ProjectPreviewSectionProps {
  limit?: number;
  featured?: boolean;
}

function truncateDescription(description: string | null | undefined, maxLength: number) {
  const cleanDescription = (description || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (cleanDescription.length <= maxLength) {
    return cleanDescription;
  }

  return `${cleanDescription.slice(0, maxLength).trimEnd()}...`;
}

function isMediaUrl(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value.trim());
}

function getProjectLabel(project: Project) {
  return project.client?.title?.trim() || "Project";
}

export function ProjectPreviewSection({ limit = 8, featured = true }: ProjectPreviewSectionProps) {
  const requestedLimit = Math.max(limit, 1);

  const { data: featuredData, isLoading: isFeaturedLoading } = usePublishedProjects({
    page: 1,
    limit: requestedLimit,
    featured,
  });

  const { data: fallbackData, isLoading: isFallbackLoading } = usePublishedProjects({
    page: 1,
    limit: Math.max(requestedLimit, 12),
  });

  const projects = useMemo(() => {
    const featuredProjects = featuredData?.data?.data || [];
    const fallbackProjects = fallbackData?.data?.data || [];

    if (!featured) {
      return fallbackProjects.slice(0, requestedLimit);
    }

    if (featuredProjects.length >= requestedLimit) {
      return featuredProjects.slice(0, requestedLimit);
    }

    const seenIds = new Set<string>();

    return [...featuredProjects, ...fallbackProjects]
      .filter((project) => {
        if (seenIds.has(project.id)) return false;
        seenIds.add(project.id);
        return true;
      })
      .slice(0, requestedLimit);
  }, [fallbackData?.data?.data, featured, featuredData?.data?.data, requestedLimit]);

  const isLoading = featured ? isFeaturedLoading || isFallbackLoading : isFallbackLoading;

  if (isLoading) {
    return (
      <section className="bg-background relative isolate overflow-hidden py-14 sm:py-20 lg:py-24 3xl:py-32 5xl:py-40">
        <div className="container-custom">
          <div className="bg-surface-elevated/50 h-10 w-56 animate-pulse rounded-sm" />

          <div className="mt-10 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-4">
            {Array.from({ length: Math.min(requestedLimit, 4) }).map((_, item) => (
              <div
                key={item}
                className="w-full border-border bg-surface-elevated/50 h-[430px] animate-pulse rounded-none sm:rounded-lg border"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!projects.length) return null;

  return (
    <section className="bg-background relative isolate overflow-hidden py-14 sm:py-20 lg:py-24 3xl:py-32 5xl:py-40">
      <div className="container-custom">
        <PreviewSectionHeader
          eyebrow="Projects"
          title="Selected project work across product and engineering"
          description="Explore featured delivery stories in a cinematic preview surface, then open each project for the full case-study detail."
          href="/projects"
          ctaLabel="All projects"
        />

        {/* 🔧 PRODUCTION GRID FIXED: Clean responsive Tailwind Grid */}
        <div className="mt-10 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 3xl:grid-cols-5 4xl:grid-cols-6 5xl:grid-cols-8 gap-4">
          {projects.map((project) => {
            const technologies = project.technologies?.slice(0, 3) || [];
            const rawImage = project.cardImage?.trim();
            const imageUrl = rawImage && isMediaUrl(rawImage) ? rawImage : null;
            const href = project.slug ? `/projects/${project.slug}` : "/projects";
            const imageAlt = (project as any).cardImageAlt || project.title;

            return (
              <article
                key={project.id}
                /* 🔧 Rule 5: Edge bleed correction -> rounded-none on mobile, sm:rounded-lg for SaaS Card scale */
                className="w-full group border-border bg-card relative isolate z-0 h-[430px] cursor-pointer overflow-hidden rounded-none sm:rounded-lg border transition-all duration-500 ease-out focus-within:z-10 hover:z-10 lg:focus-within:scale-[1.025] lg:focus-within:shadow-2xl lg:hover:scale-[1.025] lg:hover:shadow-2xl"
              >
                {imageUrl ? (
                  <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-all duration-700 ease-out motion-reduce:transition-none lg:group-focus-within:scale-105 lg:group-focus-within:opacity-0 lg:group-focus-within:blur-xs lg:group-hover:scale-105 lg:group-hover:opacity-0 lg:group-hover:blur-xs"
                  />
                ) : (
                  <div className="bg-surface-elevated/40 absolute inset-0 transition-all duration-700 ease-out lg:group-focus-within:scale-105 lg:group-focus-within:opacity-0 lg:group-focus-within:blur-xs lg:group-hover:scale-105 lg:group-hover:opacity-0 lg:group-hover:blur-xs" />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/85 transition-opacity duration-500 lg:group-focus-within:opacity-0 lg:group-hover:opacity-0"
                />

                {!imageUrl ? (
                  <Sparkles className="text-background/20 absolute right-6 bottom-6 h-9 w-9 transition-opacity duration-500 lg:group-focus-within:opacity-0 lg:group-hover:opacity-0" />
                ) : null}

                <div className="relative flex h-full flex-col p-6 sm:p-7">
                  <div>
                    <p className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground text-[10px] font-semibold tracking-[0.18em] text-white/75 uppercase transition-colors duration-500">
                      {getProjectLabel(project)}
                    </p>

                    <h3 className="lg:group-hover:text-foreground lg:group-focus-within:text-foreground mt-5 text-2xl leading-[1.12] font-semibold tracking-[-0.045em] text-white transition-colors duration-500 sm:text-[1.7rem]">
                      {project.title}
                    </h3>
                  </div>

                  <div className="mt-auto">
                    <div className="transition-all duration-500 ease-out motion-reduce:transition-none lg:translate-y-6 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      <p className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground text-sm leading-6 text-white/80 transition-colors duration-500">
                        {truncateDescription(project.shortDesc, 155) ||
                          "Explore the project scope, delivery process, and outcomes behind this work."}
                      </p>

                      <div className="lg:group-hover:text-muted-foreground lg:group-focus-within:text-muted-foreground mt-4 flex flex-wrap gap-2 text-xs font-medium text-white/70 transition-colors duration-500">
                        {technologies.length ? (
                          technologies.map((technology) => (
                            <span
                              key={technology.id}
                              /* 🔧 Rule 3: Enforce Nested Radius Rule -> Parent is rounded-lg, inner tag downscaled to rounded-xs */
                              className="lg:group-hover:border-border lg:group-focus-within:border-border border border-white/20 px-2.5 py-1 rounded-xs transition-colors duration-500"
                            >
                              {technology.title}
                            </span>
                          ))
                        ) : (
                          <span className="lg:group-hover:border-border lg:group-focus-within:border-border border border-white/20 px-2.5 py-1 rounded-xs transition-colors duration-500">
                            {project.isFeatured ? "Featured work" : "Case study"}
                          </span>
                        )}
                      </div>
                    </div>

                    <Link
                      href={href}
                      className="group/expand lg:group-hover:text-foreground lg:group-focus-within:text-foreground focus-visible:ring-primary focus-visible:ring-offset-background mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white outline-hidden transition-all duration-500 focus-visible:ring-2 focus-visible:ring-offset-4 lg:translate-y-4 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                    >
                      <span className="relative">
                        <I18n>View project</I18n>
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/expand:scale-x-100 group-focus-visible/expand:scale-x-100" />
                      </span>

                      <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/expand:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}