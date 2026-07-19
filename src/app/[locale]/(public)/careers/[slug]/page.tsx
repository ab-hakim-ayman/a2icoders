import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Link } from "@/shared/i18n";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { ContentRenderer, extractToc } from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import { careerService } from "@/features/career/server";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const career = await careerService.getBySlug(slug);
    const description = career.shortDesc || `Join the core decentralized squads at A2ICoders.`;
    return {
      title: `${career.title} | Careers`,
      description,
      openGraph: {
        title: career.title,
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
    return { title: "Position not found" };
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

  const json = career.contentJson || {};
  const toc = extractToc(json, "career") || [];
  const showToc = toc.length >= 2;
  const shareUrl = `https://a2icoders.com/careers/${slug}`;
  const shareTitle = encodeURIComponent(`We're hiring: ${career.title} at A2ICoders`);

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
    },
    jobLocation: career.location
      ? {
          "@type": "Place",
          address: { "@type": "PostalAddress", addressLocality: career.location },
        }
      : undefined,
    employmentType: career.type?.replace(/_/g, " ") || "FULL_TIME",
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

      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/careers"
        backLabel="Careers"
        eyebrow="Join Distributed Squads"
        title={career.title}
        description={career.shortDesc || "Build mission-critical systems at scale with A2ICoders."}
        badges={[career.type?.replace(/_/g, " ") || "Full Time"]}
        stats={[
          { label: "Location", value: career.location || "Remote" },
          { label: "Compensation", value: career.salaryRange || "Market Rate" },
        ]}
        imageSrc={undefined}
        imageAlt={`${career.title} position banner`}
        imagePosition="center"
      >
        <div className="mt-4">
          <Link
            href={`/careers/${slug}/apply`}
            className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-xs font-bold tracking-wider uppercase shadow-xs transition-all hover:-translate-y-0.5"
          >
            <I18n>Apply For This Role</I18n>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </FeatureDetailsBanner>

      {/* Main Content Area */}
      <section className="container-custom px-4 py-16 sm:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block sticky top-28 self-start space-y-12">
            {showToc && (
              <div className="border-border/80 border-l pl-4">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="pl-4">
              <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                <I18n>Share Role</I18n>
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
            {showToc && (
              <div className="border-border/80 mb-10 border-l pl-4 lg:hidden">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Contents</I18n>
                </p>
                <StickyTableOfContents items={toc} />
              </div>
            )}

            <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic mb-16">
              {Object.keys(json).length > 0 ? (
                <ContentRenderer variant="career" content={json} />
              ) : (
                <p className="text-muted-foreground text-base leading-relaxed">
                  {career.shortDesc || "No description provided."}
                </p>
              )}
            </div>

            {/* Mobile Share */}
            <div className="border-border/80 flex items-center justify-between border-t pt-10 lg:hidden">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Role:</I18n>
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

            <div className="border-border/80 mt-10 border-t pt-10 text-center lg:text-left">
              <Link
                href={`/careers/${slug}/apply`}
                className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold tracking-wider uppercase shadow-xs transition-all"
              >
                <I18n>Proceed to Application Portal</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="border-border bg-background border-t py-16 sm:py-24">
        <div className="container-custom px-4 text-center sm:px-6">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand relative flex flex-col items-center justify-center overflow-hidden rounded-none border border-transparent px-8 py-16 text-center sm:rounded-lg sm:py-20">
              <div className="bg-primary/20 absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/2 rounded-full blur-3xl"></div>
              <div className="bg-primary/20 absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/2 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-black tracking-tight md:text-5xl">
                  <I18n>Don&apos;t see the right fit?</I18n>
                </h2>
                <p className="text-background/80 mx-auto mt-6 max-w-xl text-sm leading-relaxed font-medium md:text-lg">
                  <I18n>
                    We&apos;re always looking for exceptional talent. Send us your resume and
                    we&apos;ll keep you in mind for future opportunities.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
                  >
                    <span>
                      <I18n>Get in Touch</I18n>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/careers"
                    className="bg-background/10 hover:bg-background/20 text-background border-background/20 inline-flex items-center gap-2 rounded-md border px-8 py-4 text-sm font-bold backdrop-blur-sm transition-all"
                  >
                    <I18n>Browse All Openings</I18n>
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
