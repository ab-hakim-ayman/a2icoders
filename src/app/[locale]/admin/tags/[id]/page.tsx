"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTag } from "@/features/tag";
import { StateScreen } from "@/shared/components/StateScreen";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { Link } from "@/shared/i18n";
import { Hash } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function ViewTagPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useTag(id);

  if (isLoading) return <StateScreen state="loading" title="Loading tag details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Tag not found" compact />;

  const tag = data.data;
  const meta = [
    ["Slug", tag.slug],
    ["Blogs Count", String(tag._count?.blogs || 0)],
    ["Created", new Date(tag.createdAt).toLocaleString()],
    ["Updated", new Date(tag.updatedAt).toLocaleString()],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Hash}
        eyebrow={<I18n>Tag Details</I18n>}
        title={tag.title}
        badges={<StatusBadge status={tag.status as any} />}
        actions={
          <>
            <Link href={`/admin/tags/${tag.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/tags">
              <Button
                variant="outline"
                className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 rounded-xl px-5 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2 3xl:grid-cols-4 5xl:grid-cols-8">
        <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-foreground border-border/40 border-b pb-2 text-lg font-bold">
              <I18n>Metadata</I18n>
            </h2>
            <dl className="grid gap-4 sm:grid-cols-2">
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">
                    {label}
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card className="bg-card/60 border-border/70 ui-card-hover rounded-xl shadow-sm">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-foreground border-border/40 border-b pb-2 text-lg font-bold">
              <I18n>Description</I18n>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {tag.shortDesc || "No tag description available."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
