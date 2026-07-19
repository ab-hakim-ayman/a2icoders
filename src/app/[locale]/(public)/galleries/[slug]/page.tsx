import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { galleryService } from "@/features/gallery/server";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ContentRenderer, extractToc } from "@/components/content";
import { StickyTableOfContents } from "@/components/content/details";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";
import { GalleryCinemaViewer } from "@/features/gallery";
import { Link } from "@/shared/i18n";
import { ArrowUpRight } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const gallery = await galleryService.getBySlug(slug);
    return {
      title: `${gallery.title} | Gallery`,
      description: gallery.shortDesc || `Explore the ${gallery.title} collection.`,
      openGraph: {
        title: gallery.title,
        description: gallery.shortDesc || `Explore the ${gallery.title} collection.`,
        images:
          gallery.coverImage || gallery.ogImage
            ? [gallery.coverImage || gallery.ogImage || ""]
            : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: gallery.title,
        description: gallery.shortDesc || `Explore the ${gallery.title} collection.`,
        images:
          gallery.coverImage || gallery.ogImage
            ? [gallery.coverImage || gallery.ogImage || ""]
            : [],
      },
    };
  } catch {
    return { title: "Gallery not found" };
  }
}

export default async function GalleryDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let gallery;
  try {
    gallery = await galleryService.getBySlug(slug);
  } catch {
    notFound();
  }

  const items = gallery?.items || [];
  const itemCount = items.length;
  const json = gallery.contentJson || {};
  const toc = extractToc(json, "gallery") || [];
  const showToc = toc.length >= 2;
  const shareUrl = `https://a2icoders.com/galleries/${gallery.slug}`;
  const shareTitle = encodeURIComponent(gallery.title);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: gallery.title,
    description: gallery.shortDesc || `${gallery.title} collection`,
    image: gallery.coverImage ? [gallery.coverImage] : [],
  };

  return (
    <article className="bg-background text-foreground min-h-screen pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/galleries"
        backLabel="Galleries"
        eyebrow="Curated Collection"
        title={gallery.title}
        description={gallery.shortDesc || `View the ${gallery.title} collection.`}
        badges={[`${itemCount} Items`]}
        stats={[
          { label: "Items", value: String(itemCount) },
          { label: "Type", value: "Gallery" },
        ]}
        videoSrc={undefined}
        imageSrc={gallery.coverImage || undefined}
        imageAlt={`${gallery.title} gallery banner`}
        imagePosition="center"
      />

      {Object.keys(json).length > 0 && (
        <section className="container-custom mt-12 mb-24 px-4 sm:px-6">
          <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block sticky top-28 self-start space-y-12">
              {showToc && (
                <div className="border-border border-l pl-4">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>Contents</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <div className="pl-4">
                <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>Share Collection</I18n>
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary flex items-center gap-3 text-sm font-medium transition-colors"
                  >
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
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
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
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
                    <div className="bg-muted border-border flex h-8 w-8 items-center justify-center rounded-full border">
                      <FaFacebook className="h-4 w-4" />
                    </div>{" "}
                    Facebook
                  </a>
                </div>
              </div>
            </aside>

            <div className="w-full min-w-0">
              {showToc && (
                <div className="border-border mb-10 border-l pl-4 lg:hidden">
                  <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                    <I18n>Contents</I18n>
                  </p>
                  <StickyTableOfContents items={toc} />
                </div>
              )}

              <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
                <ContentRenderer variant="gallery" content={json} />
              </div>

              {/* Mobile Share */}
              <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Share Collection:</I18n>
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

      <GalleryCinemaViewer
        items={items}
        coverImage={gallery.coverImage}
        hasContent={Object.keys(json).length > 0}
      />



      {/* CTA */}
      <section className="border-border bg-background mt-16 border-t py-16 sm:py-24">
        <div className="container-custom px-4 text-center sm:px-6">
          <ScrollReveal>
            <div className="bg-foreground text-background shadow-brand relative flex flex-col items-center justify-center overflow-hidden rounded-none border border-transparent px-8 py-16 text-center sm:rounded-lg sm:py-20">
              <div className="bg-primary/20 absolute top-0 right-0 h-72 w-72 translate-x-1/3 -translate-y-1/2 rounded-full blur-3xl"></div>
              <div className="bg-primary/20 absolute bottom-0 left-0 h-72 w-72 -translate-x-1/3 translate-y-1/2 rounded-full blur-3xl"></div>

              <div className="relative z-10">
                <h2 className="mx-auto max-w-2xl text-3xl leading-tight font-black tracking-tight md:text-5xl">
                  <I18n>Bring Your Vision to Life</I18n>
                </h2>
                <p className="text-background/80 mx-auto mt-6 max-w-xl text-sm leading-relaxed font-medium md:text-lg">
                  <I18n>
                    Inspired by our work? Let&apos;s discuss how we can engineer the next
                    breakthrough for your business.
                  </I18n>
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold shadow-xs transition-all hover:-translate-y-0.5"
                  >
                    <span>
                      <I18n>Start a Conversation</I18n>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/galleries"
                    className="bg-background/10 hover:bg-background/20 text-background border-background/20 inline-flex items-center gap-2 rounded-md border px-8 py-4 text-sm font-bold backdrop-blur-sm transition-all"
                  >
                    <I18n>Explore More Galleries</I18n>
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
