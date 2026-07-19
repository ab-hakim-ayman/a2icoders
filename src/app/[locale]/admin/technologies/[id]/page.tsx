"use client";

import { useTechnology } from "@/features/technology";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { ArrowLeft, Cpu, FolderKanban, Pencil } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function ViewTechnologyPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading, error } = useTechnology(id);

  if (isLoading) return <StateScreen state="loading" title="Loading technology details" compact />;
  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Technology not found" compact />
    );

  const tech = data.data;

  const meta = [
    ["Order", String(tech.order)],
    ["Published", tech.status === "PUBLISHED" ? "Yes" : "No"],
    ["Archived", tech.status === "ARCHIVED" ? "Yes" : "No"],
    ["Projects count", String(tech._count?.projects || 0)],
    ["Created", new Date(tech.createdAt).toLocaleString()],
    ["Updated", new Date(tech.updatedAt).toLocaleString()],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Cpu}
        eyebrow={<I18n>Technology Details Workspace</I18n>}
        title={<>{tech.title}</>}
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/technologies/${tech.id}/edit`)}
              className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm"
            >
              <Pencil className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/technologies`)}
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={tech.status as any} />
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />

          {tech.shortDesc && (
            <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
              <CardContent className="space-y-4 p-5">
                <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                  <FolderKanban className="text-primary/70 h-4 w-4" />
                  <I18n>Description</I18n>
                </div>
                <p className="text-foreground/90 text-sm leading-relaxed">{tech.shortDesc}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-4 p-5">
              <div className="text-muted-foreground border-border/50 flex items-center gap-2 border-b pb-2 text-sm font-semibold">
                <FolderKanban className="text-primary/70 h-4 w-4" />
                <I18n>Associated Projects</I18n>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                <I18n>This technology is currently linked with</I18n> {tech._count?.projects || 0}{" "}
                <I18n>project entries.</I18n>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
