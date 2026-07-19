"use client";
import { useLocale } from "next-intl";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeleteQuote, useQuotes } from "@/features/quote";
import { createQuoteColumns } from "@/features/quote";
import { useQuoteStore } from "@/features/quote";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Link, useRouter } from "@/shared/i18n";
import { Plus, Quote } from "lucide-react";
import { useCallback } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminQuotesPage() {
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
      if (!confirm("Delete this quote?")) return;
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
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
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
            className="bg-primary text-primary-foreground hover:bg-primary/90 ui-card-hover inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm"
          >
            <Plus className="h-4 w-4" />
            <I18n>Create New</I18n>
          </Link>
        }
      />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="w-full sm:w-48">
          <Select
            value={statusFilter}
            onValueChange={(val) => setStatusFilter(val as "" | "DRAFT" | "PUBLISHED" | "ARCHIVED")}
          >
            <SelectTrigger className="border-border/80 bg-background/50 h-10 rounded-xl">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
              <SelectItem value="" className="cursor-pointer rounded-lg">
                <I18n>All statuses</I18n>
              </SelectItem>
              <SelectItem value="DRAFT" className="cursor-pointer rounded-lg">
                <I18n>Draft</I18n>
              </SelectItem>
              <SelectItem value="PUBLISHED" className="cursor-pointer rounded-lg">
                <I18n>Published</I18n>
              </SelectItem>
              <SelectItem value="ARCHIVED" className="cursor-pointer rounded-lg">
                <I18n>Archived</I18n>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <UniversalDataTable columns={columns} data={quotes} searchKey="title" />

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between px-2 py-1">
          <div className="text-muted-foreground/80 text-xs font-medium">
            <I18n>Page</I18n> {pagination.page} <I18n>of</I18n> {pagination.totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page <= 1}
              className="border-border/80 hover:bg-muted/70 h-8 cursor-pointer rounded-lg border px-3 text-xs shadow-xs transition-all disabled:opacity-40"
            >
              <I18n>Previous</I18n>
            </button>
            <button
              onClick={() => setPage(Math.min(pagination.totalPages, page + 1))}
              disabled={page >= pagination.totalPages}
              className="border-border/80 hover:bg-muted/70 h-8 cursor-pointer rounded-lg border px-3 text-xs shadow-xs transition-all disabled:opacity-40"
            >
              <I18n>Next</I18n>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
