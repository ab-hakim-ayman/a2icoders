"use client";

import { useAchievement, useDeleteAchievement } from "@/features/achievement";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ArrowRight, Award, CalendarDays, Edit3, Trash2 } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

function formatDate(value: Date | string | null | undefined) {
  if (!value) return "N/A";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "N/A" : date.toLocaleString();
}

export default function AdminAchievementDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useAchievement(id);
  const deleteAchievement = useDeleteAchievement();

  const handleDelete = async () => {
    if (!confirm("Are you sure? This will remove the achievement.")) return;
    await deleteAchievement.mutateAsync(id);
    router.push("/admin/achievements");
  };

  if (isLoading) return <StateScreen state="loading" title="Loading achievement details" compact />;

  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Achievement not found" compact />
    );

  const achievement = data.data;
  const meta = [
    ["Issuer", achievement.issuer],
    ["Date", formatDate(achievement.achievedAt)],
    ["Order", String(achievement.order)],
    ["Published", achievement.status === "PUBLISHED" ? "Yes" : "No"],
    ["Created", formatDate(achievement.createdAt)],
    ["Updated", formatDate(achievement.updatedAt)],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Award}
        eyebrow={<I18n>Achievement Details</I18n>}
        title={<>{achievement.title}</>}
        description={achievement.shortDesc}
        actions={
          <>
            <Link
              href={"/admin/achievements/" + achievement.id + "/edit"}
              className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-5 font-semibold shadow-sm"
            >
              <Edit3 className="mr-2 h-4 w-4" />
              <I18n>Edit</I18n>
            </Link>
            <button
              onClick={handleDelete}
              className="border-border bg-surface-elevated text-destructive hover:bg-muted hover:text-destructive/90 ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-none sm:rounded-lg border px-4 shadow-sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </button>
            <Link
              href="/admin/achievements"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <I18n>Back</I18n>
            </Link>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        <div className="space-y-6">
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Overview</I18n>
            </h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              {meta.map(([label, value]) => (
                <div key={label} className="space-y-1">
                  <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                    {label}
                  </dt>
                  <dd className="text-foreground text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="space-y-6">
          {achievement.heroImage && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <CalendarDays className="h-3.5 w-3.5" />
                <I18n>Image</I18n>
              </div>
              <div className="bg-muted/20 relative h-72 w-full">
                <Image
                  src={achievement.heroImage}
                  alt={achievement.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>
          )}
          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Icon</I18n>
            </h2>
            {achievement.icon ? (
              <div className="relative h-16 w-16 overflow-hidden rounded-md border border-border/50 bg-muted/20">
                <Image
                  src={achievement.icon}
                  alt={achievement.title}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                <I18n>No icon specified.</I18n>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
