import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import { 
  ArrowUpRight, 
  ArrowRight, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Clock,
  HelpCircle,
  Building2
} from "lucide-react";
import I18n from "@/shared/components/I18n";
import { ContentRenderer, extractToc } from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import { careerService } from "@/features/career/server";

// 🎯 Universal Ecosystem Components Integration
import { TechnologyPreviewSection } from "@/features/technology/components/TechnologyPreviewSection";
import { TeamMemberPreviewSection } from "@/features/team-member/components/TeamMemberPreviewSection";
import { TestimonialPreviewSection } from "@/features/testimonial/components/TestimonialPreviewSection";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const career = await careerService.getBySlug(slug);
    const description = career.shortDesc || `Join the core engineering squads at A2ICoders.`;
    return {
      title: `${career.title} | Careers at A2ICoders`,
      description,
      openGraph: {
        title: `${career.title} - Career Opportunity`,
        description,
        type: "article",
      },
      twitter: {
        card: "summary_large_image",
        title: career.title,
        description,
      },
    };
  } catch {
    return { title: "Position Not Found" };
  }
}

export default async function PublicCareerDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let career;
  try {
    career = await careerService.getBySlug(slug);
  } catch {
    notFound();
  }

  // 🎯 Prisma Status Validation
  if (career.status !== "PUBLISHED" || !career.isOpen) {
    // Optionally handle closed or draft jobs
  }

  const json = career.contentJson || {};
  const toc = extractToc(json, "career") || [];
  const showToc = toc.length >= 2;
  const shareUrl = `https://a2icoders.com/careers/${slug}`;
  const shareTitle = encodeURIComponent(`We're hiring: ${career.title} at A2ICoders`);

  const formattedDeadline = career.applicationDeadline
    ? new Date(career.applicationDeadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Ongoing Recruitment";

  const postedDate = career.publishedAt
    ? new Date(career.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently Posted";

  // 🎯 Full Google for Jobs JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: career.title,
    description: career.shortDesc || `${career.title} position at A2ICoders`,
    datePosted: career.publishedAt?.toISOString() || career.createdAt.toISOString(),
    ...(career.applicationDeadline && {
      validThrough: new Date(career.applicationDeadline).toISOString(),
    }),
    hiringOrganization: {
      "@type": "Organization",
      name: "A2ICoders",
      sameAs: "https://a2icoders.com",
    },
    jobLocation: career.location
      ? {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressLocality: career.location },
        }
      : undefined,
    employmentType: career.type || "FULL_TIME",
    ...(career.salaryRange && {
      estimatedSalary: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: career.salaryRange,
      },
    }),
  };

  return (
    <article className="bg-background text-foreground min-h-screen w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🟢 1. Hero Feature Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/careers"
        backLabel="All Openings"
        eyebrow="Join Distributed Squads"
        title={career.title}
        description={career.shortDesc || "Build mission-critical systems at scale with A2ICoders."}
        badges={[
          career.type?.replace(/_/g, " ") || "Full Time",
          career.isOpen ? "Active Role" : "Application Closed"
        ]}
        stats={[
          { label: "Location", value: career.location || "Remote" },
          { label: "Compensation", value: career.salaryRange || "Competitive Market Rate" },
        ]}
        imageSrc={undefined}
        imageAlt={`${career.title} position banner`}
        imagePosition="center"
      >
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <Link
            href={`/careers/${slug}/apply`}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-md transition-all hover:-translate-y-0.5"
          >
            <I18n>Apply For This Role</I18n>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* 🟢 2. At-A-Glance Job Telemetry & Metadata Strip */}
      <section className="container-custom mx-auto mb-16 mt-8 px-4 sm:px-6">
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 bg-card/60 border border-border backdrop-blur-md rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Location</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{career.location || "Remote"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Briefcase className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Employment</I18n></p>
                <p className="text-foreground text-xs font-bold capitalize">{career.type?.toLowerCase().replace(/_/g, " ") || "Full Time"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <DollarSign className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Salary</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{career.salaryRange || "Competitive"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Calendar className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Deadline</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{formattedDeadline}</p>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <div className="bg-primary/10 text-primary p-2.5 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase"><I18n>Posted On</I18n></p>
                <p className="text-foreground text-xs font-bold truncate">{postedDate}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 🟢 3. Main Content & Job Requirements Area */}
      <section className="container-custom px-4 sm:px-6 mb-20">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Sticky Sidebar */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-10">
            {showToc && (
              <div className="border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-4 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Job Details</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="border-l-2 border-border pl-4 space-y-4">
              <div>
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Share Opportunity</I18n>
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                  >
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border">
                      <FaTwitter className="w-3.5 h-3.5" />
                    </div>
                    Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                  >
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border">
                      <FaLinkedin className="w-3.5 h-3.5" />
                    </div>
                    LinkedIn
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-xs font-semibold"
                  >
                    <div className="bg-surface-elevated w-8 h-8 rounded-full flex items-center justify-center border border-border">
                      <FaFacebook className="w-3.5 h-3.5" />
                    </div>
                    Facebook
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <Link
                  href={`/careers/${slug}/apply`}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold tracking-wider uppercase transition-all shadow-xs"
                >
                  <I18n>Apply Now</I18n>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Core Rich Text Content */}
          <div className="w-full min-w-0">
            {showToc && (
              <div className="mb-8 lg:hidden border-l-2 border-border pl-4">
                <p className="text-muted-foreground mb-3 text-xs font-black tracking-widest uppercase select-none">
                  <I18n>Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none font-medium prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-p:leading-relaxed mb-12">
              {Object.keys(json).length > 0 ? (
                <ContentRenderer variant="career" content={json} />
              ) : (
                <p className="text-muted-foreground text-base leading-relaxed">
                  {career.shortDesc || "No detailed description provided."}
                </p>
              )}
            </div>

            {/* Mobile Share Bar */}
            <div className="border-border flex items-center justify-between border-t pt-8 lg:hidden">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Role:</I18n>
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaTwitter className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaLinkedin className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-surface-elevated border-border text-foreground hover:text-primary flex h-9 w-9 items-center justify-center rounded-full border transition-all"
                >
                  <FaFacebook className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Bottom Direct CTA Card */}
            <div className="border-border mt-12 border-t pt-10 text-center sm:text-left bg-card/60 p-8 rounded-xl border">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-1">Ready to step up your career?</h3>
                  <p className="text-muted-foreground text-xs">Fill out our structured candidate form to begin your evaluation.</p>
                </div>
                <Link
                  href={`/careers/${slug}/apply`}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5 shrink-0"
                >
                  <I18n>Proceed to Application</I18n>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 4. Core Stack Ecosystem */}
      <TechnologyPreviewSection
        limit={12}
        eyebrow="Tech Ecosystem"
        title="Tools & platforms you'll deploy"
        description="Our software engineering teams use modern frameworks and cloud tools to build production systems."
      />

      {/* 🟢 5. Team Colleagues (Prisma Team & Profile Integration) */}
      <TeamMemberPreviewSection
        limit={4}
        eyebrow="Squad Colleagues"
        title="Meet our tech leads & engineering peers"
        description="Collaborate with experienced developers, architects, and product leads."
      />

      {/* 🟢 6. Culture & Testimonials */}
      <TestimonialPreviewSection
        limit={3}
        eyebrow="Growth & Culture"
        title="Perspectives from our engineering team"
      />

      {/* 🟢 7. Talent Network CTA */}
      <section className="container-custom px-4 sm:px-6 mt-16 text-center">
        <ScrollReveal>
          <div className="bg-card border border-border shadow-xl rounded-2xl p-10 sm:p-14 relative overflow-hidden text-center">
            <div className="bg-primary/5 pointer-events-none absolute -top-10 -right-10 h-64 w-64 rounded-full blur-3xl" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                <I18n>Don&apos;t see the right fit?</I18n>
              </h2>
              <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                <I18n>
                  We are always seeking talented developers and system architects. Send us your resume or portfolio to stay in our talent pipeline.
                </I18n>
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <I18n>Get in Touch</I18n>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/careers"
                  className="bg-surface-elevated border border-border hover:bg-card text-foreground inline-flex items-center gap-2 rounded-lg px-8 py-3 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <I18n>Browse All Openings</I18n>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </article>
  );
}