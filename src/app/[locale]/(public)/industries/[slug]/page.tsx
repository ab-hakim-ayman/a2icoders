import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industryService } from "@/features/industry/server";
import { blogService } from "@/features/blog/server";
import {
  SectionHeading,
  ProjectCard,
  StickyTableOfContents,
} from "@/components/content/details";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ContentRenderer, extractToc } from "@/components/content";
import { Link } from "@/shared/i18n";
import { ArrowUpRight, ArrowRight, Layers, FileText, LayoutTemplate } from "lucide-react";
import Image from "next/image";
import { CaseStudyCard } from "@/features/case-study";
import I18n from "@/shared/components/I18n";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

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

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const industry = await industryService.getPublicBySlug(slug);
    const description =
      industry.seoDescription || industry.shortDesc || `${industry.title} industry solutions`;
    return {
      title: industry.seoTitle || industry.title,
      description: truncate(description, 160),
      openGraph: {
        title: industry.seoTitle || industry.title,
        description: truncate(description, 160),
        images:
          industry.ogImage || industry.cardImage
            ? [industry.ogImage || industry.cardImage || ""]
            : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: industry.seoTitle || industry.title,
        description: truncate(description, 160),
        images:
          industry.ogImage || industry.cardImage
            ? [industry.ogImage || industry.cardImage || ""]
            : [],
      },
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function PublicIndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let industry;
  try {
    industry = await industryService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const blogsCatResponse = await blogService.getPublished({ category: slug, limit: 3 });
  let relatedBlogs = blogsCatResponse.data || [];
  if (relatedBlogs.length === 0) {
    const blogsTagResponse = await blogService.getPublished({ tag: slug, limit: 3 });
    relatedBlogs = blogsTagResponse.data || [];
  }

  const sortedServices = [...(industry.services || [])].sort(
    (a, b) => (a.order || 0) - (b.order || 0)
  );

  const relatedCaseStudies = (industry.projects || [])
    .map((p: any) => p.caseStudy)
    .filter((cs: any) => cs !== null && cs !== undefined);

  const json = industry.contentJson || {};
  
  const toc = extractToc(json, "industry") || [];
  const showToc = toc.length >= 2;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: industry.seoTitle || industry.title,
    description: industry.seoDescription || industry.shortDesc || industry.title,
    image: industry.cardImage ? [industry.cardImage] : [],
  };

  const mainImage = industry.heroImage || industry.cardImage;
  const uniqueImages = (industry.galleryImages || []).filter((img: string) => img !== mainImage);

  const shareUrl = `https://a2icoders.com/industries/${industry.slug}`;
  const shareTitle = encodeURIComponent(industry.title);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/industries"
        backLabel="Industries"
        eyebrow="Industry Expertise"
        title={industry.title}
        description={industry.shortDesc || `Tailored solutions for the ${industry.title} sector.`}
        badges={industry.isFeatured ? ["Featured Industry"] : []}
        stats={[
          { label: "Projects", value: String(industry._count?.projects || 0) },
          { label: "Services", value: String(industry._count?.services || 0) },
        ]}
        videoSrc={industry.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${industry.title} industry banner`}
        imagePosition="center"
      >
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:scale-105 hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
          >
            <I18n>Discuss Needs</I18n>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* Industry Impact Grid (At a Glance) */}
      {((industry._count?.services || 0) > 0 || (industry._count?.projects || 0) > 0 || relatedCaseStudies.length > 0) && (
        <section className="container-custom mx-auto mb-20 mt-12 px-4 sm:px-6">
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 bg-surface-elevated border border-border rounded-none sm:rounded-xl p-8 md:p-12 shadow-soft divide-y sm:divide-y-0 sm:divide-x divide-border/50">
              {industry._count?.services > 0 && (
                <div className="flex flex-col sm:pr-8 py-4 sm:py-0">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <Layers className="h-4 w-4" />
                    <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Relevant Services</I18n></span>
                  </div>
                  <div className="text-foreground text-3xl font-black">{industry._count.services}</div>
                </div>
              )}
              {industry._count?.projects > 0 && (
                <div className="flex flex-col sm:px-8 py-4 sm:py-0">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <LayoutTemplate className="h-4 w-4" />
                    <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Delivered Projects</I18n></span>
                  </div>
                  <div className="text-foreground text-3xl font-black">{industry._count.projects}</div>
                </div>
              )}
              {relatedCaseStudies.length > 0 && (
                <div className="flex flex-col sm:pl-8 py-4 sm:py-0">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <FileText className="h-4 w-4" />
                    <span className="text-[10px] font-black tracking-widest uppercase"><I18n>Success Stories</I18n></span>
                  </div>
                  <div className="text-foreground text-3xl font-black">{relatedCaseStudies.length}</div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Main Content Area (Two-Column Layout) */}
      {(Object.keys(json).length > 0 || industry.shortDesc) && (
        <section className="container-custom px-4 sm:px-6 mb-24">
          <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
            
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
                  <I18n>Share Insight</I18n>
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

            {/* Reading Column */}
            <div className="w-full min-w-0">
              {showToc && (
                <div className="mb-10 lg:hidden border-l border-border pl-4">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>On This Page</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}
              
              <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                {Object.keys(json).length > 0 ? (
                  <ContentRenderer
                    variant="industry"
                    content={json}
                    legacyContent={industry.shortDesc}
                  />
                ) : industry.shortDesc ? (
                  <div dangerouslySetInnerHTML={{ __html: industry.shortDesc }} />
                ) : null}
              </div>

              {/* Demo Video (if any) */}
              {industry.demoVideoUrl && (
                <div className="mt-16">
                  <h3 className="text-2xl font-bold mb-6">Industry Demonstration</h3>
                  <div className="relative aspect-video w-full rounded-none sm:rounded-xl overflow-hidden shadow-soft border border-border bg-muted">
                    <iframe 
                      src={industry.demoVideoUrl.replace("watch?v=", "embed/")} 
                      className="w-full h-full"
                      allowFullScreen
                      title="Demo Video"
                    />
                  </div>
                </div>
              )}

              {/* Mobile Share */}
              <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Insight:</I18n>
                </span>
                <div className="flex items-center gap-3">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaTwitter className="w-4 h-4" /></a>
                  <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaLinkedin className="w-4 h-4" /></a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaFacebook className="w-4 h-4" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-muted/30 border-y border-border py-20 sm:py-24">
          <div className="container-custom">
            <ScrollReveal>
              <SectionHeading title={"Visual Gallery"} centered />
            </ScrollReveal>
            <div className={`mt-12 grid gap-6 ${uniqueImages.length === 1 ? "grid-cols-1" : uniqueImages.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6"}`}>
              {uniqueImages.map((img: string, idx: number) => (
                <ScrollReveal key={idx} delay={idx * 100} className={`border-border bg-card shadow-soft hover:shadow-soft-hover relative overflow-hidden rounded-2xl border transition-all ui-card-hover ${uniqueImages.length === 1 ? "aspect-21/9" : uniqueImages.length === 2 ? "aspect-4/3" : "aspect-square"}`}>
                  <Image src={img} alt={"Gallery Image"} fill className="object-cover transition-transform duration-700 hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Designed For */}
      {sortedServices.length > 0 && (
        <section id="services" className="py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 text-center">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>How We Help</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Services Designed For</I18n>
              </h2>
            </ScrollReveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {sortedServices.map((service: any, idx: number) => (
                <ScrollReveal key={service.id} delay={idx * 100} className="h-full">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group bg-surface-elevated border border-border shadow-soft hover:shadow-soft-hover ui-card-hover flex h-full flex-col justify-center rounded-2xl p-8 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="text-foreground group-hover:text-primary pr-4 text-xl font-bold transition-colors leading-tight">
                        {service.title}
                      </h3>
                      <ArrowRight className="text-muted-foreground group-hover:text-primary h-5 w-5 shrink-0 transition-colors" />
                    </div>
                    {service.shortDesc && (
                      <p className="text-muted-foreground mt-4 text-sm font-medium leading-relaxed">
                        {service.shortDesc}
                      </p>
                    )}
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Built For */}
      {industry.projects && industry.projects.length > 0 && (
        <section id="featured-projects" className="bg-muted/30 border-y border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Selected Work</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Projects Built For</I18n>
              </h2>
            </ScrollReveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {industry.projects.map((project: any, idx: number) => (
                <ScrollReveal
                  key={project.id}
                  delay={idx * 100}
                  className={
                    idx === 0 && industry.projects.length > 2 ? "sm:col-span-2 lg:col-span-2" : ""
                  }
                >
                  <ProjectCard project={project} showImage={true} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Case Studies */}
      {relatedCaseStudies.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 text-center">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Meaningful Impact</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Transformation Stories</I18n>
              </h2>
            </ScrollReveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {relatedCaseStudies.map((caseStudy: any, idx: number) => (
                <ScrollReveal key={caseStudy.id} delay={idx * 100}>
                  <CaseStudyCard caseStudy={caseStudy} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Insights / Related Blogs */}
      {relatedBlogs.length > 0 && (
        <section className="bg-muted/30 border-t border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Thought Leadership</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Insights For</I18n>
              </h2>
            </ScrollReveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {relatedBlogs.map((blog: any, idx: number) => (
                <ScrollReveal key={blog.id} delay={idx * 100}>
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="group bg-card shadow-soft hover:shadow-soft-hover ui-card-hover border border-border flex h-full flex-col overflow-hidden rounded-2xl transition-all"
                  >
                    {blog.cardImage && (
                      <div className="bg-muted relative aspect-video w-full overflow-hidden border-b border-border/50">
                        <Image
                          src={blog.cardImage}
                          alt={blog.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 lg:p-8">
                      <div className="mb-4 flex gap-2">
                        {blog.categories?.slice(0, 1).map((c: any) => (
                          <span
                            key={c.id}
                            className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase border border-primary/20"
                          >
                            {c.title}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-foreground group-hover:text-primary text-xl font-bold tracking-tight transition-colors leading-tight">
                        {blog.title}
                      </h3>
                      {blog.excerpt && (
                        <p className="text-muted-foreground mt-4 line-clamp-3 text-sm font-medium leading-relaxed">
                          {blog.excerpt}
                        </p>
                      )}
                      <div className="text-muted-foreground mt-auto flex items-center justify-between pt-6 text-xs font-bold uppercase tracking-wider">
                        <span>
                          {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric", year: "numeric" }
                          )}
                        </span>
                        {blog.readTime && (
                          <span>
                            {blog.readTime} <I18n>min</I18n>
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="container-custom px-4 sm:px-6 text-center">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand ui-reveal-up flex flex-col items-center justify-center rounded-[2rem] border border-transparent px-8 py-16 sm:py-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
              
              <div className="relative z-10">
                <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                  <I18n>Ready to transform your industry?</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                  <I18n>
                    Discover how our comprehensive industry solutions can accelerate your business growth.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                  >
                    <span><I18n>Discuss Project</I18n></span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                  >
                    <I18n>Explore Services</I18n>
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
