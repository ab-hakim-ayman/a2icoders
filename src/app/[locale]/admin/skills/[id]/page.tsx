import { Gauge, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { skillService } from "@/features/skill/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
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

export default async function ViewSkillPage({ params }: PageProps) {
  const { locale, id } = await params;

  let skill;
  try {
    skill = await skillService.getById(id);
  } catch {
    notFound();
  }

  if (!skill) {
    return <StateScreen state="notFound" title="Skill record not found" compact />;
  }

  const meta = [
    ["Order", String(skill.order)],
    ["Published", skill.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", skill.status === "ARCHIVED" ? "Yes" : "No"],
    ["Created", new Date(skill.createdAt).toLocaleString()],
    ["Updated", new Date(skill.updatedAt).toLocaleString()],
    ["Created by", (skill as any).createdBy?.name || (skill as any).createdBy?.email || "N/A"],
    ["Published At", skill.publishedAt ? new Date(skill.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Gauge}
        eyebrow={<I18n>Skill Details</I18n>}
        title={<>{skill.title}</>}

        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/skills/${skill.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/skills">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={skill.status as any} />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        <div className="space-y-6">
          {skill.icon && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 border-b px-4 py-3 text-xs font-semibold">
                <I18n>Icon</I18n>
              </div>
              <div className="bg-muted/10 flex items-center justify-center p-8">
                {isImageLike(skill.icon) ? (
                  <div className="border-border bg-background relative h-24 w-24 overflow-hidden rounded-none sm:rounded-xl border shadow-xs">
                    <Image
                      src={skill.icon as string}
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
            <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-sm backdrop-blur-xs">
              <h2 className="text-foreground mb-3 text-sm font-bold tracking-wider uppercase">
                <I18n>Description</I18n>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{skill.shortDesc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
