"use client";

import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { usePublishedCareers } from "../hooks/useCareer";

function formatCareerType(value: string) {
  return value
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function CareerSection() {
  const { data, isLoading, error } = usePublishedCareers({ limit: 100 });

  if (isLoading) {
    return (
      <div className="container-custom py-10">
        <div className="border-border bg-card text-muted-foreground rounded-none sm:rounded-lg border px-4 py-3 text-sm">
          <>
            <I18n>Loading careers...</I18n>
          </>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-10">
        <div className="border-destructive/20 bg-destructive/10 text-destructive rounded-none sm:rounded-xl border px-4 py-3 text-sm">
          <>
            <I18n>Error loading careers</I18n>
          </>
        </div>
      </div>
    );
  }

  const careers = data?.data || [];
  const featuredCareer = careers[0];
  const supportingCareers = careers.slice(1);

  return (
    <section className="container-custom py-8 sm:py-10">
      {featuredCareer ? (
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] 3xl:grid-cols-5 5xl:grid-cols-8">
          <ScrollReveal>
            <article className="border-border bg-card text-foreground relative overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="relative p-7 sm:p-8 lg:p-10">
                <span className="border-border bg-surface-elevated text-muted-foreground inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase">
                  <I18n>Featured role</I18n>
                </span>

                <h2 className="text-foreground mt-5 text-3xl font-semibold tracking-tighter">
                  {featuredCareer.title}
                </h2>

                <div className="text-muted-foreground mt-4 flex flex-wrap gap-3 text-sm">
                  <span className="border-border bg-surface-elevated inline-flex items-center gap-2 rounded-full border px-3 py-2">
                    <MapPin className="h-4 w-4" />
                    {featuredCareer.location}
                  </span>
                  <span className="border-border bg-surface-elevated inline-flex items-center rounded-full border px-3 py-2">
                    {formatCareerType(featuredCareer.type)}
                  </span>
                </div>

                <p className="text-muted-foreground mt-6 max-w-2xl text-sm leading-8">
                  {featuredCareer.shortDesc || "No Description"}
                </p>

                <div className="mt-8">
                  <Link
                    href={`/careers/${featuredCareer.slug}`}
                    className="bg-primary text-primary-foreground hover:bg-primary-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    <>
                      <I18n>Apply Now</I18n>
                    </>{" "}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal
            className="border-border bg-surface-elevated rounded-xl border p-6 shadow-sm sm:p-7"
            delay={90}
          >
            <div className="border-info/20 bg-info/10 text-info inline-flex h-11 w-11 items-center justify-center rounded-none sm:rounded-xl border">
              <Sparkles className="h-5 w-5" />
            </div>

            <h3 className="text-foreground mt-5 text-xl font-semibold tracking-tighter">
              <I18n>Hiring page with more intent</I18n>
            </h3>

            <p className="text-muted-foreground mt-3 text-sm leading-7">
              <I18n>
                Instead of a generic grid, the page now promotes one lead opening and turns the rest
                into a cleaner, easier-to-scan role list like a mature company careers surface.
              </I18n>
            </p>
          </ScrollReveal>
        </div>
      ) : null}

      <div className="mt-10 space-y-4">
        {supportingCareers.map((career, index) => (
          <ScrollReveal key={career.id} delay={(index % 4) * 70}>
            <Link
              href={`/careers/${career.slug}`}
              className="group border-border bg-card hover:border-border-strong block overflow-hidden rounded-xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-muted-foreground text-xs font-semibold tracking-[0.22em] uppercase">
                      {formatCareerType(career.type)}
                    </span>
                    <span className="text-muted-foreground inline-flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4" /> {career.location}
                    </span>
                  </div>

                  <h3 className="text-foreground group-hover:text-primary mt-3 text-xl font-semibold tracking-tighter transition-colors">
                    {career.title}
                  </h3>

                  <p className="text-muted-foreground mt-3 text-sm leading-7">
                    {career.shortDesc || "No Description"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                      career.status === "PUBLISHED"
                        ? "border-success/20 bg-success/10 text-success"
                        : "border-border bg-surface-elevated text-muted-foreground"
                    )}
                  >
                    {career.status === "PUBLISHED" ? "Active" : "Closed"}
                  </span>
                  <span className="text-primary group-hover:text-primary-hover inline-flex items-center gap-2 text-sm font-medium transition-colors">
                    <I18n>View role</I18n> <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}

        {careers.length === 0 ? (
          <div className="border-border bg-card text-muted-foreground rounded-none sm:rounded-lg border p-6 text-sm shadow-sm">
            <>
              <I18n>No careers listed.</I18n>
            </>
          </div>
        ) : null}
      </div>
    </section>
  );
}
