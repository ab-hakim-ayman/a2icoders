import {
  BookOpen,
  CalendarDays,
  Clock3,
  ImageIcon,
  SearchCheck,
  ArrowLeft,
  Pencil,
} from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { blogService } from "@/features/blog/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContentRenderer } from "@/components/content/ContentRenderer";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewBlogPage({ params }: PageProps) {
  const { locale, id } = await params;

  let blog;
  try {
    blog = await blogService.getById(id);
  } catch {
    notFound();
  }

  if (!blog) {
    return <StateScreen state="notFound" title="Blog record not found" compact />;
  }

  const meta = [
    ["Slug", blog.slug],
    ["Read Time", blog.readTime ? `${blog.readTime} min` : "N/A"],
    ["Published", blog.status === "PUBLISHED" ? "Yes" : "No"],
    ["Featured", blog.isFeatured ? "Yes" : "No"],
    ["Archived", blog.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(blog.createdAt).toLocaleString()],
    ["Updated", new Date(blog.updatedAt).toLocaleString()],
    [
      "Created by",
      blog.createdBy?.profile?.fullName || blog.createdBy?.name || blog.createdBy?.email || "N/A",
    ],
    [
      "Updated by",
      blog.updatedBy?.profile?.fullName || blog.updatedBy?.name || blog.updatedBy?.email || "N/A",
    ],
    ["Published At", blog.publishedAt ? new Date(blog.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      {}
      <AdminPageHeader
        icon={BookOpen}
        eyebrow={<I18n>Blog Details Workspace</I18n>}
        title={<>{blog.title}</>}
        description={blog.excerpt && <>{blog.excerpt}</>}
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/blogs/${blog.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/blogs">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={blog.status as any} />
            {blog.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            {blog.categories?.map((c: any) => (
              <Badge
                key={c.id}
                variant="secondary"
                className="border-border/50 bg-muted/60 rounded-full px-2.5 py-0.5 font-medium"
              >
                {c.title}
              </Badge>
            ))}
            {blog.tags?.map((t: any) => (
              <span
                key={t.id}
                className="text-muted-foreground bg-muted/50 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium"
              >
                #{t.title}
              </span>
            ))}
          </>
        }
      />

      {}
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        {}
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-5">
              <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <SearchCheck className="text-primary/70 h-4 w-4" />
                <I18n>SEO Optimization Matrix</I18n>
              </div>
              <div className="space-y-3">
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Title</I18n>
                  </p>
                  <p className="text-foreground/90 text-sm font-medium">{blog.seoTitle || "—"}</p>
                </div>
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Description</I18n>
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {blog.seoDescription || "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {}
        <div className="space-y-6">
          {blog.cardImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Featured Cover Image Asset</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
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

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border/50 flex flex-wrap items-center gap-4 border-b pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" />
                  {blog.readTime} <I18n>min read</I18n>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(blog.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Article Publication Content</I18n>
              </h2>

              {}
              <div className="prose dark:prose-invert text-foreground/90 max-w-none pt-1 text-sm leading-relaxed">
                {blog.contentJson ? (
                  <ContentRenderer
                    variant="blog"
                    content={blog.contentJson as any}
                    legacyContent={typeof blog.contentJson === "string" ? blog.contentJson : null}
                  />
                ) : (
                  <p className="text-muted-foreground italic">
                    <I18n>No long-form content JSON payload available.</I18n>
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
