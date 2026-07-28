import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  Sparkles,
  Code2,
  Briefcase,
  Building2
} from "lucide-react";
import prisma from "@/core/server/prisma";
import { StickyTableOfContents, ImageGallery } from "@/components/content/details";
import { ContentRenderer, extractPlainText, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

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
      title: specialization.seoTitle || `${specialization.title} | Specialization Practice`,
      description,
      openGraph: {
        title: specialization.seoTitle || `${specialization.title} - Domain Practice`,
        description,
        images: specialization.ogImage || specialization.heroImage || specialization.cardImage ? [specialization.ogImage || specialization.heroImage || specialization.cardImage || ""] : [],
      },
    };
  } catch {
    return { title: "Specialization Not Found" };
  }
}

export default async function PublicSpecializationDetailPage({ params }: PageProps) {
  const { id } = await params;
  const specialization: any = await getSpecialization(id).catch(() => notFound());

  const otherSpecializations = await prisma.specialization.findMany({
    where: { status: "PUBLISHED", id: { not: specialization.id } },
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    take: 3,
  });

  const json = specialization.contentJson || {};
  const rawTocItems = extractToc(json, "specialization") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const mainImage = specialization.heroImage || specialization.cardImage;
  const uniqueImages = (specialization.galleryImages || []).filter((img: string) => img !== mainImage);

  const shareUrl = `https://a2icoders.com/specializations/${specialization.id}`;
  const shareTitle = encodeURIComponent(specialization.title);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">

      {/* 🟢 1. Hero Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/specializations"
        backLabel="All Practices"
        eyebrow={specialization.isFeatured ? "Featured Expertise" : "Domain Practice"}
        title={specialization.title}
        description={specialization.shortDesc || `Deep architectural capabilities and engineering solutions in ${specialization.title}.`}
        badges={[specialization.isFeatured ? "Core Specialty" : "Specialized Practice", "Enterprise Level"]}
        stats={[
          { label: "Active Services", value: `${specialization.services?.length || 0} Offerings` },
          { label: "Domain Tier", value: "Enterprise" },
        ]}
        videoSrc={specialization.heroVideoUrl || undefined}
        imageSrc={mainImage || undefined}
        imageAlt={`${specialization.title} specialization banner`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
          >
            <I18n>Consult Practice Leads</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Corporate Telemetry Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Specialization</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{specialization.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Layers className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Services</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{specialization.services?.length || 0} <I18n>Modules</I18n></p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Practice Focus</I18n></p>
                <p className="text-foreground text-xs font-bold truncate"><I18n>Deep Architecture</I18n></p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Verification</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Production Verified</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Reading & Architectural Domain Overview */}
      {(Object.keys(json).length > 0 || specialization.shortDesc) && (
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
                  <I18n>Share Practice</I18n>
                </p>
                <div className="flex flex-col gap-2.5">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaTwitter className="w-3.5 h-3.5" /></div> Twitter
                  </a>
                  <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaLinkedin className="w-3.5 h-3.5" /></div> LinkedIn
                  </a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold">
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border"><FaFacebook className="w-3.5 h-3.5" /></div> Facebook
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
                {Object.keys(json).length > 0 ? (
                  <ContentRenderer
                    variant="specialization"
                    content={json}
                  />
                ) : (
                  <p className="text-muted-foreground leading-relaxed">{specialization.shortDesc}</p>
                )}
              </div>

              {/* Demo Video Embed */}
              {specialization.demoVideoUrl && (
                <div className="mt-14 pt-10 border-t border-border">
                  <h3 className="text-xl font-bold tracking-tight mb-6"><I18n>Practice Demonstration</I18n></h3>
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-md border border-border bg-muted">
                    <iframe
                      src={specialization.demoVideoUrl.replace("watch?v=", "embed/")}
                      className="w-full h-full border-0"
                      allowFullScreen
                      title="Demo Video"
                    />
                  </div>
                </div>
              )}

              {/* Mobile Share Bar */}
              <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Practice:</I18n>
                </span>
                <div className="flex items-center gap-2.5">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaTwitter className="w-3.5 h-3.5" /></a>
                  <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaLinkedin className="w-3.5 h-3.5" /></a>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="bg-surface-elevated w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary transition-all"><FaFacebook className="w-3.5 h-3.5" /></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 🟢 4. Visual Gallery */}
      {uniqueImages.length > 0 && (
        <section className="bg-card/40 border-y border-border py-16 sm:py-20">
          <div className="container-custom mx-auto px-4 sm:px-6">
            <ScrollReveal className="mb-10 text-center">
              <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2"><I18n>Interface & Architecture</I18n></p>
              <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight"><I18n>Specialization Exhibits</I18n></h2>
            </ScrollReveal>
            <ImageGallery images={uniqueImages} />
          </div>
        </section>
      )}

      {/* 🟢 5. Related Services in this Specialization (Prisma Relation) */}
      {specialization.services && specialization.services.length > 0 ? (
        <ServicePreviewSection
          items={specialization.services as any}
          limit={6}
          eyebrow="Specialized Offerings"
          title={`Services engineered under ${specialization.title}`}
          description={`Modular capabilities and engineering services tailored specifically around ${specialization.title}.`}
        />
      ) : (
        <ServicePreviewSection
          limit={4}
          eyebrow="Core Services"
          title="Enterprise capabilities behind our engineering practice"
        />
      )}

      {/* 🟢 6. Applied Systems & Deliveries */}
      <ProjectPreviewSection
        limit={4}
        eyebrow="Applied Deliveries"
        title={`Production products built with ${specialization.title} expertise`}
      />

      {/* 🟢 7. Core Technology Engines */}
      <TechnologyPreviewSection
        limit={12}
        eyebrow="Tech Engine"
        title="Tools & frameworks supporting this specialization"
      />

      {/* 🟢 8. Specialist Engineering Leads */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Practice Specialists"
        title="Meet our architects driving this specialization"
      />

      {/* 🟢 9. Social Proof & Endorsements */}
      <TestimonialPreviewSection
        limit={3}
        eyebrow="Client Trust"
        title="Partner feedback on our specialized execution"
      />

      {/* 🟢 10. Leadership Perspectives */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Engineering Rigor"
        title="Perspectives on domain mastery & architectural excellence"
      />

      {/* 🟢 11. Other Specialization Domains */}
      {otherSpecializations.length > 0 && (
        <section className="bg-card/40 border-t border-border py-16 sm:py-20">
          <div className="container-custom mx-auto px-4 sm:px-6">
            <ScrollReveal className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-2"><I18n>Complementary Focus</I18n></p>
                <h2 className="text-foreground text-2xl sm:text-3xl font-bold tracking-tight"><I18n>Explore Other Specialization Domains</I18n></h2>
              </div>
              <Link
                href="/specializations"
                className="text-primary hover:text-primary/80 hidden items-center gap-2 font-bold tracking-wider uppercase text-xs transition-colors sm:flex"
              >
                <I18n>View All Practices</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {otherSpecializations.map((otherSpec: any, idx: number) => (
                <ScrollReveal key={otherSpec.id} delay={idx * 100}>
                  <Link
                    href={`/specializations/${otherSpec.id}`}
                    className="group border-border bg-card hover:bg-card/80 hover:border-primary/30 flex h-full flex-col justify-between overflow-hidden rounded-xl border p-8 transition-all shadow-2xs hover:-translate-y-0.5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span><I18n>Specialization</I18n></span>
                      </div>
                      <h3 className="text-foreground group-hover:text-primary text-lg font-bold tracking-tight transition-colors">
                        {otherSpec.title}
                      </h3>
                      {otherSpec.shortDesc && (
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3 font-medium">
                          {otherSpec.shortDesc}
                        </p>
                      )}
                    </div>
                    <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-bold uppercase tracking-wider text-primary">
                      <span><I18n>Explore Practice</I18n></span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 🟢 12. Final High-Conversion Enterprise CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Need specialized domain engineering?</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Schedule an architectural consultation with our senior domain practice leads to discuss your project requirements and infrastructure setup.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Schedule Domain Consultation</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/specializations"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Explore All Practices</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </article>
  );
}