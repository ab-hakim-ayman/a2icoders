import { Wrench, CalendarDays, ArrowLeft, Pencil } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { serviceService } from "@/features/service/server";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewServicePage({ params }: PageProps) {
  const { id } = await params;

  let service;
  try {
    service = await serviceService.getById(id);
  } catch {
    notFound();
  }

  if (!service) {
    return <StateScreen state="notFound" title="Service record not found" compact />;
  }

  const meta = [
    ["Slug", service.slug],
    ["Short Description", service.shortDesc || "N/A"],
    ["Order", String(service.order)],
    ["Published", service.status === "PUBLISHED" ? "Yes" : "No"],
    ["Featured", service.isFeatured ? "Yes" : "No"],
    ["Created", new Date(service.createdAt).toLocaleString()],
    ["Updated", new Date(service.updatedAt).toLocaleString()],
    [
      "Created by",
      service.createdBy?.profile?.fullName ||
        service.createdBy?.name ||
        service.createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      service.updatedBy?.profile?.fullName ||
        service.updatedBy?.name ||
        service.updatedBy?.email ||
        "N/A",
    ],
    ["Published At", service.publishedAt ? new Date(service.publishedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      {}
      <AdminPageHeader
        icon={Wrench}
        eyebrow={<I18n>Service Details Workspace</I18n>}
        title={<>{service.title}</>}
        description={
          service.shortDesc && (
            <p className="text-muted-foreground max-w-4xl pt-1 text-sm leading-relaxed">
              {service.shortDesc}
            </p>
          )
        }
        actions={
          <>
            <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
              <Link href={`/admin/services/${service.id}/edit`}>
                <Pencil className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Link>
            </Button>
            <Button
              variant="outline"
              className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <Link href="/admin/services">
                <ArrowLeft className="mr-2 h-4 w-4" />
                <I18n>Back</I18n>
              </Link>
            </Button>
          </>
        }
        badges={
          <>
            <StatusBadge status={service.status as any} />
            {service.isFeatured && (
              <Badge className="bg-primary/10 text-primary rounded-full border-transparent px-2.5 py-0.5 text-xs font-semibold">
                <I18n>Featured</I18n>
              </Badge>
            )}
            <Badge
              variant="secondary"
              className="border-border/50 bg-muted/60 rounded-full px-2.5 py-0.5 font-medium"
            >
              <I18n>Order #</I18n>
              {service.order}
            </Badge>
          </>
        }
      />

      {}
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        {}
        <div className="space-y-6">
          <RecordMetadataCard
            title="Overview"
            items={meta.map(([label, value]) => ({ label, value: String(value) }))}
          />
        </div>

        {}
        <div className="space-y-6">
          <Card className="border-border/70 bg-card/60 ui-card-hover rounded-xl shadow-sm backdrop-blur-xs">
            <CardContent className="space-y-5 p-6">
              <div className="text-muted-foreground border-border/50 flex flex-wrap items-center gap-4 border-b pb-3 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {new Date(service.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2 className="text-foreground text-sm font-bold tracking-wider uppercase">
                <I18n>Service Content</I18n>
              </h2>

              <div className="prose dark:prose-invert text-foreground/90 max-w-none pt-1 text-sm leading-relaxed">
                {service.contentJson ? (
                  <p className="text-muted-foreground">
                    <I18n>Rich content available (JSON editor).</I18n>
                  </p>
                ) : (
                  <p className="text-muted-foreground italic">
                    <I18n>No content has been added yet.</I18n>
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
