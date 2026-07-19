import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogService } from "@/features/blog/server";
import { StickyTableOfContents, BadgeList, ImageGallery } from "@/components/content/details";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { ContentRenderer, extractToc, extractFaqJsonLd } from "@/components/content";
import { Link } from "@/shared/i18n";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";
import Image from "next/image";

import { BlogCard } from "@/features/blog";
import I18n from "@/shared/components/I18n";
import { FeatureDetailsBanner } from "@/shared/components/FeatureDetailsBanner";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const blog = await blogService.getPublicBySlug(slug);
    const description = blog.seoDescription || blog.excerpt || blog.title;
    return {
      title: `${blog.seoTitle || blog.title} | Insights Detail`,
      description,
      openGraph: {
        title: blog.seoTitle || blog.title,
        description,
        images: blog.heroImage || blog.cardImage || blog.ogImage ? [blog.heroImage || blog.cardImage || blog.ogImage || ""] : [],
        type: "article",
        publishedTime: blog.publishedAt?.toISOString() || blog.createdAt.toISOString(),
        modifiedTime: blog.updatedAt.toISOString(),
      },
      twitter: {
        card: "summary_large_image",
        title: blog.seoTitle || blog.title,
        description,
        images: blog.heroImage || blog.cardImage || blog.ogImage ? [blog.heroImage || blog.cardImage || blog.ogImage || ""] : [],
      },
    };
  } catch {
    return { title: "Article not found" };
  }
}

export default async function PublicBlogDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let blog;
  try {
    blog = await blogService.getPublicBySlug(slug);
  } catch {
    notFound();
  }

  const categorySlugs = blog.categories.map((c: any) => c.slug);
  const tagSlugs = blog.tags.map((t: any) => t.slug);
  const relatedResponse = await blogService.getRelatedBlogs(blog.id, categorySlugs, tagSlugs);
  const relatedBlogs = relatedResponse?.slice(0, 4) || []; // 🔧 ল্যাপটপ ৪-কলাম গ্রিডের সুবিধার্থে স্লাইস সাইজ ৪ করা হলো

  const json = blog.contentJson || {};

  const profile = blog.createdBy?.profile;
  const authorName = profile?.fullName || blog.createdBy?.name || "Editorial Team";
  const authorRole = profile?.designation || profile?.headline || "Systems Engineer";
  const authorAvatar = profile?.avatar || blog.createdBy?.avatar || null;

  const rawTocItems = extractToc(json, "BLOG") || [];
  const tocItems = rawTocItems.length >= 2 ? rawTocItems : [];
  const extractedFaqLd = extractFaqJsonLd(json, "BLOG");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.seoTitle || blog.title,
    image: blog.heroImage || blog.cardImage ? [blog.heroImage || blog.cardImage] : [],
    datePublished: blog.publishedAt || blog.createdAt,
    dateModified: blog.updatedAt,
    author: [
      {
        "@type": "Person",
        name: authorName,
        jobTitle: authorRole,
      },
    ],
    ...(extractedFaqLd && { mainEntity: extractedFaqLd.mainEntity }),
  };

  const shareUrl = `https://a2icoders.com/blogs/${blog.slug}`;
  const shareTitle = encodeURIComponent(blog.title);

  return (
    <article className="bg-background text-foreground selection:bg-primary/15 min-h-screen w-full pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 🔧 optimized Feature Details Banner Input Integration */}
      <FeatureDetailsBanner
        variant="gradient-glow"
        backHref="/blogs"
        backLabel="Blogs"
        eyebrow="Technical Insight"
        title={blog.title}
        description={blog.excerpt || `Read the latest insights on ${blog.title}.`}
        badges={[
          ...blog.categories.slice(0, 2).map((c: any) => c.title),
          ...(blog.readTime ? [`${blog.readTime} min read`] : [])
        ]}
        videoSrc={blog.heroVideoUrl || undefined}
        imageSrc={blog.heroImage || undefined}
        imageAlt={`${blog.title} banner`}
        imagePosition="center"
        stats={[
          {
            label: "Published",
            value: new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric"
            })
          },
          {
            label: "Author",
            value: authorName.split(" ")[0]
          }
        ]}
      >
        <div className="flex items-center gap-3 pt-2">
          {authorAvatar ? (
            <Image
              src={authorAvatar}
              alt={authorName}
              width={32}
              height={32}
              className="bg-muted border border-white/20 shadow-xs rounded-full object-cover"
            />
          ) : (
            <div className="bg-white/10 text-white/85 flex h-8 w-8 items-center justify-center rounded-full shadow-xs">
              <User className="h-4 w-4" />
            </div>
          )}
          <div className="text-left">
            <p className="text-white text-xs font-bold leading-none">{authorName}</p>
            <p className="text-white/60 mt-0.5 text-[10px] font-medium">{authorRole}</p>
          </div>
        </div>
      </FeatureDetailsBanner>

      {/* Main Content Area */}
      <section className="container-custom mt-12 px-4 sm:px-6">
        {/* 🔧 Layout grid aligned to framework breakpoints */}
        <div className="grid items-start gap-12 lg:grid-cols-[240px_1fr] xl:gap-16 3xl:grid-cols-[260px_1fr]">

          {/* Left Rail (Sticky TOC & Share) */}
          <aside className="hidden lg:block sticky top-28 self-start space-y-12">
            {tocItems.length > 0 && (
              <div className="border-l border-border/80 pl-4">
                <p className="text-muted-foreground mb-5 text-[10px] font-black tracking-widest uppercase select-none">
                  <I18n>On This Page</I18n>
                </p>
                <StickyTableOfContents items={tocItems} />
              </div>
            )}

            <div className="pl-4">
              <p className="text-muted-foreground mb-4 text-[10px] font-black tracking-widest uppercase select-none">
                <I18n>Share Article</I18n>
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
                >
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border/80"><FaTwitter className="w-4 h-4" /></div>
                  Twitter
                </a>
                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
                >
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border/80"><FaLinkedin className="w-4 h-4" /></div>
                  LinkedIn
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm font-medium"
                >
                  <div className="bg-muted w-8 h-8 rounded-full flex items-center justify-center border border-border/80"><FaFacebook className="w-4 h-4" /></div>
                  Facebook
                </a>
              </div>
            </div>
          </aside>

          {/* Reading Column */}
          <div className="w-full min-w-0">
            {/* Prose */}
            <div className="prose prose-base sm:prose-lg dark:prose-invert prose-headings:tracking-tight prose-headings:text-foreground prose-headings:font-bold prose-p:leading-relaxed prose-p:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-img:border prose-img:border-border max-w-none font-medium prose-blockquote:border-primary prose-blockquote:bg-surface-elevated/40 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic">
              {json && Object.keys(json).length > 0 && (
                <ContentRenderer variant="blog" content={json} />
              )}
            </div>

            {/* Gallery Images */}
            {blog.galleryImages && blog.galleryImages.length > 0 && (
              <div className="mt-16">
                <h3 className="text-2xl font-bold tracking-tight mb-6">Gallery</h3>
                <ImageGallery images={blog.galleryImages} />
              </div>
            )}

            {/* Demo Video */}
            {blog.demoVideoUrl && (
              <div className="mt-16">
                <h3 className="text-2xl font-bold tracking-tight mb-6">Demo Video</h3>
                {/* 🔧 Rule 5: Edge Bleed integration - rounded-none on mobile, sm:rounded-lg on viewport screens */}
                <div className="relative aspect-video w-full rounded-none sm:rounded-lg overflow-hidden shadow-xs border border-border bg-muted/30">
                  <iframe
                    src={blog.demoVideoUrl.replace("watch?v=", "embed/")}
                    className="w-full h-full border-0"
                    allowFullScreen
                    title="Demo Video"
                  />
                </div>
              </div>
            )}

            {/* Tags Cloud */}
            {blog.tags.length > 0 && (
              <div className="border-border mt-16 flex flex-wrap items-center gap-3 border-t pt-10">
                <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                  <I18n>Tags:</I18n>
                </span>
                <BadgeList items={blog.tags} hrefPrefix="/blogs?tag=" />
              </div>
            )}

            {/* Mobile Share */}
            <div className="mt-10 pt-10 border-t border-border flex lg:hidden items-center justify-between">
              <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase select-none">
                <I18n>Share Article:</I18n>
              </span>
              <div className="flex items-center gap-3">
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaTwitter className="w-4 h-4" /></a>
                <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaLinkedin className="w-4 h-4" /></a>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} className="bg-muted w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:text-primary hover:border-primary/50 transition-all"><FaFacebook className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Author Bio Box */}
            {/* 🔧 Rule 5 & 3: Mobile Edge bleed fixed with rounded-none sm:rounded-lg configuration */}
            <div className="mt-12 bg-card/40 border border-border shadow-2xs rounded-none sm:rounded-lg p-8 transition-colors hover:bg-card">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {authorAvatar ? (
                  <Image
                    src={authorAvatar}
                    alt={authorName}
                    width={80}
                    height={80}
                    className="bg-muted border border-border shadow-xs rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="bg-foreground text-muted-foreground flex h-20 w-20 shrink-0 items-center justify-center rounded-full shadow-xs">
                    <User className="h-8 w-8" />
                  </div>
                )}
                <div>
                  <h4 className="text-xs font-bold tracking-widest text-primary uppercase mb-1"><I18n>Written By</I18n></h4>
                  <h3 className="text-foreground text-xl font-black mb-1">{authorName}</h3>
                  <p className="text-muted-foreground text-sm font-medium mb-3">{authorRole}</p>
                  {profile?.headline && (
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">{profile.headline}</p>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Related Reading Section */}
      {relatedBlogs.length > 0 && (
        <section className="bg-card/30 mt-20 border-t border-border py-20 sm:py-24">
          <div className="container-custom mx-auto px-4 sm:px-6">
            <ScrollReveal className="mb-12 flex flex-col items-center text-center space-y-2">
              <p className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase">
                <I18n>Keep Reading</I18n>
              </p>
              <h2 className="text-foreground text-3xl font-black tracking-tight">
                <I18n>Related Insights</I18n>
              </h2>
            </ScrollReveal>

            {/* 🔧 Rule 1: Responsive Grid scaled to show 4 cards on your laptop screen width */}
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 3xl:grid-cols-5 5xl:grid-cols-8">
              {relatedBlogs.map((relatedBlog: any, idx: number) => (
                <ScrollReveal key={relatedBlog.id} delay={idx * 40} className="flex h-full w-full">
                  <BlogCard
                    blog={relatedBlog}
                    variant="classic"
                    layout="vertical"
                    className="w-full shadow-xs"
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter CTA */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="container-custom mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <ScrollReveal>
            {/* 🔧 Rule 5: Mobile edge bleeding setup on core CTA boxes */}
            <div className="bg-foreground text-background shadow-brand flex flex-col items-center justify-center rounded-none sm:rounded-lg border border-transparent px-8 py-16 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

              <div className="relative z-10">
                <h2 className="max-w-xl mx-auto text-3xl md:text-4xl leading-tight font-black tracking-tight">
                  <I18n>Stay ahead of the curve</I18n>
                </h2>
                <p className="text-background/80 mt-6 max-w-md mx-auto text-sm md:text-base leading-relaxed font-medium">
                  <I18n>
                    Join our engineering newsletter network or get in touch with our solutions team to scale your cloud operations.
                  </I18n>
                </p>
                <div className="mt-10">
                  <Link
                    href="/contact"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-sm font-bold shadow-xs transition-all"
                  >
                    <span>
                      <I18n>Contact Architecture Team</I18n>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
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