"use client";
import { useLocale } from "next-intl";

import { Select } from "@/shared/components/Select";
import { useDeleteQuote, useQuotes } from "@/features/quote";
import { createQuoteColumns } from "@/features/quote";
import { useQuoteStore } from "@/features/quote";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Link, useRouter } from "@/shared/i18n";
import { Plus, Quote } from "lucide-react";
import { useCallback, useState } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminQuotesPage() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();
  const locale = useLocale();
  const page = useQuoteStore((state) => state.page);
  const statusFilter = useQuoteStore((state) => state.statusFilter);
  const setPage = useQuoteStore((state) => state.setPage);
  const setStatusFilter = useQuoteStore((state) => state.setStatusFilter);

  const { data, isLoading, error } = useQuotes({
    page,
    limit: 10,
    sort: "order_asc",
    status: statusFilter || undefined,
  });
  const deleteQuote = useDeleteQuote();

  const quotes = data?.data?.data ?? [];
  const pagination = data?.data?.pagination;

  const handleDelete = useCallback(
    async (id: string) => {
      if (!confirm("Permanently delete this quote?")) return;
      await deleteQuote.mutateAsync(id);
    },
    [deleteQuote]
  );

  const columns = createQuoteColumns({
    onEdit: (id) => router.push(`/${locale}/admin/quotes/${id}/edit`),
    onDelete: handleDelete,
    onView: (id) => router.push(`/admin/quotes/${id}`),
  });

  if (isLoading) {
    return <StateScreen state="loading" title="Loading quotes" compact />;
  }

  if (error) {
    return <StateScreen state="error" title="Unable to load quotes" compact />;
  }

  return (
    <div className=" ui-reveal-up  space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Quote}
        eyebrow={<I18n>Leadership</I18n>}
        title={<I18n>Quotes</I18n>}
        description={
          <I18n>
            Manage founder, executive, and culture-facing statements for the public website.
          </I18n>
        }
        actions={
          <Link
            href="/admin/quotes/create"
            className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <I18n>Create New</I18n>
          </Link>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-full sm:w-48">
            <Select
              value={statusFilter}
              onValueChange={(val) =>
                setStatusFilter(val as "" | "DRAFT" | "PUBLISHED" | "ARCHIVED")
              }
              options={[
                { label: "All statuses", value: "" },
                { label: "Draft", value: "DRAFT" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Archived", value: "ARCHIVED" },
              ]}
              placeholder="All statuses"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={quotes}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between px-2 py-1">
          <div className="text-muted-foreground/80 text-xs font-medium">
            <I18n>Page</I18n> {pagination.page} <I18n>of</I18n> {pagination.totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page <= 1}
              className="border-border hover:bg-muted/70 h-8 cursor-pointer rounded-lg border px-3 text-xs shadow-xs transition-all disabled:opacity-40"
            >
              <I18n>Previous</I18n>
            </button>
            <button
              onClick={() => setPage(Math.min(pagination.totalPages, page + 1))}
              disabled={page >= pagination.totalPages}
              className="border-border hover:bg-muted/70 h-8 cursor-pointer rounded-lg border px-3 text-xs shadow-xs transition-all disabled:opacity-40"
            >
              <I18n>Next</I18n>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
