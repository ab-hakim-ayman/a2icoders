import { Sparkles, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { heroService } from "@/features/hero/server";
import { notFound } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewHeroPage({ params }: PageProps) {
  const { locale, id } = await params;

  let hero;
  try {
    hero = await heroService.getById(id);
  } catch {
    notFound();
  }

  if (!hero) {
    return <StateScreen state="notFound" title="Hero record not found" compact />;
  }

  const meta = [
    ["Subtitle", hero.shortDesc || "N/A"],
    ["CTA Text", hero.ctaText || "N/A"],
    ["CTA Link", hero.ctaLink || "N/A"],
    ["Second CTA", hero.secondaryCtaText || "N/A"],
    ["Second CTA Link", hero.secondaryCtaLink || "N/A"],
    ["Published", hero.status === "PUBLISHED" ? "Yes" : "No"],
    ["Active", hero.isActive ? "Yes" : "No"],
    ["Archived", hero.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(hero.createdAt).toLocaleString()],
    ["Updated", new Date(hero.updatedAt).toLocaleString()],
    [
      "Created by",
      hero.createdBy?.profile?.fullName || hero.createdBy?.name || hero.createdBy?.email || "N/A",
    ],
    [
      "Updated by",
      hero.updatedBy?.profile?.fullName || hero.updatedBy?.name || hero.updatedBy?.email || "N/A",
    ],
    ["Published At", hero.publishedAt ? new Date(hero.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Sparkles}
        eyebrow={<I18n>Hero Details</I18n>}
        title={<>{hero.title}</>}
        description={hero.shortDesc ? <>{hero.shortDesc}</> : undefined}
        actions={
          <>
            <Link
              href={`/admin/heroes/${hero.id}/edit`}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 font-semibold shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <Link
              href="/admin/heroes"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={hero.status as any} />
            {hero.isActive && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium">
                <I18n>Active</I18n>
              </span>
            )}
          </>
        }
      />

      <RecordMetadataCard
        title="Overview"
        items={meta.map(([label, value]) => ({ label, value }))}
      />
    </div>
  );
}
