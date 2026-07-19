import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectService } from "@/features/project/server";
import { SectionHeading, StickyTableOfContents } from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  ArrowRight,
  Calendar,
  Code2,
  Layers,
  Briefcase,
  ExternalLink,
  PlayCircle,
} from "lucide-react";
import Image from "next/image";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

function stripHtml(input: string | null | undefined) {
  return (input || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(str: string, length: number) {
  const cleanStr = stripHtml(str);
  if (cleanStr.length <= length) return cleanStr;
  return cleanStr.substring(0, length) + "...";
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await projectService.getPublicBySlug(slug);
    const description = project.seoDescription ?? project.shortDesc ?? "";

    return {
      title: project.seoTitle || project.title,
      description: truncate(description, 160),
      openGraph: {
        title: project.seoTitle || project.title,
        description: truncate(description, 160),
        images:
          (project.ogImage ?? project.cardImage)
            ? [project.ogImage ?? project.cardImage ?? ""]
            : [],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: project.seoTitle || project.title,
        description: truncate(description, 160),
        images:
          (project.ogImage ?? project.cardImage)
            ? [project.ogImage ?? project.cardImage ?? ""]
            : [],
      },
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function PublicProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let project;
  try {
    project = await projectService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const json = project.contentJson || {};

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.seoTitle || project.title,
    description: project.seoDescription || project.shortDesc || project.title,
    image: project.cardImage ? [project.cardImage] : [],
  };

  let timelineValue = "";
  if (project.startDate && project.endDate) {
    timelineValue = `${new Date(project.startDate).getFullYear()} - ${new Date(project.endDate).getFullYear()}`;
  } else if (project.startDate) {
    const month = new Date(project.startDate).toLocaleString("en-US", { month: "short" });
    const year = new Date(project.startDate).getFullYear();
    timelineValue = `Started ${month} ${year}`;
  } else if (project.endDate) {
    timelineValue = `Completed ${new Date(project.endDate).getFullYear()}`;
  }

  const uniqueImages = (project.galleryImages || []).filter(
    (img: string) => img !== project.cardImage
  );

  const rawTocItems = extractToc(json, "project") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];
  const shareUrl = `https://a2icoders.com/projects/${project.slug}`;
  const shareTitle = encodeURIComponent(project.title);

  return (
    <article className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/projects"
        backLabel="Projects"
        eyebrow={project.isFeatured ? "Featured Project" : "Project"}
        title={project.title}
        description={project.shortDesc || `Explore the ${project.title} project by A2ICoders.`}
        badges={project.industry ? [project.industry.title] : []}
        stats={[
          { label: "Timeline", value: timelineValue || "Ongoing" },
          { label: "Client", value: project.client?.title || "Internal" },
        ]}
        videoSrc={project.demoVideoUrl || undefined}
        imageSrc={project.cardImage || project.ogImage || undefined}
        imageAlt={`${project.title} project banner`}
        imagePosition="center"
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground shadow-brand hover:bg-primary/90 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
            >
              <I18n>View Live Product</I18n>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.demoVideoUrl && (
            <a
              href={project.demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border bg-background/50 text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-md border px-6 py-3 text-sm font-bold transition-all"
            >
              <I18n>Watch Demo</I18n>
              <PlayCircle className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-border bg-background/50 text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-md border px-6 py-3 text-sm font-bold transition-all"
            >
              <I18n>View Source</I18n>
              <Code2 className="h-4 w-4" />
            </a>
          )}
        </div>
      </FeatureDetailsBanner>

      {/* Key Metrics Grid */}
      <section className="container-custom mx-auto mt-12 mb-20 px-4 sm:px-6">
        <ScrollReveal delay={200}>
          <div className="bg-card/40 border-border/80 grid grid-cols-2 gap-8 rounded-none border p-8 shadow-2xs sm:rounded-lg md:grid-cols-4 md:gap-12 md:p-12">
            {project.client && (
              <div className="flex flex-col gap-1.5">
                <div className="text-muted-foreground flex items-center gap-2 select-none">
                  <Briefcase className="text-primary/80 h-3.5 w-3.5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    <I18n>Client</I18n>
                  </span>
                </div>
                <p className="text-foreground text-base font-bold tracking-tight">
                  {project.client.title}
                </p>
              </div>
            )}
            {project.industry && (
              <div className="flex flex-col gap-1.5">
                <div className="text-muted-foreground flex items-center gap-2 select-none">
                  <Layers className="text-primary/80 h-3.5 w-3.5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    <I18n>Industry</I18n>
                  </span>
                </div>
                <Link
                  href={`/industries/${project.industry.slug}`}
                  className="text-foreground hover:text-primary text-base font-bold transition-colors"
                >
                  {project.industry.title}
                </Link>
              </div>
            )}
            {timelineValue && (
              <div className="flex flex-col gap-1.5">
                <div className="text-muted-foreground flex items-center gap-2 select-none">
                  <Calendar className="text-primary/80 h-3.5 w-3.5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    <I18n>Timeline</I18n>
                  </span>
                </div>
                <p className="text-foreground text-base font-bold tracking-tight">
                  {timelineValue}
                </p>
              </div>
            )}
            {project.technologies.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <div className="text-muted-foreground flex items-center gap-2 select-none">
                  <Code2 className="text-primary/80 h-3.5 w-3.5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    <I18n>Tech Stack</I18n>
                  </span>
                </div>
                <p className="text-foreground truncate text-base font-bold tracking-tight">
                  {project.technologies
                    .slice(0, 3)
                    .map((t: any) => t.title)
                    .join(", ")}
                  {project.technologies.length > 3 && "..."}
                </p>
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* Overview */}
      <section className="py-16 sm:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-4xl text-center">
            <ScrollReveal>
              <span className="text-primary mb-4 inline-block text-sm font-bold tracking-wider uppercase">
                <I18n>Overview</I18n>
              </span>
              <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
                {project.title}
              </h2>
              <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
                {project.shortDesc}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Content with TOC + Share */}
      {Object.keys(json).length > 0 && (
        <section className="pb-16 sm:pb-24">
          <div className="container-custom px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
              <aside className="hidden lg:block sticky top-28 self-start space-y-12">
                {tocItems.length > 0 && (
                  <div className="border-border/80 border-l pl-4">
                    <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                      <I18n>On This Page</I18n>
                    </p>
                    <StickyTableOfContents items={tocItems} />
                  </div>
                )}

                <div className="pl-4">
                  <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>Share Project</I18n>
                  </p>
                  <div className="flex flex-col gap-3">
                    <a
                      href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                    >
                      <div className="bg-muted border-border/80 flex h-8 w-8 items-center justify-center rounded-full border">
                        <FaTwitter className="h-4 w-4" />
                      </div>{" "}
                      Twitter
                    </a>
                    <a
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                    >
                      <div className="bg-muted border-border/80 flex h-8 w-8 items-center justify-center rounded-full border">
                        <FaLinkedin className="h-4 w-4" />
                      </div>{" "}
                      LinkedIn
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                    >
                      <div className="bg-muted border-border/80 flex h-8 w-8 items-center justify-center rounded-full border">
                        <FaFacebook className="h-4 w-4" />
                      </div>{" "}
                      Facebook
                    </a>
                  </div>
                </div>
              </aside>

              <div className="w-full min-w-0">
                {tocItems.length > 0 && (
                  <div className="border-border/80 mb-10 border-l pl-4 lg:hidden">
                    <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                      <I18n>On This Page</I18n>
                    </p>
                    <StickyTableOfContents items={tocItems} />
                  </div>
                )}

                <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                  <ContentRenderer variant="project" content={json} />
                </div>

                {/* Mobile Share */}
                <div className="border-border mt-12 flex items-center justify-between border-t pt-10 lg:hidden">
                  <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                    <I18n>Share Project:</I18n>
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                      className="bg-muted border-border text-foreground hover:text-primary hover:border-primary/50 flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                    >
                      <FaTwitter className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                      className="bg-muted border-border text-foreground hover:text-primary hover:border-primary/50 flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                    >
                      <FaLinkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      className="bg-muted border-border text-foreground hover:text-primary hover:border-primary/50 flex h-10 w-10 items-center justify-center rounded-full border transition-all"
                    >
                      <FaFacebook className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Services & Technologies */}
      {(project.services.length > 0 || project.technologies.length > 0) && (
        <section className="bg-muted/30 border-border border-y py-16 sm:py-24">
          <div className="container-custom">
            {project.services.length > 0 && (
              <div className="mb-16">
                <ScrollReveal>
                  <SectionHeading title="Related Services" />
                </ScrollReveal>
                <div className="3xl:grid-cols-4 4xl:grid-cols-5 mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {project.services.map((service: any, idx: number) => (
                    <ScrollReveal key={service.id} delay={idx * 100}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group border-border bg-card shadow-soft hover:shadow-soft-hover flex h-full flex-col justify-center rounded-lg border p-6 transition-all hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-foreground group-hover:text-primary pr-4 text-lg font-bold transition-colors">
                            {service.title}
                          </h3>
                          <ArrowRight className="text-muted-foreground group-hover:text-primary h-5 w-5 shrink-0 transition-colors" />
                        </div>
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

            {project.technologies.length > 0 && (
              <div>
                <ScrollReveal>
                  <SectionHeading title="Technology Stack" />
                </ScrollReveal>
                <div className="mt-10 flex flex-wrap gap-3">
                  {project.technologies.map((tech: any, idx: number) => (
                    <ScrollReveal key={tech.id} delay={idx * 50}>
                      <div className="border-border bg-card text-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium shadow-xs">
                        <Code2 className="text-primary h-4 w-4" />
                        {tech.title}
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container-custom">
            <ScrollReveal>
              <SectionHeading title="Visual Gallery" centered />
            </ScrollReveal>
            <div
              className={`mt-12 grid gap-6 ${uniqueImages.length === 1 ? "grid-cols-1" : uniqueImages.length === 2 ? "sm:grid-cols-2" : "3xl:grid-cols-4 4xl:grid-cols-5 sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {uniqueImages.map((img: string, idx: number) => (
                <ScrollReveal
                  key={idx}
                  delay={idx * 100}
                  className={`border-border bg-muted shadow-soft relative overflow-hidden rounded-lg border ${uniqueImages.length === 1 ? "aspect-21/9" : uniqueImages.length === 2 ? "aspect-4/3" : "aspect-square"}`}
                >
                  <Image
                    src={img}
                    alt="Project gallery image"
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Case Study CTA */}
      {project.caseStudy && (
        <section className="pb-16 sm:pb-24">
          <div className="container-custom">
            <ScrollReveal className="bg-card border-primary/20 shadow-soft relative overflow-hidden rounded-lg border px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="from-primary/5 absolute inset-0 bg-gradient-to-br via-transparent to-transparent" />
              <div className="relative z-10 mx-auto max-w-2xl">
                <span className="bg-primary/10 text-primary inline-flex items-center rounded-full px-4 py-2 text-[10px] font-bold tracking-[0.3em] uppercase">
                  <I18n>Deep Dive</I18n>
                </span>
                <h2 className="text-foreground mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                  <I18n>Explore the Full Case Study</I18n>
                </h2>
                <p className="text-muted-foreground mt-4 text-lg">
                  <I18n>
                    Discover the complete architecture, challenges, and solutions behind this
                    project.
                  </I18n>
                </p>
                <div className="mt-8">
                  <Link
                    href={`/case-studies/${project.caseStudy.slug}`}
                    className="bg-foreground text-background shadow-brand hover:shadow-brand-hover inline-flex items-center gap-2 rounded-md px-8 py-4 text-base font-bold transition-all hover:-translate-y-0.5"
                  >
                    <I18n>View Case Study</I18n>
                    <ArrowUpRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="border-border bg-muted/30 border-t py-16 sm:py-24">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <ScrollReveal>
              <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
                <I18n>Have a similar project in mind?</I18n>
              </h2>
              <p className="text-muted-foreground mt-4 text-lg">
                <I18n>
                  Let&apos;s discuss how we can bring your vision to life with our engineering
                  expertise.
                </I18n>
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground shadow-brand hover:bg-primary/90 inline-flex items-center gap-2 rounded-md px-8 py-4 text-sm font-bold transition-all hover:-translate-y-0.5"
                >
                  <I18n>Discuss Your Project</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-md border px-8 py-4 text-sm font-bold transition-all"
                >
                  <I18n>Explore Services</I18n>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </article>
  );
}
