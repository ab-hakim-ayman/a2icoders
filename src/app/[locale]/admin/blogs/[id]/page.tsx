"use client";

import { useParams } from "next/navigation";
import { useBlog } from "@/features/blog";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import {
  BookOpen,
  ArrowLeft,
  Pencil,
  ImageIcon,
  SearchCheck,
  Clock3,
  History,
  BookText,
} from "lucide-react";
import { Link } from "@/shared/i18n";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { enumLabel } from "@/shared/utils/enum-label";
import Image from "next/image";
import I18n from "@/shared/components/I18n";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewBlogPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isPending, error } = useBlog(id);

  if (isLoading || isPending) return <StateScreen state="loading" title="Loading blog" compact />;
  if (error) return <StateScreen state="error" title="Failed to load blog" compact />;
  if (!data?.data) return <StateScreen state="notFound" title="Blog not found" compact />;

  const blog = data.data;

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BookOpen}
        eyebrow={<I18n>Blog Details</I18n>}
        title={<>{blog.title}</>}
        description={blog.excerpt}
        actions={
          <>
            <Link
              href={`/admin/blogs/${blog.id}/edit`}
              className={buttonVariants({
                variant: "default",
                className:
                  "ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-5 shadow-sm",
              })}
            >
              <Pencil className="h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/blogs"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-border bg-surface-elevated text-foreground ui-card-hover flex h-10 items-center justify-center gap-2 rounded-xl px-4 shadow-sm",
              })}
            >
              <ArrowLeft className="h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={blog.status as any} />
            {blog.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-3 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            {blog.categories?.map((c: any) => (
              <Badge
                key={c.id}
                variant="secondary"
                className="border-border bg-muted/60 rounded-full px-3 py-0.5 font-medium"
              >
                {c.title}
              </Badge>
            ))}
            {blog.tags?.map((t: any) => (
              <span
                key={t.id}
                className="text-muted-foreground bg-muted/50 border-border rounded-full border px-3 py-0.5 text-xs font-medium"
              >
                #{t.title}
              </span>
            ))}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="w-full space-y-6 lg:col-span-2">
          <RecordMetadataCard
            title="Overview"
            cols={2}
            items={[
              { label: "ID", value: blog.id },
              { label: "Title", value: blog.title },
              { label: "Slug", value: blog.slug },
              { label: "Excerpt", value: blog.excerpt || "N/A" },
              { label: "Read Time", value: blog.readTime ? `${blog.readTime} min` : "N/A" },
              { label: "Featured", value: blog.isFeatured ? "Yes" : "No" },
              { label: "Status", value: enumLabel(blog.status) },
              { label: "Published At", value: formatDate(blog.publishedAt) },
              { label: "Archived At", value: formatDate(blog.archivedAt) },
            ]}
          />

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <SearchCheck className="text-primary/70 h-4 w-4" />
                <I18n>SEO</I18n>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="border-border bg-background/30 min-w-0 space-y-1 rounded-lg border p-4.5">
                  <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                    <I18n>SEO Title</I18n>
                  </p>
                  <p
                    className="text-foreground/90 truncate text-sm font-semibold"
                    title={blog.seoTitle || "—"}
                  >
                    {blog.seoTitle || "—"}
                  </p>
                </div>
                <div className="border-border bg-background/30 min-w-0 space-y-1 rounded-lg border p-4.5">
                  <p className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
                    <I18n>SEO Description</I18n>
                  </p>
                  <p
                    className="text-muted-foreground truncate text-xs leading-relaxed font-medium"
                    title={blog.seoDescription || "—"}
                  >
                    {blog.seoDescription || "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full space-y-6">
          {blog.cardImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={blog.cardImage}
                  alt={blog.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {blog.heroImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full">
                <Image
                  src={blog.heroImage}
                  alt={blog.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {blog.ogImage && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>OG Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-40 w-full">
                <Image
                  src={blog.ogImage}
                  alt={blog.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {blog.heroVideoUrl && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Video URL</I18n>
              </div>
              <CardContent className="p-4">
                <p className="text-foreground/90 truncate font-mono text-sm break-all">
                  {blog.heroVideoUrl}
                </p>
              </CardContent>
            </Card>
          )}

          {blog.demoVideoUrl && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Demo Video URL</I18n>
              </div>
              <CardContent className="p-4">
                <p className="text-foreground/90 truncate font-mono text-sm break-all">
                  {blog.demoVideoUrl}
                </p>
              </CardContent>
            </Card>
          )}

          {blog.galleryImages && blog.galleryImages.length > 0 && (
            <Card className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Gallery Images</I18n> ({String(blog.galleryImages.length)})
              </div>
              <CardContent className="grid grid-cols-3 gap-2 p-4">
                {blog.galleryImages.map((img, i) => (
                  <div
                    key={i}
                    className="bg-muted/20 relative aspect-square overflow-hidden rounded-lg"
                  >
                    <Image
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          <Card className="border-border bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-6">
              <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <BookText className="text-primary/70 h-4 w-4" />
                <I18n>Content</I18n>
              </div>
              <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
                {blog.contentJson ? (
                  <ContentRenderer
                    variant="blog"
                    content={blog.contentJson as any}
                    legacyContent={typeof blog.contentJson === "string" ? blog.contentJson : null}
                  />
                ) : (
                  <p className="text-muted-foreground italic">
                    <I18n>No content available.</I18n>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="w-full space-y-4">
            <div className="text-muted-foreground border-border flex items-center gap-2 border-b pb-2 text-sm font-semibold">
              <I18n>Related Content</I18n>
            </div>
            <RelatedRecordsSection
              title="Categories"
              records={blog.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
              hrefPrefix="categories"
              variant="badges"
            />
            <RelatedRecordsSection
              title="Tags"
              records={blog.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
              hrefPrefix="tags"
              variant="badges"
            />
          </div>

          <RecordMetadataCard
            title="Activity"
            items={[
              {
                label: "Created By",
                value:
                  blog.createdBy?.profile?.fullName ||
                  blog.createdBy?.name ||
                  blog.createdBy?.email ||
                  "N/A",
              },
              {
                label: "Updated By",
                value:
                  blog.updatedBy?.profile?.fullName ||
                  blog.updatedBy?.name ||
                  blog.updatedBy?.email ||
                  "N/A",
              },
              { label: "Created At", value: formatDate(blog.createdAt) },
              { label: "Updated At", value: formatDate(blog.updatedAt) },
            ]}
            cols={2}
          />
        </div>
      </div>
    </div>
  );
}
