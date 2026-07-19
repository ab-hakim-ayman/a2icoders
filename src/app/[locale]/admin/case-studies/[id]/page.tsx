import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { Briefcase as BriefcaseIcon, ImageIcon } from "lucide-react";
import { RecordMetadataCard } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { caseStudyService } from "@/features/case-study/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ContentRenderer } from "@/components/content/ContentRenderer";
import { Button } from "@/components/ui/button";
import { Link } from "@/shared/i18n";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewCaseStudyPage({ params }: PageProps) {
  const { locale, id } = await params;

  let caseStudy;
  try {
    caseStudy = await caseStudyService.getById(id);
  } catch {
    notFound();
  }

  if (!caseStudy) {
    return (
      <div>
        <I18n>Case study record not found</I18n>
      </div>
    );
  }

  const meta = [
    ["Slug", caseStudy.slug],
    ["Client", caseStudy.project?.client?.title || "N/A"],
    ["Industry", caseStudy.project?.industry?.title || "N/A"],
    ["Featured", caseStudy.isFeatured ? "Yes" : "No"],
    ["Order", String(caseStudy.order)],
    ["Created", new Date(caseStudy.createdAt).toLocaleString()],
    ["Updated", new Date(caseStudy.updatedAt).toLocaleString()],
    [
      "Created by",
      caseStudy.createdBy?.profile?.fullName ||
        caseStudy.createdBy?.name ||
        caseStudy.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      caseStudy.updatedBy?.profile?.fullName ||
        caseStudy.updatedBy?.name ||
        caseStudy.updatedBy?.email ||
        "N/A",
    ],
    [
      "Published At",
      caseStudy.publishedAt ? new Date(caseStudy.publishedAt).toLocaleString() : "N/A",
    ],
  ];

  return (
    <div className="container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseIcon}
        eyebrow={<I18n>Case Study Details</I18n>}
        title={<>{caseStudy.title}</>}
        description={caseStudy.shortDesc ? <>{caseStudy.shortDesc}</> : undefined}
        actions={
          <>
            <Link href={`/admin/case-studies/${caseStudy.id}/edit`}>
              <Button className="h-10 cursor-pointer rounded-xl px-5 shadow-sm">
                <BriefcaseIcon className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/case-studies">
              <Button
                variant="outline"
                className="border-border/80 h-10 cursor-pointer rounded-xl px-4 shadow-xs"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={caseStudy.status as any} />
            {caseStudy.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            {caseStudy.project?.technologies?.map((tech: any) => (
              <span
                key={tech.id}
                className="text-muted-foreground bg-muted/50 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium"
              >
                {tech.title}
              </span>
            ))}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          <div className="border-border/50 bg-card/60 rounded-none sm:rounded-lg border p-5 shadow-xs backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-2 text-sm font-bold tracking-wider uppercase">
              <I18n>SEO Optimization</I18n>
            </h2>
            <div className="space-y-3">
              <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                  <I18n>SEO Title</I18n>
                </p>
                <p className="text-foreground/90 text-sm font-medium">
                  {caseStudy.seoTitle || "—"}
                </p>
              </div>
              <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                  <I18n>SEO Description</I18n>
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {caseStudy.seoDescription || "—"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {caseStudy.cardImage && (
            <div className="border-border/70 bg-card/60 overflow-hidden rounded-none sm:rounded-lg border shadow-xs">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Featured Cover Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={caseStudy.cardImage}
                  alt={caseStudy.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="border-border/70 bg-card/60 rounded-none sm:rounded-lg border p-6 shadow-xs backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Story Content</I18n>
            </h2>
            <div className="prose dark:prose-invert text-foreground/90 max-w-none text-sm leading-relaxed">
              {caseStudy.contentJson ? (
                <ContentRenderer
                  variant="caseStudy"
                  content={caseStudy.contentJson as any}
                  legacyContent={
                    typeof caseStudy.contentJson === "string" ? caseStudy.contentJson : null
                  }
                />
              ) : (
                <p className="text-muted-foreground italic">
                  <I18n>No long-form content JSON payload available.</I18n>
                </p>
              )}
            </div>
          </div>

          {caseStudy.galleryImages.length > 0 && (
            <div className="border-border/70 bg-card/60 rounded-none sm:rounded-lg border p-5 shadow-xs">
              <h2 className="text-foreground border-border/50 mb-4 border-b pb-2 text-sm font-bold tracking-wider uppercase">
                <I18n>Gallery</I18n>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {caseStudy.galleryImages.map((item: string, index: number) => (
                  <div key={item} className="border-border/70 overflow-hidden rounded-none sm:rounded-xl border">
                    <Image
                      src={item}
                      alt={`${caseStudy.title} gallery ${index + 1}`}
                      width={1200}
                      height={800}
                      unoptimized
                      className="h-40 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
