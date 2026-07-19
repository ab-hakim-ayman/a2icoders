import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudyService } from "@/features/case-study/server";
import {
  SectionHeading,
  TestimonialCard,
  StickyTableOfContents,
} from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import { ArrowUpRight, ArrowRight, Briefcase, Layers, Code2, Calendar } from "lucide-react";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import Image from "next/image";
import I18n from "@/shared/components/I18n";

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
    const study = await caseStudyService.getPublicBySlug(slug);
    const description = study.seoDescription || study.shortDesc || study.project?.shortDesc || "";

    return {
      title: study.seoTitle || study.title,
      description: truncate(description, 160),
      openGraph: {
        title: study.seoTitle || study.title,
        description: truncate(description, 160),
        images:
          study.ogImage || study.cardImage || study.project?.cardImage
            ? [study.ogImage || study.cardImage || study.project?.cardImage || ""]
            : [],
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: study.seoTitle || study.title,
        description: truncate(description, 160),
        images:
          study.ogImage || study.cardImage || study.project?.cardImage
            ? [study.ogImage || study.cardImage || study.project?.cardImage || ""]
            : [],
      },
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function PublicCaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let study;
  try {
    study = await caseStudyService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const json = study.contentJson || {};
  const project = study.project;
  const mainImage = study.heroImage || study.cardImage || project?.cardImage;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.seoTitle || study.title,
    description: study.seoDescription || study.shortDesc || project?.shortDesc,
    image: mainImage ? [mainImage] : [],
  };

  let timelineValue = "N/A";
  if (project?.startDate && project?.endDate) {
    timelineValue = `${new Date(project.startDate).getFullYear()} - ${new Date(project.endDate).getFullYear()}`;
  } else if (project?.startDate) {
    const month = new Date(project.startDate).toLocaleString("en-US", { month: "short" });
    const year = new Date(project.startDate).getFullYear();
    timelineValue = `Active from ${month} ${year}`;
  } else if (project?.endDate) {
    timelineValue = `Delivered ${new Date(project.endDate).getFullYear()}`;
  }

  const uniqueImages = (study.galleryImages || []).filter((img: string) => img !== mainImage);
  const rawTocItems = extractToc(json, "CASE_STUDY") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];
  const shareUrl = `https://a2icoders.com/case-studies/${study.slug}`;
  const shareTitle = encodeURIComponent(study.title);

  /* 🔧 [Stats System Mapping] আপনার প্রজেক্টের কোর ডাটা ম্যাট্রিক্স সরাসরি ব্যানারে বাইন্ড করা হলো */
  const bannerStats = [
    ...(project?.client
      ? [{ label: "Client Partner", value: project.client.title.split(" ")[0] }]
      : []),
    { label: "Timeline Scope", value: timelineValue },
    ...(project?.technologies && project.technologies.length > 0
      ? [{ label: "Core Core Engine", value: project.technologies[0].title }]
      : []),
  ].slice(0, 4);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🚀 Feature Details Banner — Pure Enterprise Grade Setup */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/case-studies"
        backLabel="Case Studies"
        eyebrow={study.isFeatured ? "Featured Solution" : "Case Study Architecture"}
        title={study.title}
        description={study.shortDesc || `Explore the implementation details of ${study.title}.`}
        badges={project?.industry ? [project.industry.title] : []}
        stats={bannerStats}
        videoSrc={study.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${study.title} case study banner`}
        imagePosition="center"
      >
        {/* 🔧 [CTA Insertion] ব্যানারের টেক্সটের নিচে প্রফেশনাল লাইভ অ্যাকশন বাটন */}
        {project && (
          <div className="mt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-md px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-xs transition-all hover:-translate-y-0.5"
            >
              <I18n>Explore Active Product</I18n>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </FeatureDetailsBanner>

      {/* 📊 High-Telemetry Extended Data Grid */}
      {project && (
        <section className="container-custom mx-auto mt-12 mb-20 px-4 sm:px-6">
          <ScrollReveal>
            <div className="bg-card/40 border-border/80 grid grid-cols-2 gap-8 rounded-none border p-8 shadow-2xs sm:rounded-lg md:grid-cols-4 md:gap-12 md:p-12">
              {project.client && (
                <div className="flex flex-col gap-1.5">
                  <div className="text-muted-foreground flex items-center gap-2 select-none">
                    <Briefcase className="text-primary/80 h-3.5 w-3.5" />
                    <span className="text-[10px] font-black tracking-widest uppercase">
                      <I18n>Corporate Partner</I18n>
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
                      <I18n>Industry Segment</I18n>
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
              <div className="flex flex-col gap-1.5">
                <div className="text-muted-foreground flex items-center gap-2 select-none">
                  <Calendar className="text-primary/80 h-3.5 w-3.5" />
                  <span className="text-[10px] font-black tracking-widest uppercase">
                    <I18n>Lifecycle</I18n>
                  </span>
                </div>
                <p className="text-foreground text-base font-bold tracking-tight">
                  {timelineValue}
                </p>
              </div>
              {project.technologies && project.technologies.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <div className="text-muted-foreground flex items-center gap-2 select-none">
                    <Code2 className="text-primary/80 h-3.5 w-3.5" />
                    <span className="text-[10px] font-black tracking-widest uppercase">
                      <I18n>Engine Matrices</I18n>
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
      )}

      {/* Main Content Area */}
      {Object.keys(json).length > 0 && (
        <section className="container-custom mb-24 px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
            {/* Left Rail (Sticky TOC & Share) */}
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
                  <I18n>Share Study</I18n>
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

            {/* Reading Column */}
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
                <ContentRenderer variant="caseStudy" content={json} />
              </div>

              {/* Demo Video */}
              {study.demoVideoUrl && (
                <div className="mt-16">
                  <h3 className="mb-6 text-2xl font-bold tracking-tight">Project Demonstration</h3>
                  {/* 🔧 Rule 5: Edge bleed config - rounded-none on mobile, sm:rounded-lg on workspace viewports */}
                  <div className="border-border bg-muted/30 relative aspect-video w-full overflow-hidden rounded-none border shadow-xs sm:rounded-lg">
                    <iframe
                      src={study.demoVideoUrl.replace("watch?v=", "embed/")}
                      className="h-full w-full border-0"
                      allowFullScreen
                      title="Demo Video"
                    />
                  </div>
                </div>
              )}

              {/* Mobile Share */}
              <div className="border-border mt-12 flex items-center justify-between border-t pt-10 lg:hidden">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Study:</I18n>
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
        </section>
      )}

      {/* Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-card/30 border-border border-y py-20 sm:py-24">
          <div className="container-custom">
            <ScrollReveal>
              <SectionHeading title={"Visual Gallery"} centered />
            </ScrollReveal>
            {/* 🔧 [Manifesto Check] ল্যাপটপ রেজোলিউশনে গ্রিড উইডথ স্কেলিং ঠিক রাখা হয়েছে (xl:grid-cols-4) */}
            <div
              className={`mt-12 grid gap-6 ${uniqueImages.length === 1 ? "grid-cols-1" : uniqueImages.length === 2 ? "sm:grid-cols-2" : "3xl:grid-cols-5 5xl:grid-cols-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}
            >
              {uniqueImages.map((img: string, idx: number) => (
                <ScrollReveal
                  key={idx}
                  delay={idx * 40}
                  className={`border-border bg-card relative overflow-hidden rounded-md border shadow-xs transition-all ${uniqueImages.length === 1 ? "aspect-21/9" : uniqueImages.length === 2 ? "aspect-4/3" : "aspect-square"}`}
                >
                  <Image
                    src={img}
                    alt={"A2ICoders delivery log component thumbnail"}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-103"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {study.testimonials && study.testimonials.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-custom mx-auto">
            <ScrollReveal className="mb-16 text-center">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Voices From Journey</I18n>
              </span>
              <h2 className="text-foreground text-3xl font-black tracking-tight sm:text-4xl">
                <I18n>Client Feedback</I18n>
              </h2>
            </ScrollReveal>
            <div
              className={`grid grid-cols-1 gap-8 ${study.testimonials.length === 1 ? "mx-auto max-w-4xl" : "5xl:grid-cols-6 lg:grid-cols-2 xl:grid-cols-3"}`}
            >
              {study.testimonials.map((testimonial: any, idx: number) => (
                <ScrollReveal key={idx} delay={idx * 40}>
                  <TestimonialCard testimonial={testimonial} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities Applied */}
      {project && project.services && project.services.length > 0 && (
        <section className="bg-card/30 border-border border-t py-20 sm:py-24">
          <div className="container-custom">
            <ScrollReveal className="mb-12">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Capabilities Applied</I18n>
              </span>
              <h2 className="text-foreground text-3xl font-black tracking-tight sm:text-4xl">
                <I18n>Services Behind Delivery</I18n>
              </h2>
            </ScrollReveal>
            <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {project.services.map((service: any, idx: number) => (
                <ScrollReveal key={service.id} delay={idx * 40} className="h-full w-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group bg-card border-border/80 hover:bg-card/80 flex h-full flex-col justify-center rounded-lg border p-6 shadow-2xs transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {service.icon && (
                          <div className="bg-primary/10 text-primary flex h-9 w-9 shrink-0 items-center justify-center rounded-md">
                            <Image
                              src={service.icon}
                              alt=""
                              width={18}
                              height={18}
                              className="opacity-90"
                            />
                          </div>
                        )}
                        <h3 className="text-foreground group-hover:text-primary pr-4 text-sm leading-tight font-bold transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <ArrowRight className="text-muted-foreground group-hover:text-primary h-4 w-4 shrink-0 transition-colors" />
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final Newsletter CTA */}
      <section className="border-border bg-background border-t py-16 sm:py-24">
        <div className="container-custom px-4 text-center sm:px-6">
          <ScrollReveal>
            {/* 🔧 Rule 5: Radius adjusted to clean enterprise standard tokens (sm:rounded-lg) */}
            <div className="bg-foreground text-background shadow-brand relative flex flex-col items-center justify-center overflow-hidden rounded-none border border-transparent px-8 py-16 text-center sm:rounded-lg sm:py-20">
              <div className="bg-primary/20 absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/2 rounded-full blur-3xl"></div>
              <div className="bg-primary/20 absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/2 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-black tracking-tight md:text-5xl">
                  <I18n>Ready to build something extraordinary?</I18n>
                </h2>
                <p className="text-background/80 mx-auto mt-6 max-w-xl text-sm leading-relaxed font-medium md:text-base">
                  <I18n>
                    Let's discuss how our engineering team can help bring your vision to life, just
                    like we did for this project.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
                  >
                    <span>
                      <I18n>Start a Conversation</I18n>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/case-studies"
                    className="bg-background/10 hover:bg-background/20 text-background border-background/20 inline-flex items-center gap-2 rounded-md border px-8 py-4 text-sm font-bold backdrop-blur-sm transition-all"
                  >
                    <I18n>View More Work</I18n>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </article>
  );
}
