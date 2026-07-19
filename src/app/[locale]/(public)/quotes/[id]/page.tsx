import type { Metadata } from "next";
import Image from "next/image";
import { Quote, ArrowRight, ArrowUpRight, User } from "lucide-react";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n";
import { quoteService } from "@/features/quote/server";
import I18n from "@/shared/components/I18n";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

async function getLeadershipQuote(id: string) {
  const quote = await quoteService.getById(id);
  if (quote.status !== "PUBLISHED") notFound();
  return quote;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const quote = await getLeadershipQuote(id);
    return {
      title: quote.title || quote.authorName,
      description: quote.quote,
      openGraph: {
        title: quote.title || quote.authorName,
        description: quote.quote,
        images: quote.authorPhoto ? [quote.authorPhoto] : [],
      },
    };
  } catch {
    return { title: "Leadership Quote" };
  }
}

export default async function PublicLeadershipQuoteDetailPage({ params }: PageProps) {
  const { id } = await params;
  const quote = await getLeadershipQuote(id).catch(() => notFound());
  
  const authorName = quote.authorProfile?.fullName || quote.authorName;
  const designation = quote.authorProfile?.designation || quote.authorDesignation;
  const company = quote.authorCompany;
  const photo = quote.authorProfile?.avatar || quote.authorPhoto || quote.authorProfile?.user.avatar;

  // Fetch related quotes
  const publishedQuotesRes = await quoteService.getPublished();
  const otherQuotes = publishedQuotesRes.data
    .filter((q: any) => q.id !== quote.id)
    .slice(0, 3);

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      {/* Hero Banner */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/quotes"
        backLabel="Quotes"
        eyebrow={quote.isFeatured ? "Featured Perspective" : "Leadership Perspective"}
        title={`"${quote.quote}"`}
        description={`Insights from ${authorName}.`}
        badges={[]}
        stats={[
          { label: "Author", value: authorName },
          { label: "Designation", value: designation || "Leader" },
        ]}
        videoSrc={undefined}
        imageSrc={photo || undefined}
        imageAlt={`${authorName} portrait`}
        imagePosition="center"
      >
        <div className="mt-8 flex justify-center">
          <div className="inline-flex bg-surface-elevated border border-border shadow-soft rounded-[2rem] p-4 pr-10 items-center gap-6 text-left relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10 flex flex-col justify-center py-2">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-1">
                {authorName}
              </h3>
              <div className="flex flex-col sm:flex-row sm:items-center text-sm font-medium gap-1 sm:gap-2">
                <span className="text-primary">{designation || quote.type}</span>
                {company && (
                  <>
                    <span className="hidden sm:inline text-muted-foreground/40">•</span>
                    <span className="text-muted-foreground">{company}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </FeatureDetailsBanner>

      {/* More Perspectives Grid */}
      {otherQuotes.length > 0 && (
        <section className="bg-muted/30 border-y border-border py-20 sm:py-28">
          <div className="container-custom">
            <ScrollReveal className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="text-primary mb-4 inline-block text-[10px] font-bold tracking-[0.2em] uppercase">
                  <I18n>Ecosystem</I18n>
                </span>
                <h2 className="text-foreground text-3xl sm:text-4xl font-black tracking-tight">
                  <I18n>More Perspectives</I18n>
                </h2>
              </div>
              <Link
                href="/quotes"
                className="text-primary hover:text-primary-hover hidden items-center gap-2 font-bold tracking-wider uppercase text-xs transition-colors sm:flex"
              >
                <I18n>View All Quotes</I18n>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-5 5xl:grid-cols-6">
              {otherQuotes.map((otherQuote: any, idx: number) => {
                const otherAuthorName = otherQuote.authorProfile?.fullName || otherQuote.authorName;
                const otherDesignation = otherQuote.authorProfile?.designation || otherQuote.authorDesignation || otherQuote.type;
                const otherPhoto = otherQuote.authorProfile?.avatar || otherQuote.authorPhoto || otherQuote.authorProfile?.user.avatar;

                return (
                  <ScrollReveal key={otherQuote.id} delay={idx * 100}>
                    <Link
                      href={`/quotes/${otherQuote.id}`}
                      className="group border-border bg-card shadow-soft hover:shadow-soft-hover ui-card-hover flex flex-col h-full rounded-3xl border transition-all p-8 sm:p-10"
                    >
                      <Quote className="w-8 h-8 text-primary/20 mb-6 group-hover:text-primary/40 transition-colors" />
                      
                      <p className="text-foreground text-lg font-medium leading-relaxed mb-10 flex-grow line-clamp-5">
                        "{otherQuote.quote}"
                      </p>
                      
                      <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted shrink-0 flex items-center justify-center">
                          {otherPhoto ? (
                            <Image
                              src={otherPhoto}
                              alt={otherAuthorName}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : (
                            <User className="w-5 h-5 text-muted-foreground/40" />
                          )}
                        </div>
                        <div className="flex flex-col overflow-hidden">
                          <span className="text-foreground text-sm font-bold truncate">
                            {otherAuthorName}
                          </span>
                          <span className="text-primary text-[11px] font-semibold tracking-wider uppercase truncate mt-0.5">
                            {otherDesignation}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Final CTA */}
      <section className="bg-background py-16 sm:py-24">
        <div className="container-custom px-4 sm:px-6 text-center">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand ui-reveal-up flex flex-col items-center justify-center rounded-[2rem] border border-transparent px-8 py-16 sm:py-20 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>
              
              <div className="relative z-10">
                <h2 className="max-w-2xl mx-auto text-3xl md:text-5xl leading-tight font-black tracking-tight">
                  <I18n>See the impact behind the words</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-xl mx-auto text-sm md:text-lg leading-relaxed font-medium">
                  <I18n>
                    Our culture of excellence translates directly into the value we deliver. Discover the real-world impact we've created for our clients.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/case-studies"
                    className="bg-primary text-primary-foreground hover:bg-primary-hover hover:scale-105 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold shadow-soft transition-all"
                  >
                    <span><I18n>View Case Studies</I18n></span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="bg-background/10 hover:bg-background/20 text-background backdrop-blur-sm border border-background/20 inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold transition-all"
                  >
                    <I18n>Learn About Us</I18n>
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
