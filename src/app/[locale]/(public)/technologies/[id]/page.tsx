import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { technologyService } from "@/features/technology/server";
import { StickyTableOfContents, BadgeList } from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  ArrowUpRight,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  FolderOpen,
  CheckCircle2,
  Sparkles,
  Award,
  Tag as TagIcon
} from "lucide-react";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

// 🎯 Universal Ecosystem Components Integration
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { BlogPreviewSection } from "@/features/blog/components/BlogPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getTechnology(id: string) {
  const technology = await technologyService.getById(id);
  if (!technology || technology.status !== "PUBLISHED") notFound();
  return technology;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const technology = await getTechnology(id);
    const description = technology.shortDesc || `Explore architecture patterns, frameworks, and deployment capabilities powered by ${technology.title}.`;
    return {
      title: `${technology.title} | Tech Stack & Framework`,
      description,
      openGraph: {
        title: `${technology.title} - Technology Engine`,
        description,
        images: technology.logo ? [technology.logo] : [],
      },
    };
  } catch {
    return { title: "Technology Details" };
  }
}

export default async function PublicTechnologyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const technology: any = await getTechnology(id).catch(() => notFound());

  const isImage = technology.logo ? /^(https?:\/\/|\/)/i.test(technology.logo) : false;

  const json = technology.contentJson || {};
  const rawTocItems = extractToc(json, "TECHNOLOGY") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const shareUrl = `https://a2icoders.com/technologies/${technology.slug || technology.id}`;
  const shareTitle = encodeURIComponent(`Engineering Tech Stack: ${technology.title}`);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">

      {/* 🟢 1. Hero Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/technologies"
        backLabel="All Tech Stack"
        eyebrow="Core Framework & Stack"
        title={technology.title}
        description={technology.shortDesc || `High-performance software frameworks and cloud engines leveraging ${technology.title} for production excellence.`}
        badges={
          technology.categories && technology.categories.length > 0
            ? technology.categories.map((c: any) => c.title)
            : ["Core Engine"]
        }
        stats={[
          { label: "Stack Tier", value: "Primary Architecture" },
          { label: "Category", value: technology.categories?.[0]?.title || "Engine" },
        ]}
        videoSrc={undefined}
        imageSrc={isImage ? technology.logo || undefined : undefined}
        imageAlt={`${technology.title} logo`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
          >
            <I18n>Consult Tech Team</I18n>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Telemetry Metric Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Code2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Framework</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{technology.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Cpu className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Adoption Tier</I18n></p>
                <p className="text-foreground text-xs font-bold truncate"><I18n>Production Proven</I18n></p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <FolderOpen className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Category</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{technology.categories?.[0]?.title || "Core Tech"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Compliance</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>Verified Stack</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Reading & Technology Documentation */}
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

            <div className="border-l-2 border-border pl-4 space-y-4">
              <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                <I18n>Share Stack</I18n>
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

              <div className="pt-4 border-t border-border">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all shadow-xs"
                >
                  <I18n>Consult Architects</I18n>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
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

            {/* Categories & Tags Cloud */}
            {((technology.categories && technology.categories.length > 0) || (technology.tags && technology.tags.length > 0)) && (
              <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8">
                {technology.categories && technology.categories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-bold tracking-wider uppercase select-none mr-2">
                      <FolderOpen className="h-3.5 w-3.5 text-primary" />
                      <I18n>Categories:</I18n>
                    </div>
                    <BadgeList items={technology.categories} hrefPrefix="/technologies?category=" />
                  </div>
                )}

                {technology.tags && technology.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-bold tracking-wider uppercase select-none mr-2">
                      <TagIcon className="h-3.5 w-3.5 text-primary" />
                      <I18n>Tags:</I18n>
                    </div>
                    <BadgeList items={technology.tags} hrefPrefix="/technologies?tag=" />
                  </div>
                )}
              </div>
            )}

            {/* Mobile Share Bar */}
            <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Stack:</I18n>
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

      {/* 🟢 4. Production Systems Built with This Technology */}
      <ProjectPreviewSection
        limit={4}
        eyebrow="Software Deliveries"
        title={`Systems built using ${technology.title}`}
        description="High-availability applications, microservices, and platforms deployed using this framework."
      />

      {/* 🟢 5. Service Offerings Covering This Technology */}
      <ServicePreviewSection
        limit={3}
        eyebrow="Execution Offerings"
        title={`Services powered by ${technology.title}`}
        description="Consulting, architecture review, and development services using this technology."
      />

      {/* 🟢 6. Skilled Engineers & Architects */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Specialist Architects"
        title={`Meet engineers proficient in ${technology.title}`}
        description="Collaborate directly with senior developers experienced in this technology stack."
      />

      {/* 🟢 7. Thought Leadership Dispatches */}
      <BlogPreviewSection
        limit={4}
        eyebrow="Architectural Notes"
        title={`Technical articles & benchmarks on ${technology.title}`}
        href="/blogs"
        ctaLabel="Explore all articles"
      />

      {/* 🟢 8. Leadership Perspectives */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Engineering Craftsmanship"
        title="Perspectives on choosing sustainable tech stacks"
      />

      {/* 🟢 9. Final High-Conversion Action CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Build your product with this stack</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Schedule an architectural review with our senior team to discuss implementing or optimizing technology in your stack.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Consult Tech Lead</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/technologies"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Explore Full Radar</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </article>
  );
}