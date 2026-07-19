import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceService } from "@/features/service/server";
import {
  SectionHeading,
  TestimonialCard,
  FaqAccordion,
  ProjectCard,
  StickyTableOfContents,
} from "@/components/content/details";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import { ContentRenderer, extractToc } from "@/components/content";
import { CaseStudyCard } from "@/features/case-study";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Briefcase,
  Tag as TagIcon,
  FolderOpen,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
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
    const service = await serviceService.getPublicBySlug(slug);
    const description =
      service.seoDescription || service.shortDesc || stripHtml(JSON.stringify(service.contentJson));
    return {
      title: service.seoTitle || service.title,
      description: truncate(description, 160),
      openGraph: {
        title: service.seoTitle || service.title,
        description: truncate(description, 160),
        images:
          service.ogImage || service.heroImage ? [service.ogImage || service.heroImage || ""] : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: service.seoTitle || service.title,
        description: truncate(description, 160),
        images:
          service.ogImage || service.heroImage ? [service.ogImage || service.heroImage || ""] : [],
      },
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function PublicServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let service: any;
  try {
    service = await serviceService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const json = service.contentJson || {};

  const toc = extractToc(json, "service") || [];
  const showToc = toc.length >= 2;
  const shareUrl = `https://a2icoders.com/services/${service.slug}`;
  const shareTitle = encodeURIComponent(service.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.seoTitle || service.title,
    description: service.seoDescription || service.shortDesc || service.title,
    provider: {
      "@type": "Organization",
      name: "A2I Coders",
    },
    image: service.heroImage ? [service.heroImage] : [],
  };

  const relatedCaseStudies = (service.projects || [])
    .map((p: any) => p.caseStudy)
    .filter((cs: any) => cs !== null && cs !== undefined);

  return (
    <article className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {service.faqs && service.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: service.faqs.map((faq: any) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            }),
          }}
        />
      )}

      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/services"
        backLabel="Services"
        eyebrow={service.isFeatured ? "Featured Service" : "Service"}
        title={service.title}
        description={service.shortDesc || `Explore our ${service.title} service offerings.`}
        badges={service.categories && service.categories.length > 0 ? [service.categories[0].title] : ["Core Service"]}
        stats={[
          { label: "Projects", value: String(service._count?.projects || 0) },
          { label: "Capabilities", value: String(service.specializations?.length || 0) },
        ]}
        videoSrc={service.heroVideoUrl || undefined}
        imageSrc={service.heroImage || undefined}
        imageAlt={`${service.title} service banner`}
        imagePosition="center"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?service=${service.slug}`}
            className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition"
          >
            <I18n>Discuss Requirements</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          {service.projects && service.projects.length > 0 && (
            <Link
              href="#projects"
              className="border-border bg-background/50 text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-semibold transition"
            >
              <I18n>Explore Related Work</I18n>
            </Link>
          )}
        </div>
      </FeatureDetailsBanner>

      <section className="container-custom mt-12 px-4 sm:px-6 mb-24">
        <div className="grid items-start gap-12 lg:grid-cols-[200px_1fr_250px] xl:grid-cols-[240px_1fr_300px] 3xl:grid-cols-[260px_1fr_360px]">

          {/* Left Rail (Sticky TOC & Share) */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-12">
            {showToc && (
              <div className="border-l border-border pl-4">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="pl-4">
              <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                <I18n>Share Service</I18n>
              </p>
              <div className="flex flex-col gap-3">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-4 h-4" /></div> Twitter
                </a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-4 h-4" /></div> LinkedIn
                </a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium">
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-4 h-4" /></div> Facebook
                </a>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT (Reading Column) */}
          <div className="w-full min-w-0 space-y-20">
            {showToc && (
              <div className="mb-10 lg:hidden border-l border-border pl-4">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            {/* Overview */}
            {Object.keys(json).length > 0 && (
              <ScrollReveal>
                <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                  <ContentRenderer variant="service" content={json} />
                </div>
              </ScrollReveal>
            )}

            {/* Specializations */}
            {service.specializations && service.specializations.length > 0 && (
              <div id="specializations">
                <ScrollReveal>
                  <span className="text-primary mb-2 inline-block text-sm font-semibold tracking-wider uppercase">
                    <I18n>Capabilities</I18n>
                  </span>
                  <SectionHeading title="Our Core Expertise" />
                </ScrollReveal>
                <div className="mt-8 grid sm:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6 gap-6">
                  {service.specializations.map((spec: any, idx: number) => (
                    <ScrollReveal key={spec.id} delay={idx * 100}>
                      <div className="bg-surface-elevated border border-border shadow-soft hover:shadow-soft-hover ui-card-hover rounded-none sm:rounded-lg p-6 h-full flex flex-col transition-all">
                        <div className="flex items-center gap-4 mb-4">
                          {spec.icon ? (
                            <div className="bg-primary/10 text-primary w-12 h-12 flex items-center justify-center rounded-md">
                              <Image src={spec.icon} alt={spec.title} width={24} height={24} className="opacity-90" />
                            </div>
                          ) : (
                            <div className="bg-primary/10 text-primary w-12 h-12 flex items-center justify-center rounded-lg">
                              <CheckCircle2 className="w-6 h-6" />
                            </div>
                          )}
                          <h4 className="text-foreground text-lg font-bold">{spec.title}</h4>
                        </div>
                        {spec.shortDesc && (
                          <p className="text-muted-foreground text-sm flex-1">{spec.shortDesc}</p>
                        )}
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

            {/* Case Studies */}
            {relatedCaseStudies.length > 0 && (
              <div id="case-studies">
                <ScrollReveal>
                  <span className="text-primary mb-2 inline-block text-sm font-semibold tracking-wider uppercase">
                    <I18n>Transformation Stories</I18n>
                  </span>
                  <SectionHeading title="Strategy And Impact" />
                </ScrollReveal>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
                  {relatedCaseStudies.map((caseStudy: any, idx: number) => (
                    <ScrollReveal key={caseStudy.id} delay={idx * 100}>
                      <CaseStudyCard caseStudy={caseStudy} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {service.projects && service.projects.length > 0 && (
              <div id="projects">
                <ScrollReveal>
                  <span className="text-primary mb-2 inline-block text-sm font-semibold tracking-wider uppercase">
                    <I18n>Selected Work</I18n>
                  </span>
                  <SectionHeading title="Projects Delivered" />
                </ScrollReveal>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
                  {service.projects.slice(0, 4).map((project: any, idx: number) => (
                    <ScrollReveal key={project.id} delay={idx * 100}>
                      <ProjectCard project={project} showImage={true} />
                    </ScrollReveal>
                  ))}
                </div>
                {service.projects.length > 4 && (
                  <div className="mt-10 flex justify-center">
                    <Link
                      href="/projects"
                      className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-semibold transition"
                    >
                      <I18n>View All Projects</I18n> <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Testimonials */}
            {service.testimonials && service.testimonials.length > 0 && (
              <div id="testimonials">
                <ScrollReveal>
                  <span className="text-primary mb-2 inline-block text-sm font-semibold tracking-wider uppercase">
                    <I18n>Client Perspective</I18n>
                  </span>
                  <SectionHeading title="Trusted By Teams" />
                </ScrollReveal>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
                  {service.testimonials.map((testimonial: any, idx: number) => (
                    <ScrollReveal key={testimonial.id} delay={idx * 100}>
                      <TestimonialCard testimonial={testimonial} />
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div id="faqs">
                <ScrollReveal>
                  <span className="text-primary mb-2 inline-block text-sm font-semibold tracking-wider uppercase">
                    <I18n>Common Questions</I18n>
                  </span>
                  <SectionHeading title="Everything You Need" />
                </ScrollReveal>
                <div className="mt-8">
                  <FaqAccordion items={service.faqs} />
                </div>
              </div>
            )}

          </div>

          {/* STICKY SIDEBAR (Right Column) */}
          <aside className="w-full lg:w-[360px] shrink-0">
            <div className="sticky top-28 space-y-8">

              {/* CTA Card */}
              <ScrollReveal delay={100}>
                <div className="bg-surface-elevated border border-border shadow-soft rounded-none sm:rounded-lg p-8 ui-card-hover relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ArrowUpRight className="w-24 h-24 text-primary" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-foreground text-2xl font-bold mb-3">
                      <I18n>Ready to Build?</I18n>
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                      <I18n>Discover how our tailored</I18n> <span className="font-semibold text-foreground">{service.title}</span> <I18n>solutions can drive success for your business.</I18n>
                    </p>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:shadow-brand-hover w-full flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition-all"
                    >
                      <I18n>Start Conversation</I18n>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              {/* Service Metadata Container */}
              <ScrollReveal delay={200}>
                <div className="bg-card border border-border shadow-sm rounded-none sm:rounded-lg p-6 space-y-8">

                  {/* Categories */}
                  {service.categories && service.categories.length > 0 && (
                    <div>
                      <h4 className="text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-wider mb-4">
                        <FolderOpen className="w-4 h-4 text-primary" />
                        <I18n>Categories</I18n>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.categories.map((cat: any) => (
                          <span key={cat.id} className="bg-muted text-muted-foreground border border-transparent hover:border-border text-xs font-medium px-3 py-1.5 rounded-md transition-colors">
                            {cat.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {service.tags && service.tags.length > 0 && (
                    <div>
                      <h4 className="text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-wider mb-4">
                        <TagIcon className="w-4 h-4 text-primary" />
                        <I18n>Tags</I18n>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag: any) => (
                          <span key={tag.id} className="border border-border text-foreground hover:bg-muted text-xs font-medium px-3 py-1.5 rounded-md transition-colors">
                            #{tag.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies */}
                  {service.technologies && service.technologies.length > 0 && (
                    <div>
                      <h4 className="text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-wider mb-4">
                        <Code2 className="w-4 h-4 text-primary" />
                        <I18n>Core Technologies</I18n>
                      </h4>
                      <div className="flex flex-wrap gap-3">
                        {service.technologies.map((tech: any) => (
                          <div key={tech.id} className="group relative flex items-center justify-center w-12 h-12 rounded-none sm:rounded-lg bg-background border border-border shadow-xs hover:border-primary/50 transition-colors">
                            {tech.logo ? (
                              <Image src={tech.logo} alt={tech.title} width={24} height={24} className="opacity-80 group-hover:opacity-100 transition-opacity" />
                            ) : (
                              <span className="text-xs font-semibold">{tech.title.slice(0, 2)}</span>
                            )}
                            <div className="absolute -bottom-8 bg-foreground text-background text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                              {tech.title}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Industries */}
                  {service.industries && service.industries.length > 0 && (
                    <div>
                      <h4 className="text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-wider mb-4">
                        <Briefcase className="w-4 h-4 text-primary" />
                        <I18n>Relevant Industries</I18n>
                      </h4>
                      <div className="space-y-3">
                        {service.industries.map((ind: any) => (
                          <Link key={ind.id} href={`/industries/${ind.slug}`} className="group flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all">
                            <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{ind.title}</span>
                            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </ScrollReveal>
            </div>
          </aside>
        </div>
      </section>

      {/* Final Full-width CTA */}
      <section className="bg-muted py-16 sm:py-24 border-t border-border">
        <div className="container-custom">
          <div className="mx-auto max-w-3xl text-center">
            <ScrollReveal>
              <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
                <I18n>Transform Your Vision Into Reality</I18n>
              </h2>
              <p className="text-muted-foreground mt-6 text-lg max-w-2xl mx-auto">
                <I18n>Our team is ready to collaborate and build high-quality solutions using top-tier technologies. Let's make it happen.</I18n>
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="bg-foreground text-background shadow-soft hover:shadow-soft-hover hover:scale-105 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                >
                  <I18n>Start Your Project</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="border-border bg-background text-foreground hover:bg-muted inline-flex items-center gap-2 rounded-full border px-8 py-4 text-sm font-semibold transition-all"
                >
                  <I18n>Explore All Services</I18n>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </article>
  );
}
