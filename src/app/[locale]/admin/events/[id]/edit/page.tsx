"use client";

import { Button } from "@/components/ui/button";
import { useEvent, useUpdateEvent } from "@/features/event";
import { EventForm } from "@/features/event";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, CalendarDays, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useEvent(id);
  const updateEvent = useUpdateEvent();

  const handleSubmit = async (formData: any) => {
    await updateEvent.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/events`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading event editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Event record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Event</I18n>
          </>
        }
        description={
          <>
            <I18n>Refine event details, schedule, and registration options in one editor.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/events`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <CalendarDays className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Editing uses the same polished workspace pattern as the rest of admin content components
            tree.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <EventForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateEvent.isPending}
        />
      </div>
    </div>
  );
}
