import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { projectService } from "@/features/project/server";
import { StickyTableOfContents, ImageGallery } from "@/components/content/details";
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
  CheckCircle2,
  Sparkles,
  BookOpen
} from "lucide-react";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook, FaGithub } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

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
      title: `${project.seoTitle || project.title} | Software Engineering Showcase`,
      description: truncate(description, 160),
      openGraph: {
        title: `${project.seoTitle || project.title} - Enterprise Product Showcase`,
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
    return { title: "Project Not Found" };
  }
}

export default async function PublicProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let project: any;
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
    timelineValue = `Active from ${month} ${year}`;
  } else if (project.endDate) {
    timelineValue = `Delivered ${new Date(project.endDate).getFullYear()}`;
  }

  const mainImage = project.cardImage || project.ogImage;
  const uniqueImages = (project.galleryImages || []).filter(
    (img: string) => img !== mainImage
  );

  const rawTocItems = extractToc(json, "project") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];
  const shareUrl = `https://a2icoders.com/projects/${project.slug}`;
  const shareTitle = encodeURIComponent(project.title);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🟢 1. Hero Feature Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/projects"
        backLabel="All Projects"
        eyebrow={project.isFeatured ? "Featured Product" : "Software Architecture"}
        title={project.title}
        description={project.shortDesc || `Production software platform engineered by A2ICoders.`}
        badges={[
          ...(project.industry ? [project.industry.title] : []),
          "Production Systems"
        ]}
        stats={[
          { label: "Timeline", value: timelineValue || "Active Lifecycle" },
          { label: "Client Partner", value: project.client?.title ? project.client.title.split(" ")[0] : "Internal Node" },
        ]}
        videoSrc={project.demoVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${project.title} project banner`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <I18n>Launch Active Product</I18n>
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface-elevated/80 border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all"
            >
              <FaGithub className="h-4 w-4" />
              <I18n>Repository</I18n>
            </a>
          )}
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Corporate Telemetry Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            {project.client && (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Briefcase className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Partner</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate">{project.client.title}</p>
                </div>
              </div>
            )}

            {project.industry && (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Layers className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Domain</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate">{project.industry.title}</p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Calendar className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Timeline</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{timelineValue || "Continuous"}</p>
              </div>
            </div>

            {project.technologies && project.technologies.length > 0 && (
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                  <Code2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Core Engine</I18n></p>
                  <p className="text-foreground text-xs font-bold truncate">
                    {project.technologies.slice(0, 2).map((t: any) => t.title).join(", ")}
                  </p>
                </div>
              </div>
            )}

            <div className="hidden lg:flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Status</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Deployed Active</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Reading & Architectural Documentation */}
      <section className="container-custom px-4 sm:px-6 mb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-10">
            {tocItems.length > 0 && (
              <div className="border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            <div className="border-l-2 border-border pl-4">
              <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Product</I18n>
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-3.5 h-3.5" /></div>
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-3.5 h-3.5" /></div>
                  LinkedIn
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                >
                  <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-3.5 h-3.5" /></div>
                  Facebook
                </a>
              </div>
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {tocItems.length > 0 && (
              <div className="mb-8 lg:hidden border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            {/* Core Rich Text Content */}
            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none font-medium prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed prose-img:rounded-xl">
              {json && Object.keys(json).length > 0 ? (
                <ContentRenderer variant="project" content={json} />
              ) : (
                <p className="text-muted-foreground leading-relaxed">{project.shortDesc}</p>
              )}
            </div>

            {/* Demo Video Embed */}
            {project.demoVideoUrl && (
              <div className="mt-14 pt-10 border-t border-border">
                <h3 className="text-xl font-bold tracking-tight mb-6"><I18n>Product Demonstration</I18n></h3>
                <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-md border border-border bg-muted">
                  <iframe
                    src={project.demoVideoUrl.replace("watch?v=", "embed/")}
                    className="w-full h-full border-0"
                    allowFullScreen
                    title="Demo Video"
                  />
                </div>
              </div>
            )}

            {/* Deep Dive Case Study Banner Card */}
            {project.caseStudy && (
              <div className="mt-12 bg-card/60 border border-primary/30 rounded-xl p-8 shadow-xs relative overflow-hidden">
                <div className="bg-primary/5 pointer-events-none absolute top-0 right-0 w-64 h-64 rounded-full blur-2xl" />
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-lg">
                    <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      <I18n>Case Study Available</I18n>
                    </span>
                    <h3 className="text-foreground text-xl font-bold"><I18n>Deep Dive into the Architecture</I18n></h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      <I18n>Read the full case study exploring technical constraints, business requirements, and operational benchmarks.</I18n>
                    </p>
                  </div>
                  <Link
                    href={`/case-studies/${project.caseStudy.slug}`}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all shrink-0 hover:-translate-y-0.5"
                  >
                    <I18n>Read Case Study</I18n>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Mobile Share Bar */}
            <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Product:</I18n>
              </span>
              <div className="flex items-center gap-2.5">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaTwitter className="w-3.5 h-3.5" /></a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaLinkedin className="w-3.5 h-3.5" /></a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaFacebook className="w-3.5 h-3.5" /></a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🟢 4. Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-card/40 border-y border-border py-16 sm:py-20">
          <div className="container-custom mx-auto px-4 sm:px-6">
            <ScrollReveal className="mb-10 text-center">
              <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2"><I18n>Interface Exhibits</I18n></p>
              <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight"><I18n>Screenshots & Media Gallery</I18n></h2>
            </ScrollReveal>
            <ImageGallery images={uniqueImages} />
          </div>
        </section>
      )}

      {/* 🟢 5. Capabilities & Services Provided (Prisma Services Relation) */}
      {project.services && project.services.length > 0 ? (
        <ServicePreviewSection
          items={project.services as any}
          limit={4}
          eyebrow="Capabilities Delivered"
          title="Services executed for this software system"
        />
      ) : (
        <ServicePreviewSection
          limit={3}
          eyebrow="Core Services"
          title="Engineering capabilities behind our product development"
        />
      )}

      {/* 🟢 6. Technology Stack Used (Prisma Technology Relation) */}
      {project.technologies && project.technologies.length > 0 ? (
        <TechnologyPreviewSection
          items={project.technologies as any}
          limit={12}
          eyebrow="Engine Stack"
          title="Technologies powering this application"
        />
      ) : (
        <TechnologyPreviewSection
          limit={12}
          eyebrow="Tech Engine"
          title="Production frameworks & cloud platforms"
        />
      )}

      {/* 🟢 7. Leadership & Engineering Perspectives */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Engineering Rigor"
        title="Perspectives on building high-scale production systems"
      />

      {/* 🟢 8. Client Testimonials & Endorsements */}
      <TestimonialPreviewSection
        limit={3}
        eyebrow="Client Verification"
        title="Partner feedback on system performance & delivery"
      />

      {/* 🟢 9. Similar Projects & Deliveries */}
      <ProjectPreviewSection
        limit={3}
        eyebrow="Portfolio Systems"
        title="Explore similar engineering projects"
      />

      {/* 🟢 10. Final Action CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Have a similar system in mind?</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Let&apos;s discuss how our senior engineers can design, build, and deploy custom software solutions tailored to your operational needs.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Schedule Engineering Consultation</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Explore Services</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </article>
  );
}