"use client";

import { useHero } from "@/features/hero";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Sparkles } from "lucide-react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function ViewHeroPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useHero(id);

  if (isLoading) return <StateScreen state="loading" title="Loading hero details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Hero not found" compact />;

  const hero = data.data;

  const overview = [
    { label: "ID", value: hero.id },
    { label: "Title", value: hero.title },
    { label: "Order", value: String(hero.order) },
    { label: "Status", value: hero.status },
    { label: "Active", value: hero.isActive ? "Yes" : "No" },
  ];

  const cta = [
    { label: "CTA Text", value: hero.ctaText || "N/A" },
    { label: "CTA Link", value: hero.ctaLink || "N/A" },
    { label: "Secondary CTA Text", value: hero.secondaryCtaText || "N/A" },
    { label: "Secondary CTA Link", value: hero.secondaryCtaLink || "N/A" },
  ];

  const media = [
    { label: "Hero Image", value: hero.heroImage || "N/A" },
    { label: "Hero Video URL", value: hero.heroVideoUrl || "N/A" },
  ];

  const audit = [
    { label: "Created At", value: formatDate(hero.createdAt) },
    { label: "Updated At", value: formatDate(hero.updatedAt) },
    { label: "Published At", value: formatDate(hero.publishedAt) },
    { label: "Archived At", value: formatDate(hero.archivedAt) },
    {
      label: "Created By",
      value:
        hero.createdBy?.profile?.fullName || hero.createdBy?.name || hero.createdBy?.email || "N/A",
    },
    {
      label: "Updated By",
      value:
        hero.updatedBy?.profile?.fullName || hero.updatedBy?.name || hero.updatedBy?.email || "N/A",
    },
    { label: "Created By ID", value: hero.createdById || "N/A" },
    { label: "Updated By ID", value: hero.updatedById || "N/A" },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Sparkles}
        eyebrow={<I18n>Hero Details</I18n>}
        title={<>{hero.title}</>}
        description={hero.shortDesc ? <>{hero.shortDesc}</> : undefined}
        actions={
          <>
            <Link href={`/admin/heroes/${hero.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/heroes">
              <Button
                variant="outline"
                className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={hero.status as any} />
            {hero.isActive && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
                <I18n>Active</I18n>
              </span>
            )}
          </>
        }
      />

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RecordMetadataCard title="Call to Action" cols={2} items={cta} />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <RecordMetadataCard title="Media" cols={2} items={media} />

          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />

          {hero.shortDesc && (
            <Card className="border-border bg-card/60 ui-card-hover rounded-xl border p-6 shadow-sm">
              <h2 className="text-foreground mb-3 text-sm font-bold tracking-wider uppercase">
                <I18n>Description</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{hero.shortDesc}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
