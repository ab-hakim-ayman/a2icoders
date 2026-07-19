import { Factory, ImageIcon, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { industryService } from "@/features/industry/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewIndustryPage({ params }: PageProps) {
  const { locale, id } = await params;

  let cat;
  try {
    cat = await industryService.getById(id);
  } catch {
    notFound();
  }

  if (!cat) {
    return <StateScreen state="notFound" title="Industry record not found" compact />;
  }

  const meta = [
    ["Slug", cat.slug],
    ["Order", String(cat.order)],
    ["Status", cat.status],
    ["Featured", cat.isFeatured ? "Yes" : "No"],
    ["Services", String(cat._count?.services || 0)],
    ["Projects", String(cat._count?.projects || 0)],
    ["Created", new Date(cat.createdAt).toLocaleString()],
    ["Updated", new Date(cat.updatedAt).toLocaleString()],
    ["Published", cat.publishedAt ? new Date(cat.publishedAt).toLocaleString() : "N/A"],
    ["Archived", cat.archivedAt ? new Date(cat.archivedAt).toLocaleString() : "N/A"],
    ["Icon", cat.icon || "N/A"],
    ["Created By", cat.createdBy?.name || cat.createdBy?.email || "N/A"],
    ["Updated By", cat.updatedBy?.name || cat.updatedBy?.email || "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Factory}
        eyebrow={<I18n>Industry Details</I18n>}
        title={<>{cat.title}</>}
        description={cat.shortDesc}
        actions={
          <>
            <Link
              href={`/admin/industries/${cat.id}/edit`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 font-semibold shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/industries"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={cat.status as any} />
            {cat.isFeatured && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Featured</I18n>
              </span>
            )}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value }))}
          />
        </div>

        <div className="space-y-6">
          {cat.cardImage && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/70 text-muted-foreground flex items-center gap-2 border-b px-3 py-4 text-sm font-medium">
                <ImageIcon className="h-4 w-4" />
                <I18n>Industry Image</I18n>
              </div>
              <Image
                src={cat.cardImage}
                alt={cat.title}
                width={1200}
                height={800}
                unoptimized
                className="h-64 w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
