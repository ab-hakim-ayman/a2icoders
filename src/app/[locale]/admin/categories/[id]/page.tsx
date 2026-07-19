"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCategory } from "@/features/category";
import { StateScreen } from "@/shared/components/StateScreen";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { Link } from "@/shared/i18n";
import { FolderTree } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function ViewCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useCategory(id);

  if (isLoading) return <StateScreen state="loading" title="Loading category details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Category not found" compact />;

  const cat = data.data;
  const meta = [
    ["Slug", cat.slug],
    ["Order", String(cat.order)],
    ["Scope", cat.scope],
    ["Blogs Count", String(cat._count?.blogs || 0)],
    ["Created", new Date(cat.createdAt).toLocaleString()],
    ["Updated", new Date(cat.updatedAt).toLocaleString()],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={FolderTree}
        eyebrow={<I18n>Category Details</I18n>}
        title={cat.title}
        badges={
          <>
            <StatusBadge status={cat.status as any} />
            <span className="border-border/60 bg-muted/50 text-muted-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold">
              {cat.scope}
            </span>
          </>
        }
        actions={
          <>
            <Link href={`/admin/categories/${cat.id}/edit`}>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover h-10 rounded-xl px-5 font-semibold shadow-sm">
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/categories">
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

        <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm">
          <CardContent className="space-y-4 p-6">
            <h2 className="text-foreground border-border/40 border-b pb-2 text-lg font-bold">
              <I18n>Description</I18n>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {cat.shortDesc || "No category description available."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
