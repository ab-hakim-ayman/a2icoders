import { Layers3, ImageIcon, SearchCheck, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { specializationService } from "@/features/specialization/server";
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

export default async function ViewSpecializationPage({ params }: PageProps) {
  const { locale, id } = await params;

  let spec;
  try {
    spec = await specializationService.getById(id);
  } catch {
    notFound();
  }

  if (!spec) {
    return <StateScreen state="notFound" title="Specialization record not found" compact />;
  }

  const meta = [
    ["Slug", spec.slug],
    ["Icon", spec.icon || "N/A"],
    ["Order", String(spec.order)],
    ["Published", spec.status === "PUBLISHED" ? "Yes" : "No"],
    ["Featured", spec.isFeatured ? "Yes" : "No"],
    ["Archived", spec.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(spec.createdAt).toLocaleString()],
    ["Updated", new Date(spec.updatedAt).toLocaleString()],
    [
      "Created by",
      spec.createdBy?.profile?.fullName || spec.createdBy?.name || spec.createdBy?.email || "N/A",
    ],
    [
      "Updated by",
      spec.updatedBy?.profile?.fullName || spec.updatedBy?.name || spec.updatedBy?.email || "N/A",
    ],
    ["Published At", spec.publishedAt ? new Date(spec.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Layers3}
        eyebrow={<I18n>Specialization Details Workspace</I18n>}
        title={<>{spec.title}</>}
        description={spec.shortDesc}
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/specializations/${spec.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/specializations">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={spec.status as any} />
            {spec.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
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
                  <p className="text-foreground/90 text-sm font-medium">{spec.seoTitle || "—"}</p>
                </div>
                <div className="border-border/80 bg-background/30 space-y-1 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>SEO Description</I18n>
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {spec.seoDescription || "—"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {spec.heroImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Hero Image Asset</I18n>
              </div>
              <div className="bg-muted/20 relative h-64 w-full sm:h-72">
                <Image
                  src={spec.heroImage}
                  alt={spec.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          {spec.cardImage && (
            <Card className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-xl shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Card Image Asset</I18n>
              </div>
              <div className="bg-muted/20 relative h-48 w-full sm:h-56">
                <Image
                  src={spec.cardImage}
                  alt={spec.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </Card>
          )}

          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Specialization Content</I18n>
              </h2>

              <div className="prose dark:prose-invert text-foreground/90 max-w-none pt-1 text-sm leading-relaxed">
                {spec.contentJson ? (
                  <ContentRenderer
                    variant="specialization"
                    content={spec.contentJson as any}
                    legacyContent={typeof spec.contentJson === "string" ? spec.contentJson : null}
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
