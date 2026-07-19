import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import prisma from "@/core/server/prisma";
import { StickyTableOfContents, SectionHeading } from "@/components/content/details";
import { ContentRenderer, extractPlainText, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getSpecialization(id: string) {
  const spec = await prisma.specialization.findFirst({
    where: { id, status: "PUBLISHED" },
    include: {
      services: {
        where: { status: "PUBLISHED" }
      }
    }
  });
  if (!spec) notFound();
  return spec;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const specialization = await getSpecialization(id);
    const description =
      specialization.seoDescription || 
      specialization.shortDesc ||
      extractPlainText(specialization.contentJson) ||
      specialization.title;
      
    return {
      title: specialization.seoTitle || `${specialization.title} | A2I Coders`,
      description,
      openGraph: {
        title: specialization.seoTitle || specialization.title,
        description,
        images: specialization.ogImage || specialization.heroImage || specialization.cardImage ? [specialization.ogImage || specialization.heroImage || specialization.cardImage || ""] : [],
      },
    };
  } catch {
    return { title: "Not Found" };
  }
}

export default async function PublicSpecializationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const specialization = await getSpecialization(id);

  const otherSpecializations = await prisma.specialization.findMany({
    where: { status: "PUBLISHED", id: { not: specialization.id } },
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    take: 3,
  });

  const toc = extractToc(specialization.contentJson, "specialization") || [];
  const showToc = toc.length >= 2;
  
  const mainImage = specialization.heroImage || specialization.cardImage;
  const uniqueImages = (specialization.galleryImages || []).filter((img: string) => img !== mainImage);

  const shareUrl = `https://a2icoders.com/specializations/${specialization.id}`;
  const shareTitle = encodeURIComponent(specialization.title);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/specializations"
        backLabel="Specializations"
        eyebrow="Specialized Expertise"
        title={specialization.title}
        description={specialization.shortDesc || `Explore our capabilities in ${specialization.title}.`}
        badges={specialization.isFeatured ? ["Featured Expertise"] : []}
        stats={[
          { label: "Practice", value: "Core Domain" },
          { label: "Status", value: "Active" },
        ]}
        videoSrc={specialization.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${specialization.title} specialization banner`}
        imagePosition="center"
      >
        <div className="mt-8 flex justify-center">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:scale-105 hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
          >
            <I18n>Discuss Requirements</I18n>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* Value Proposition Grid (At a Glance) */}
      <section className="container-custom mx-auto mb-20 mt-12 px-4 sm:px-6">
        <ScrollReveal delay={200}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 bg-surface-elevated border border-border rounded-none sm:rounded-xl p-8 md:p-12 shadow-soft divide-y sm:divide-y-0 sm:divide-x divide-border/50">
            <div className="flex flex-col sm:pr-8 py-4 sm:py-0">
              <dt className="text-muted-foreground mb-3 text-[10px] font-black tracking-widest uppercase">
                <I18n>Specialization Area</I18n>
              </dt>
              <dd className="text-foreground text-xl font-bold leading-tight">{specialization.title}</dd>
            </div>
            <div className="flex flex-col sm:px-8 py-4 sm:py-0">
              <dt className="text-muted-foreground mb-3 text-[10px] font-black tracking-widest uppercase">
                <I18n>Focused Practice</I18n>
              </dt>
              <dd className="text-foreground text-xl font-bold leading-tight">
                <I18n>Deep Domain Knowledge</I18n>
              </dd>
            </div>
            <div className="flex flex-col sm:pl-8 py-4 sm:py-0">
              <dt className="text-muted-foreground mb-3 text-[10px] font-black tracking-widest uppercase">
                <I18n>Applied Expertise</I18n>
              </dt>
              <dd className="text-foreground text-xl font-bold leading-tight">
                <I18n>Strategic Delivery Capability</I18n>
              </dd>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Main Content Area (Two-Column Layout) */}
      {specialization.contentJson && (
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
                  <I18n>Share Expertise</I18n>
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
                <ContentRenderer 
                  variant="specialization" 
                  content={specialization.contentJson} 
                />
              </div>

              {/* Demo Video (if any) */}
              {specialization.demoVideoUrl && (
                <div className="mt-16">
                  <h3 className="text-2xl font-bold mb-6">Expertise Demonstration</h3>
                  <div className="relative aspect-video w-full rounded-none sm:rounded-xl overflow-hidden shadow-soft border border-border bg-muted">
                    <iframe 
                      src={specialization.demoVideoUrl.replace("watch?v=", "embed/")} 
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
                  <I18n>Share Expertise:</I18n>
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

      {/* Related Services */}
      {specialization.services && specialization.services.length > 0 && (
        <section className="py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="text-center mb-16">
              <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Capabilities & Solutions</I18n>
              </span>
              <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                <I18n>Services in this Expertise</I18n>
              </h2>
            </ScrollReveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {specialization.services.map((service: any, idx: number) => (
                <ScrollReveal key={service.id} delay={idx * 100} className="h-full">
                  <Link href={`/services/${service.slug}`} className="group bg-surface-elevated border border-border shadow-soft hover:shadow-soft-hover ui-card-hover flex h-full flex-col justify-center rounded-2xl p-8 transition-all">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        {service.icon ? (
                          <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                            <Image src={service.icon} alt="" width={20} height={20} className="opacity-90" />
                          </div>
                        ) : (
                          <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                            <Layers className="h-5 w-5" />
                          </div>
                        )}
                        <h3 className="text-foreground group-hover:text-primary pr-4 text-lg font-bold transition-colors leading-tight">
                          {service.title}
                        </h3>
                      </div>
                      <ArrowRight className="text-muted-foreground group-hover:text-primary h-5 w-5 shrink-0 transition-colors" />
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Expertise */}
      {otherSpecializations.length > 0 && (
        <section className="bg-muted/30 border-t border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                  <I18n>Broader Focus</I18n>
                </span>
                <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                  <I18n>Other Expertise</I18n>
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {otherSpecializations.map((otherSpec, idx) => (
                <ScrollReveal key={otherSpec.id} delay={idx * 100}>
                  <Link
                    href={`/specializations/${otherSpec.id}`}
                    className="group border-border bg-card shadow-soft hover:shadow-soft-hover hover:border-primary/20 ui-card-hover flex h-full flex-col overflow-hidden rounded-2xl border transition-all"
                  >
                    {otherSpec.heroImage ? (
                      <div className="border-border/50 bg-muted relative aspect-[16/10] w-full overflow-hidden border-b">
                        <Image
                          src={otherSpec.heroImage}
                          alt={otherSpec.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="border-border/50 bg-muted text-muted-foreground flex aspect-[16/10] w-full items-center justify-center border-b text-4xl">
                        {otherSpec.icon || "💡"}
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-6 lg:p-8">
                      <h3 className="text-foreground mb-3 text-xl font-bold tracking-tight">
                        {otherSpec.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 line-clamp-3 text-sm leading-relaxed">
                        {otherSpec.shortDesc}
                      </p>
                      <div className="text-primary group-hover:text-primary-hover mt-auto flex items-center text-sm font-bold transition-colors uppercase tracking-wider">
                        <I18n>View Specialization</I18n>{" "}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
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
                  <I18n>Ready to leverage our expertise?</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                  <I18n>
                    Let's discuss how our deep domain knowledge can help you build scalable and successful solutions.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                  >
                    <span><I18n>Discuss Requirements</I18n></span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/services"
                    className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                  >
                    <I18n>Explore All Services</I18n>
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
