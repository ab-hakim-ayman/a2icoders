import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Globe, ArrowRight, Building2 } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { partnerService } from "@/features/partner/server";
import I18n from "@/shared/components/I18n";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getPartner(id: string) {
  const partner = await partnerService.getById(id);
  if (partner.status !== "PUBLISHED") notFound();
  return partner;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const partner = await getPartner(id);
    return {
      title: `${partner.title} - Official Partner`,
      description: partner.shortDesc || `Learn more about our partnership with ${partner.title}.`,
      openGraph: {
        title: partner.title,
        description: partner.shortDesc || `Learn more about our partnership with ${partner.title}.`,
        images: partner.logo ? [partner.logo] : [],
      },
    };
  } catch {
    return { title: "Partner Details" };
  }
}

export default async function PublicPartnerDetailPage({ params }: PageProps) {
  const { id } = await params;
  const partner = await getPartner(id).catch(() => notFound());
  
  const website = partner.website?.startsWith("http")
    ? partner.website
    : partner.website
      ? `https://${partner.website}`
      : null;

  // Fetch related partners to provide page depth
  const publishedPartnersRes = await partnerService.getPublished(4);
  const otherPartners = publishedPartnersRes
    .filter((p: any) => p.id !== partner.id)
    .slice(0, 3);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/partners"
        backLabel="Partners"
        eyebrow="Official Partner"
        title={partner.title}
        description={partner.shortDesc || `Learn more about our partnership with ${partner.title}.`}
        badges={[partner.type]}
        stats={[
          { label: "Partner Level", value: "Verified" },
          { label: "Category", value: partner.type },
        ]}
        videoSrc={undefined}
        imageSrc={partner.logo || undefined}
        imageAlt={`${partner.title} logo`}
        imagePosition="center"
      >
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {website ? (
            <a
              href={website}
              target="_blank"
              rel="noreferrer"
              className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:scale-105 hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
            >
              <Globe className="h-4 w-4" />
              <I18n>Visit Website</I18n>
            </a>
          ) : (
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground shadow-brand hover:bg-primary-hover hover:scale-105 hover:shadow-brand-hover inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all"
            >
              <I18n>Discuss Integration</I18n>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </FeatureDetailsBanner>

      {/* Other Partnerships Section */}
      {otherPartners.length > 0 && (
        <section className="bg-background py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                  <I18n>Ecosystem</I18n>
                </span>
                <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                  <I18n>Explore Other Partnerships</I18n>
                </h2>
              </div>
              <Link
                href="/partners"
                className="text-primary hover:text-primary-hover hidden items-center gap-2 font-bold tracking-wider uppercase text-xs transition-colors sm:flex"
              >
                <I18n>View All Partners</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {otherPartners.map((otherPartner: any, idx: number) => (
                <ScrollReveal key={otherPartner.id} delay={idx * 100}>
                  <Link
                    href={`/partners/${otherPartner.id}`}
                    className="group border-border bg-card shadow-soft hover:shadow-soft-hover hover:border-primary/20 ui-card-hover flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl border transition-all p-10 text-center"
                  >
                    <div className="relative w-full max-w-[160px] aspect-[2/1] mb-8">
                      {otherPartner.logo ? (
                        <Image
                          src={otherPartner.logo}
                          alt={otherPartner.title}
                          fill
                          sizes="160px"
                          unoptimized
                          className="object-contain transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Building2 className="w-10 h-10 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>
                    <div className="text-primary mb-3 text-[9px] font-bold tracking-widest uppercase border border-primary/20 bg-primary/5 px-3 py-1 rounded-full">
                      {otherPartner.type}
                    </div>
                    <h3 className="text-foreground group-hover:text-primary text-xl font-bold tracking-tight transition-colors">
                      {otherPartner.title}
                    </h3>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Final CTA */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="container-custom px-4 sm:px-6 text-center">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand ui-reveal-up flex flex-col items-center justify-center rounded-[2rem] border border-transparent px-8 py-16 sm:py-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
              
              <div className="relative z-10">
                <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                  <I18n>Become a Partner</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                  <I18n>
                    Join our ecosystem of technology and service providers to deliver world-class solutions together.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                  >
                    <span><I18n>Partner With Us</I18n></span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/partners"
                    className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                  >
                    <I18n>View All Partners</I18n>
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
