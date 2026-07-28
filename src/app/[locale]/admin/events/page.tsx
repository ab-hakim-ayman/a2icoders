"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteEvent, useEvents } from "@/features/event";
import { createEventColumns } from "@/features/event";
import { EventFormat } from "@/shared/types/enums";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { CalendarDays, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminEventsPage() {
  const router = useRouter();
  const locale = useLocale();
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [formatFilter, setFormatFilter] = useState<string>("");
  const [isFreeFilter, setIsFreeFilter] = useState<string>("");

  const { data, isLoading, error } = useEvents({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
    format: formatFilter ? (formatFilter as keyof typeof EventFormat) : undefined,
    isFree: isFreeFilter ? isFreeFilter === "true" : undefined,
  });

  const deleteEvent = useDeleteEvent();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this event.")) {
      await deleteEvent.mutateAsync(id);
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

  const columns = createEventColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/events/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/events/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={CalendarDays}
        title={
          <>
            <I18n>Events</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage launch events, workshops, and upcoming community activities.</I18n>
          </>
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={statusFilter || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" || value === null ? "" : value)
            }
            options={[
              { label: "All Status", value: "all" },
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ]}
            placeholder="All Status"
          />
          <Select
            value={formatFilter}
            onValueChange={(value) => setFormatFilter(value ?? "")}
            options={[
              { label: "All Formats", value: "" },
              { label: "Online", value: "ONLINE" },
              { label: "Offline", value: "OFFLINE" },
              { label: "Hybrid", value: "HYBRID" },
            ]}
            placeholder="All Formats"
          />
          <Select
            value={isFreeFilter}
            onValueChange={(value) => setIsFreeFilter(value ?? "")}
            options={[
              { label: "All Pricing", value: "" },
              { label: "Free", value: "true" },
              { label: "Paid", value: "false" },
            ]}
            placeholder="All Pricing"
          />
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={events}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="gradient-glow"
          size="sm"
        />
      )}
    </div>
  );
}
