"use client";

import { useEffect, useState, useMemo } from "react";
import { BookOpen, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "@/shared/i18n";
import { PreviewSectionHeader } from "@/shared/components";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { usePublishedBlogs } from "../hooks/useBlog";

const sectionVariants = cva("relative w-full transition-all duration-500 overflow-hidden", {
  variants: {
    variant: {
      classic: "bg-transparent",
      glassmorphic: "bg-transparent",
      brutalist: "bg-transparent",
      "gradient-glow": "bg-transparent",
      minimal: "bg-transparent",
    },
    size: {
      sm: "py-2",
      default: "py-4",
      lg: "py-6",
    },
  },
  defaultVariants: {
    variant: "classic",
    size: "default",
  },
});

interface BlogPreviewSectionProps extends VariantProps<typeof sectionVariants> {
  limit?: number;
  hideHeader?: boolean;
}

function stripHtml(value?: string | null) {
  return (value || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getBlogTitle(blog: unknown) {
  const source = typeof blog === "object" && blog !== null ? (blog as Record<string, unknown>) : null;
  return (source?.title as string) || "Latest insights from our team";
}

function getBlogDescription(blog: unknown) {
  const source = typeof blog === "object" && blog !== null ? (blog as Record<string, unknown>) : null;
  return (
    stripHtml((source?.excerpt || source?.description) as string) ||
    "Explore ideas and practical knowledge from our team."
  );
}

function getBlogHref(blog: unknown) {
  const source = typeof blog === "object" && blog !== null ? (blog as Record<string, unknown>) : null;
  return source?.slug ? `/blogs/${source.slug}` : "/blogs";
}

function getBlogImage(blog: unknown) {
  const source = typeof blog === "object" && blog !== null ? (blog as Record<string, unknown>) : null;
  const img = source?.cardImage || source?.heroImage || source?.ogImage;
  return typeof img === "string" ? img : null;
}

export function BlogPreviewSection({
  limit = 6,
  variant = "classic",
  size,
  hideHeader = false,
}: BlogPreviewSectionProps) {
  const { data, isLoading, error } = usePublishedBlogs({ page: 1, limit });
  const blogs = useMemo(() => data?.data?.data ?? [], [data?.data?.data]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const totalSlides = blogs.length;

  const handleNext = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
      setAnimate(true);
    }, 50);
  };

  const handlePrev = () => {
    setAnimate(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
      setAnimate(true);
    }, 50);
  };

  if (isLoading) {
    return (
      <div className="container-custom space-y-6 px-4 py-16 mx-auto w-full">
        <Skeleton className="h-6 w-32 rounded-full" />
        <Skeleton className="mb-6 h-10 w-full max-w-xl rounded-md" />
        <Skeleton className="h-[320px] w-full rounded-lg" />
      </div>
    );
  }

  if (error || totalSlides === 0) return null;

  const isBrutalist = variant === "brutalist";
  const currentBlog = blogs[currentIndex];

  const title = getBlogTitle(currentBlog);
  const description = getBlogDescription(currentBlog);
  const imageUrl = getBlogImage(currentBlog);
  const blogHref = getBlogHref(currentBlog);

  return (
    <section className="bg-background text-foreground relative w-full px-4 py-12 md:py-16 lg:py-24 transition-all duration-300 sm:px-6 overflow-hidden">

      {!hideHeader && (
        <div className="container-custom mx-auto w-full relative mb-12">
          <PreviewSectionHeader
            eyebrow="Insights Engine"
            title="Latest updates & engineering logs"
            description="Practical knowledge, architectural workflows, and perspectives from our core architecture team."
            href="/blogs"
            ctaLabel="All posts"
          />
        </div>
      )}

      <div className="container-custom mx-auto w-full">
        <div className={cn(sectionVariants({ variant, size }))}>

          {/* 🔧 PURE REACT CAROUSEL STAGE CONTAINER */}
          <div className="w-full overflow-hidden relative">
            <Card className={cn(
              "overflow-hidden rounded-none border-0 bg-transparent shadow-none w-full transition-all duration-500 ease-in-out",
              animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
            )}>
              <CardContent className="flex flex-col gap-6 p-0 lg:grid lg:grid-cols-[28rem_1fr] lg:items-center lg:gap-12 xl:grid-cols-[30rem_1fr]">

                {/* 🖼️ MEDIA COVER WRAPPER */}
                <div
                  className={cn(
                    "bg-card border border-border/60 relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg shadow-2xs group/media",
                    isBrutalist ? "shadow-brand border-border-strong rounded-none border-2" : "hover:border-primary/20"
                  )}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.015]"
                      loading="eager"
                    />
                  ) : (
                    <div className="from-primary/5 via-card to-background flex h-full w-full items-center justify-center bg-gradient-to-br">
                      <span className="bg-background border border-border/60 text-primary inline-flex h-12 w-12 items-center justify-center rounded-lg shadow-3xs">
                        <BookOpen className="h-5 w-5" />
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* 📄 TELEMETRY METADATA CONTENT */}
                <div className="flex h-full flex-col justify-between py-2 space-y-5 lg:space-y-0">
                  <div className="space-y-4">

                    {/* BADGE BAR */}
                    <div className="text-muted-foreground inline-flex items-center gap-2.5 text-[10px] font-black tracking-[0.2em] uppercase">
                      <span
                        className={
                          isBrutalist
                            ? "border-border-strong bg-warning rounded-none border px-2 py-0.5 text-zinc-950 shadow-[1px_1px_0px_0px_#000]"
                            : "text-primary bg-primary/10 border border-primary/10 rounded-md px-2.5 py-0.5"
                        }
                      >
                        <I18n>Engineering Logs</I18n>
                      </span>
                      <span className="bg-border h-1 w-1 rounded-full opacity-60" />
                      <span className="inline-flex items-center gap-1 font-bold">
                        <Clock className="text-muted-foreground/60 h-3 w-3" />
                        <I18n>5 min read</I18n>
                      </span>
                    </div>

                    {/* TITLE HUB */}
                    <h2
                      className={cn(
                        "text-foreground hover:text-primary text-xl leading-snug font-black tracking-tight transition-colors duration-200 sm:text-2xl lg:text-3xl xl:text-4xl",
                        isBrutalist && "font-mono uppercase"
                      )}
                    >
                      <Link href={blogHref} className="hover:underline transition-all">
                        {title}
                      </Link>
                    </h2>

                    {/* DESCRIPTION PARAGRAPH */}
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed font-medium line-clamp-3 max-w-2xl">
                      {description}
                    </p>
                  </div>

                  {/* ACTION FOOTER BAR */}
                  <div className="pt-4 flex items-center justify-between border-t border-border/40 max-w-2xl lg:w-full">
                    <Button
                      variant={isBrutalist ? "default" : "outline"}
                      className={cn(
                        "border-border/80 bg-card hover:bg-background h-9 rounded-md px-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 shadow-3xs cursor-pointer",
                        isBrutalist && "shadow-brand border-border-strong bg-info hover:bg-info/80 h-10 rounded-none border-2 px-4 text-zinc-950 hover:shadow-none"
                      )}
                      onClick={() => window.open(blogHref, "_self")}
                    >
                      <span>
                        <I18n>Read full insights</I18n>
                      </span>
                      <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    </Button>

                    {/* CORE TELEMETRY TRACK DOTS */}
                    <div className="hidden items-center gap-1.5 select-none sm:flex">
                      {Array.from({ length: totalSlides }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setAnimate(false);
                            setTimeout(() => {
                              setCurrentIndex(i);
                              setAnimate(true);
                            }, 50);
                          }}
                          className={cn(
                            "h-1 rounded-full transition-all duration-500 cursor-pointer",
                            i === currentIndex ? "bg-primary w-6" : "bg-border w-1.5 opacity-60"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>

              </CardContent>
            </Card>
          </div>

          {/* LOWER CONTROLS PANEL */}
          <div className="mt-8 flex items-center justify-end border-t border-border/40 pt-6">
            <div className="relative flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrev}
                className="border-border/80 bg-card hover:bg-background text-muted-foreground hover:text-primary h-9 w-9 cursor-pointer transition-all shadow-3xs rounded-md"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>

              <span className="text-muted-foreground px-1 font-mono text-xs font-black tracking-widest select-none">
                <span className="text-foreground">{String(currentIndex + 1).padStart(2, "0")}</span>
                <span className="mx-0.5 opacity-35">/</span>
                <span>{String(totalSlides).padStart(2, "0")}</span>
              </span>

              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                className="border-border/80 bg-card hover:bg-background text-muted-foreground hover:text-primary h-9 w-9 cursor-pointer transition-all shadow-3xs rounded-md"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}