"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteFaq, useFaqs } from "@/features/faq";
import { createFaqColumns } from "@/features/faq";
import { useFaqStore } from "@/features/faq";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { HelpCircle, Plus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminFaqsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useFaqStore((state) => state.page);
  const statusFilter = useFaqStore((state) => state.statusFilter);
  const setPage = useFaqStore((state) => state.setPage);
  const setStatusFilter = useFaqStore((state) => state.setStatusFilter);

  const { data, isLoading, error } = useFaqs({
    page,
    limit: 10,
    status:
      statusFilter === "published"
        ? "PUBLISHED"
        : statusFilter === "unpublished"
          ? "DRAFT"
          : undefined,
  });

  const [searchValue, setSearchValue] = useState("");

  const deleteFaq = useDeleteFaq();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this FAQ.")) {
      await deleteFaq.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading FAQs" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load FAQs" compact />;
  }

  const faqs = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createFaqColumns({
    onView: (id) => router.push(`/${locale}/admin/faqs/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/faqs/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={HelpCircle}
        title={
          <>
            <I18n>FAQs</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage frequently asked questions and answers.</I18n>
          </>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/faqs/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Published", value: "published" },
                { label: "Draft", value: "unpublished" },
              ]}
              placeholder="All Status"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by question..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={faqs}
        searchKey="question"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
