"use client";

import { Button } from "@/components/ui/button";
import { useDeleteEvent, useEvents } from "@/features/event";
import { eventTableColumns } from "@/features/event";
import { EventFormat } from "@/shared/types/enums";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { CalendarDays, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminEventsPage() {
  const router = useRouter();
  const locale = useLocale();
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useEvents({ page, limit: 10 });

  const deleteEvent = useDeleteEvent();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this event.")) {
      await deleteEvent.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading events" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load events" compact />;
  }

  const events = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
    {
      key: "format",
      placeholder: "Format",
      options: [
        { label: "Online", value: "ONLINE" },
        { label: "Offline", value: "OFFLINE" },
        { label: "Hybrid", value: "HYBRID" },
      ],
    },
    {
      key: "isFree",
      placeholder: "Pricing",
      options: [
        { label: "Free", value: "true" },
        { label: "Paid", value: "false" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={CalendarDays}
        title={<I18n>Events</I18n>}
        description={
          <I18n>Manage launch events, workshops, and upcoming community activities.</I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/events/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={eventTableColumns}
        data={events}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/events/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/events/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
