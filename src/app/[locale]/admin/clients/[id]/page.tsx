import { Globe, ImageIcon } from "lucide-react";
import { RecordMetadataCard } from "@/shared/components";
import { StatusBadge } from "@/shared/components/ui/StatusBadge";
import { clientService } from "@/features/client/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewClientPage({ params }: PageProps) {
  const { locale, id } = await params;

  let client;
  try {
    client = await clientService.getById(id);
  } catch {
    notFound();
  }

  if (!client) {
    return (
      <div>
        <I18n>Client record not found</I18n>
      </div>
    );
  }

  const meta = [
    ["Slug", client.slug],
    ["Website", client.website || "N/A"],
    ["Order", String(client.order)],
    ["Featured", client.isFeatured ? "Yes" : "No"],
    ["Created", new Date(client.createdAt).toLocaleString()],
    ["Updated", new Date(client.updatedAt).toLocaleString()],
    [
      "Created by",
      (client as any).createdBy?.profile?.fullName ||
        (client as any).createdBy?.name ||
        (client as any).createdBy?.email ||
        "N/A",
    ],
    [
      "Updated by",
      (client as any).updatedBy?.profile?.fullName ||
        (client as any).updatedBy?.name ||
        (client as any).updatedBy?.email ||
        "N/A",
    ],
    [
      "Published At",
      (client as any).publishedAt ? new Date((client as any).publishedAt).toLocaleString() : "N/A",
    ],
  ];

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={ImageIcon}
        eyebrow={<I18n>Client Details</I18n>}
        title={<>{client.title}</>}

        actions={
          <>
            <Link href={`/admin/clients/${client.id}/edit`}>
              <Button className="ui-card-hover h-10 cursor-pointer rounded-xl px-5 shadow-sm">
                <ImageIcon className="mr-2 h-4 w-4" />
                <I18n>Edit</I18n>
              </Button>
            </Link>
            <Link href="/admin/clients">
              <Button
                variant="outline"
                className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
              >
                <I18n>Back</I18n>
              </Button>
            </Link>
          </>
        }
        badges={
          <>
            <StatusBadge status={client.status as any} />
            {client.isFeatured && (
              <span className="bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium">
                <I18n>Featured</I18n>
              </span>
            )}
            <span className="text-muted-foreground bg-muted/50 border-border/30 rounded-full border px-2.5 py-0.5 text-xs font-medium">
              <I18n>Order #</I18n>
              {client.order}
            </span>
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
          {client.logo && (
            <div className="border-border/70 bg-card/60 ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              <div className="border-border/70 text-muted-foreground bg-muted/20 flex items-center gap-2 border-b px-4 py-3 text-xs font-semibold">
                <ImageIcon className="h-3.5 w-3.5" />
                <I18n>Logo</I18n>
              </div>
              <div className="bg-muted/30 flex items-center justify-center p-8">
                <Image
                  src={client.logo}
                  alt={client.title}
                  width={320}
                  height={120}
                  unoptimized
                  className="h-24 w-auto object-contain"
                />
              </div>
            </div>
          )}

          <div className="border-border/70 bg-card/60 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-sm backdrop-blur-xs">
            <h2 className="text-foreground border-border/50 mb-4 border-b pb-2 text-sm font-bold tracking-wider uppercase">
              <I18n>Details</I18n>
            </h2>
            <div className="space-y-3">
              <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                  <I18n>Website</I18n>
                </p>
                <p className="text-foreground/90 mt-1 text-sm font-medium">
                  {client.website ? (
                    <a
                      href={client.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary inline-flex items-center gap-1 hover:underline"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {client.website}
                    </a>
                  ) : (
                    "—"
                  )}
                </p>
              </div>
              {client.shortDesc && (
                <div className="border-border/80 bg-background/30 rounded-none sm:rounded-xl border p-4">
                  <p className="text-muted-foreground/80 text-[10px] font-bold tracking-wider uppercase">
                    <I18n>Description</I18n>
                  </p>
                  <p className="text-muted-foreground mt-1 text-sm">{client.shortDesc}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
