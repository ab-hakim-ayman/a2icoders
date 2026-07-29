"use client";

import { Button } from "@/components/ui/button";
import { useDeleteFaq, useFaqs } from "@/features/faq";
import { faqTableColumns } from "@/features/faq";
import { useFaqStore } from "@/features/faq";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { HelpCircle, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminFaqsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useFaqStore((state) => state.page);
  const setPage = useFaqStore((state) => state.setPage);

  const { data, isLoading, error } = useFaqs({ page, limit: 10 });

  const deleteFaq = useDeleteFaq();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this FAQ.")) {
      await deleteFaq.mutateAsync(item.id);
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

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Published", value: "PUBLISHED" },
        { label: "Draft", value: "DRAFT" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={HelpCircle}
        title={<I18n>FAQs</I18n>}
        description={<I18n>Manage frequently asked questions and answers.</I18n>}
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
      <DataTableEngine
        columns={faqTableColumns}
        data={faqs}
        searchKey="question"
        searchPlaceholder="Search by question..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/faqs/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/faqs/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
