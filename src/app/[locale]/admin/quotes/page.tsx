"use client";

import { useLocale } from "next-intl";
import { useDeleteQuote, useQuotes } from "@/features/quote";
import { quoteTableColumns } from "@/features/quote";
import { useQuoteStore } from "@/features/quote";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Link, useRouter } from "@/shared/i18n";
import { Plus, Quote } from "lucide-react";
import { useCallback } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminQuotesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useQuoteStore((state) => state.page);
  const setPage = useQuoteStore((state) => state.setPage);

  const { data, isLoading, error } = useQuotes({
    page,
    limit: 10,
    sort: "order_asc",
  });

  const deleteQuote = useDeleteQuote();

  const quotes = data?.data?.data ?? [];
  const pagination = data?.data?.pagination;

  const handleDelete = useCallback(
    async (item: { id: string }) => {
      if (!confirm("Permanently delete this quote?")) return;
      await deleteQuote.mutateAsync(item.id);
    },
    [deleteQuote]
  );

  if (isLoading) {
    return <StateScreen state="loading" title="Loading quotes" compact />;
  }

  if (error) {
    return <StateScreen state="error" title="Unable to load quotes" compact />;
  }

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
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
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
      <DataTableEngine
        columns={quoteTableColumns}
        data={quotes}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/admin/quotes/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/quotes/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
