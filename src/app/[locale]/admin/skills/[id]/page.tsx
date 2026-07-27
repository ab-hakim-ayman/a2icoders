"use client";

import { useSkill } from "@/features/skill";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/StatusBadge";
import { Gauge } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/)/i.test(value);
}

function shouldRenderRawIcon(value: string | null | undefined) {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length <= 3 && !/\s/.test(trimmed);
}

export default function ViewSkillPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useSkill(id);

  if (isLoading) return <StateScreen state="loading" title="Loading skill details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Skill not found" compact />;

  const skill = data.data;

  const overview = [
    { label: "ID", value: skill.id },
    { label: "Title", value: skill.title },
    { label: "Order", value: String(skill.order) },
    { label: "Status", value: skill.status },
  ];

  const audit = [
    { label: "Created At", value: formatDate(skill.createdAt) },
    { label: "Updated At", value: formatDate(skill.updatedAt) },
    { label: "Published At", value: formatDate(skill.publishedAt) },
    { label: "Archived At", value: formatDate(skill.archivedAt) },
    {
      label: "Created By",
      value:
        (skill as any).createdBy?.profile?.fullName ||
        (skill as any).createdBy?.name ||
        (skill as any).createdBy?.email ||
        "N/A",
    },
    {
      label: "Updated By",
      value:
        (skill as any).updatedBy?.profile?.fullName ||
        (skill as any).updatedBy?.name ||
        (skill as any).updatedBy?.email ||
        "N/A",
    },
    { label: "Created By ID", value: skill.createdById || "N/A" },
    { label: "Updated By ID", value: skill.updatedById || "N/A" },
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Gauge}
        eyebrow={<I18n>Skill Details</I18n>}
        title={<>{skill.title}</>}
        actions={
          <>
            <Link href={`/admin/skills/${skill.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/skills">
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
            <StatusBadge status={skill.status as any} />
          </>
        }
      />

      <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <RecordMetadataCard title="Overview" cols={2} items={overview} />

          <RelatedRecordsSection
            title="Categories"
            records={skill.categories?.map((c: any) => ({ id: c.id, title: c.title }))}
            hrefPrefix="categories"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Tags"
            records={skill.tags?.map((t: any) => ({ id: t.id, title: t.title }))}
            hrefPrefix="tags"
            variant="badges"
          />
          <RelatedRecordsSection
            title="Profiles"
            records={skill.profiles?.map((p: any) => ({ id: p.id, title: p.fullName || p.name }))}
            hrefPrefix="profiles"
            variant="badges"
          />

          <RecordMetadataCard title="Audit Trail" cols={2} items={audit} />
        </div>

        <div className="space-y-6">
          {skill.icon && (
            <div className="border-border bg-card/60 ui-card-hover overflow-hidden rounded-xl border shadow-sm">
              <div className="border-border text-muted-foreground bg-muted/20 border-b px-4 py-3 text-xs font-semibold">
                <I18n>Icon</I18n>
              </div>
              <div className="bg-muted/10 flex items-center justify-center p-8">
                {isImageLike(skill.icon) ? (
                  <div className="border-border bg-background relative h-24 w-24 overflow-hidden rounded-none border shadow-xs sm:rounded-xl">
                    <Image
                      src={skill.icon}
                      alt={skill.title}
                      fill
                      sizes="96px"
                      unoptimized
                      className="object-contain p-2"
                    />
                  </div>
                ) : shouldRenderRawIcon(skill.icon) ? (
                  <span className="text-6xl leading-none">{skill.icon}</span>
                ) : (
                  <span className="text-muted-foreground font-mono text-sm">{skill.icon}</span>
                )}
              </div>
            </div>
          )}

          {skill.shortDesc && (
            <Card className="border-border bg-card/60 ui-card-hover rounded-xl border p-6 shadow-sm">
              <h2 className="text-foreground mb-3 text-sm font-bold tracking-wider uppercase">
                <I18n>Description</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{skill.shortDesc}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
