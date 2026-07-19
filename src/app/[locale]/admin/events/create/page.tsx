"use client";

import { Button } from "@/components/ui/button";
import { useCreateEvent } from "@/features/event";
import { EventForm } from "@/features/event";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateEventPage() {
  const router = useRouter();
  const locale = useLocale();
  const createEvent = useCreateEvent();

  const handleSubmit = async (data: any) => {
    await createEvent.mutateAsync(data);
    router.push(`/${locale}/admin/events`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={CalendarDays}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Event</I18n>
          </>
        }
        description={
          <>
            <I18n>Add launches, workshops, and community events to the schedule.</I18n>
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
            Publishing controls and content fields stay aligned for both light and dark modes
            natively.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <EventForm onSubmit={handleSubmit} isSubmitting={createEvent.isPending} />
      </div>
    </div>
  );
}
