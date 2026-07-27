import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "@/shared/i18n";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { newsletterService } from "@/features/newsletter/server";
import { notFound } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
interface PageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function ViewNewsletterPage({ params }: PageProps) {
  const { locale, id } = await params;

  let sub;
  try {
    sub = await newsletterService.getById(id);
  } catch {
    notFound();
  }

  if (!sub) {
    return <StateScreen state="notFound" title="Subscriber record not found" compact />;
  }

  const meta = [
    ["Email", sub.email],
    [
      "Status",
      sub.status === "SUBSCRIBED"
        ? "Active"
        : sub.status === "ARCHIVED"
          ? "Archived"
          : "Unsubscribed",
    ],
    ["Subscribed", new Date(sub.subscribedAt).toLocaleString()],
    ["Unsubscribed", sub.unsubscribedAt ? new Date(sub.unsubscribedAt).toLocaleString() : "N/A"],
    ["Created", new Date(sub.createdAt).toLocaleString()],
    ["Updated", new Date(sub.updatedAt).toLocaleString()],
    ["Unsubscribe Token", sub.unsubscribeToken || "N/A"],
    [
      "Token Expires",
      sub.unsubscribeTokenExpiresAt
        ? new Date(sub.unsubscribeTokenExpiresAt).toLocaleString()
        : "N/A",
    ],
    ["Archived At", sub.archivedAt ? new Date(sub.archivedAt).toLocaleString() : "N/A"],
  ];

  return (
    <div className=" ui-reveal-up  box-border w-full space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Mail}
        eyebrow={<I18n>Subscriber Details</I18n>}
        title={<>{sub.email}</>}
        actions={
          <>
            <Link
              href="/admin/newsletters"
              className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Link>
          </>
        }
        badges={
          <>
            <span
              className={
                sub.status === "SUBSCRIBED"
                  ? "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                  : sub.status === "ARCHIVED"
                    ? "bg-muted text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                    : "bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
              }
            >
              {sub.status === "SUBSCRIBED"
                ? "Active"
                : sub.status === "ARCHIVED"
                  ? "Archived"
                  : "Unsubscribed"}
            </span>
          </>
        }
      />

      <RecordMetadataCard
        title="Overview"
        cols={2}
        items={meta.map(([label, value]) => ({ label, value }))}
      />
    </div>
  );
}
