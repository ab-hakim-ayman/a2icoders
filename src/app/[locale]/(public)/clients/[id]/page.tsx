import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { clientService } from "@/features/client/services/client.service";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { StickyTableOfContents } from "@/components/content/details";
import { ContentRenderer, extractToc } from "@/components/content";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import {
  Globe,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  Briefcase,
  MessageSquareQuote,
  ArrowRight
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import I18n from "@/shared/components/I18n";

// 🎯 Universal Ecosystem Components Integration
import { ProjectPreviewSection } from "@/features/project/components/ProjectPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";
import { ServicePreviewSection } from "@/features/service/components/ServicePreviewSection";
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { PublicQuotePreviewSection } from "@/features/quote/components/PublicQuotePreviewSection";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getClient(id: string) {
  const client = await clientService.getById(id);
  if (!client || client.status !== "PUBLISHED") notFound();
  return client;
}

// 🌐 ১. সার্ভার সাইড ডাইনামিক এসইও ইঞ্জিন
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const client = await getClient(id);
    const description = client.shortDesc || `${client.title} enterprise client profile, technology integrations, and digital ecosystem delivery by A2ICoders.`;

    return {
      title: `${client.title} | Global Case Partnership`,
      description,
      openGraph: {
        title: `${client.title} - Corporate Alliance Profile`,
        description,
        images: client.ogImage || client.heroImage || client.logo ? [client.ogImage || client.heroImage || client.logo || ""] : [],
      },
    };
  } catch {
    return { title: "Corporate Partner Node" };
  }
}

export default async function PublicClientDetailPage({ params }: PageProps) {
  const { id } = await params;
  const client: any = await getClient(id).catch(() => notFound());

  const website = client.website?.startsWith("http")
    ? client.website
    : client.website
      ? `https://${client.website}`
      : null;

  const json = client.contentJson || {};
  const rawTocItems = extractToc(json, "CLIENT") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];

  const shareUrl = `https://a2icoders.com/clients/${client.slug || client.id}`;
  const shareTitle = encodeURIComponent(`Enterprise Case Study & Partnership with ${client.title}`);

  // ব্যাকগ্রাউন্ড ট্র্যাকিংয়ের জন্য ইমেজ সোর্স সিলেকশন
  const bannerImage = client.heroImage || client.ogImage || "https://res.cloudinary.com/a2icoders/image/upload/f_auto,q_auto/banners/clients-global.jpg";

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">

      {/* 🟢 1. Feature Details Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/clients"
        backLabel="Global Partners"
        eyebrow="Strategic Alliance"
        title={client.title}
        description={client.shortDesc || "Enterprise integration powered by A2ICoders production infrastructure."}
        badges={[client.title || "Enterprise Partner", "Verified Partner"]}
        stats={[
          {
            label: "Partnership Tier",
            value: "Enterprise"
          },
          {
            label: "Verification Status",
            value: "Active SLA"
          }
        ]}
        imageSrc={bannerImage}
        imageAlt={`${client.title} alliance profile configuration telemetry`}
        imagePosition="center"
      >
        {/* 🔧 চাইল্ড হিসেবে CTA একশন বাটন ইন্টিগ্রেশন */}
        {website && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all"
            >
              <Globe className="h-4 w-4" />
              <I18n>Visit Official Website</I18n>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Corporate Telemetry Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Corporate Partner</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{client.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Globe className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Domain Status</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{website ? "Active Endpoint" : "Private Node"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Projects Delivered</I18n></p>
                <p className="text-foreground text-xs font-bold">{client.projects?.length || 1}+ <I18n>Systems</I18n></p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/10 text-emerald-500 p-2.5 rounded-lg">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>SLA Compliance</I18n></p>
                <p className="text-foreground text-xs font-bold"><I18n>100% Verified</I18n></p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Reading & Corporate Detail Area */}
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
                <I18n>Share Alliance</I18n>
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
                <ContentRenderer variant="client" content={json} />
              ) : (
                <div className="bg-card/40 border border-border rounded-xl p-8 text-center space-y-3">
                  <Building2 className="h-8 w-8 text-primary mx-auto opacity-80" />
                  <p className="text-muted-foreground text-sm leading-relaxed max-w-lg mx-auto font-medium">
                    {client.shortDesc || "This profile represents an active enterprise partner deployment footprint managed under encrypted service level agreements."}
                  </p>
                </div>
              )}
            </div>

            {/* Mobile Share Bar */}
            <div className="mt-8 pt-8 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Alliance:</I18n>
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

      {/* 🟢 4. Delivered Systems & Projects (Prisma `projects` Relation) */}
      {client.projects && client.projects.length > 0 ? (
        <ProjectPreviewSection
          items={client.projects as any}
          limit={4}
          eyebrow="Delivered Work"
          title={`Projects built for ${client.title}`}
          description="High-availability software systems, cloud architectures, and digital platforms deployed for this client."
        />
      ) : (
        <ProjectPreviewSection
          limit={4}
          eyebrow="Proven Engineering"
          title="Similar Enterprise System Deliveries"
        />
      )}

      {/* 🟢 5. Client Testimonial & Feedback (Prisma `testimonials` Relation) */}
      {client.testimonials && client.testimonials.length > 0 ? (
        <TestimonialPreviewSection
          items={client.testimonials as any}
          limit={3}
          eyebrow="Partner Voice"
          title={`Endorsement from ${client.title}`}
        />
      ) : (
        <TestimonialPreviewSection
          limit={3}
          eyebrow="Client Trust"
          title="What corporate partners say about our technical execution"
        />
      )}

      {/* 🟢 6. Core Services Provided */}
      <ServicePreviewSection
        limit={3}
        eyebrow="Capabilities Deployed"
        title="Services leveraged by enterprise partners"
      />

      {/* 🟢 7. Core Tech Stack Implemented */}
      <TechnologyPreviewSection
        limit={12}
        eyebrow="Infrastructure Stack"
        title="Technologies & engines powering client systems"
      />

      {/* 🟢 8. Executive & Leadership Quotes */}
      <PublicQuotePreviewSection
        limit={2}
        eyebrow="Leadership Outlook"
        title="Perspectives on building long-term technology alliances"
      />

      {/* 🟢 9. High-Conversion Final CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Become our next enterprise partner</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  Let's discuss how our senior architecture team can engineer, deploy, and scale your core digital capabilities.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Start a Partnership</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/projects"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Explore Our Work</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </article>
  );
}