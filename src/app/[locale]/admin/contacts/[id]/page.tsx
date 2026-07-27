"use client";

import { Button } from "@/components/ui/button";
import { useContact, useDeleteContact, useUpdateContact } from "@/features/contact";
import { RecordMetadataCard, StateScreen } from "@/shared/components";
import { useRouter } from "@/shared/i18n";
import { ArrowLeft, Check, CheckCircle2, Mail, MailOpen, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { Link } from "@/shared/i18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";
import { RelatedRecordsSection } from "@/shared/components/admin/RelatedRecordsSection";

export default function ContactDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useContact(id);
  const updateContact = useUpdateContact();
  const deleteContact = useDeleteContact();

  if (isLoading) return <StateScreen state="loading" title="Loading contact details" compact />;
  if (error || !data?.data)
    return <StateScreen state={error ? "error" : "notFound"} title="Contact not found" compact />;

  const contact = data.data;

  const handleMarkRead = async () => {
    await updateContact.mutateAsync({ id, data: { status: "READ" } });
  };
  const handleMarkReplied = async () => {
    await updateContact.mutateAsync({ id, data: { status: "REPLIED" } });
  };
  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this message?")) {
      await deleteContact.mutateAsync(id);
      router.push("/admin/contacts");
    }
  };

  const meta = [
    ["Name", contact.name],
    ["Email", contact.email],
    ["Phone", contact.phone || "—"],
    ["Subject", contact.subject],
    [
      "Status",
      contact.status === "NEW"
        ? "Unread"
        : contact.status === "READ"
          ? "Read"
          : contact.status === "REPLIED"
            ? "Replied"
            : "Archived",
    ],
    ["Received", new Date(contact.createdAt).toLocaleString()],
    ["Replied At", contact.repliedAt ? new Date(contact.repliedAt).toLocaleString() : "—"],
    ["Updated", new Date(contact.updatedAt).toLocaleString()],
    ["Archived", contact.status === "ARCHIVED" ? "Yes" : "No"],
    ["Archived At", contact.archivedAt ? new Date(contact.archivedAt).toLocaleString() : "—"],
  ];

  return (
    <div className=" ui-reveal-up  space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Mail}
        eyebrow={<I18n>Contact Inquiry</I18n>}
        title={<>{contact.name}</>}

        actions={
          <>
            <Link
              href="/admin/contacts"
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
                contact.status === "NEW"
                  ? "bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase"
                  : contact.status === "REPLIED"
                    ? "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase"
                    : contact.status === "ARCHIVED"
                      ? "bg-muted/50 text-muted-foreground border-border inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase"
                      : "bg-primary/10 text-primary border-primary/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wider uppercase"
              }
            >
              {contact.status === "NEW"
                ? "Unread"
                : contact.status === "READ"
                  ? "Read"
                  : contact.status === "REPLIED"
                    ? "Replied"
                    : "Archived"}
            </span>
          </>
        }
      />

      <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-6 lg:grid-cols-[1fr_0.4fr]">
        <div className="space-y-6">
          <div className="border-border bg-card/60 ui-card-hover rounded-xl border p-6 shadow-sm">
            <h2 className="text-foreground border-border mb-4 border-b pb-3 text-sm font-bold tracking-wider uppercase">
              <I18n>Message Content</I18n>
            </h2>
            <div className="text-foreground/90 text-sm leading-relaxed whitespace-pre-wrap">
              {contact.message}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {contact.status === "NEW" && (
              <Button onClick={handleMarkRead} className="h-10 rounded-xl">
                <MailOpen className="mr-2 h-4 w-4" />
                <I18n>Mark as Read</I18n>
              </Button>
            )}
            {contact.status !== "REPLIED" && (
              <Button onClick={handleMarkReplied} className="h-10 rounded-xl" variant="secondary">
                <CheckCircle2 className="mr-2 h-4 w-4" />
                <I18n>Mark as Replied</I18n>
              </Button>
            )}
            <Button onClick={handleDelete} className="h-10 rounded-xl" variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              <I18n>Delete</I18n>
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <RelatedRecordsSection
            title="Service"
            records={
              (contact as any).service
                ? [{ id: (contact as any).service.id, title: (contact as any).service.title }]
                : []
            }
            hrefPrefix="services"
            variant="list"
          />

          <RecordMetadataCard
            title="Inquiry Overview"
            items={[...meta.map(([label, value]) => ({ label, value }))]}
          />
        </div>
      </div>
    </div>
  );
}
