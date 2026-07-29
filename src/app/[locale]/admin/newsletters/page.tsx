"use client";

import { useDeleteNewsletter, useNewsletters, useUpdateNewsletter } from "@/features/newsletter";
import { newsletterTableColumns } from "@/features/newsletter";
import { useNewsletterStore } from "@/features/newsletter";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminNewslettersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useNewsletterStore((state) => state.page);
  const filter = useNewsletterStore((state) => state.filter);
  const setPage = useNewsletterStore((state) => state.setPage);
  const setFilter = useNewsletterStore((state) => state.setFilter);

  const { data, isLoading, error } = useNewsletters({
    page,
    limit: 10,
    status: filter === "active" ? "SUBSCRIBED" : filter === "inactive" ? "UNSUBSCRIBED" : undefined,
  });

  const updateNewsletter = useUpdateNewsletter();
  const deleteNewsletter = useDeleteNewsletter();

  const handleToggleActive = async (id: string, status: string) => {
    await updateNewsletter.mutateAsync({ id, data: { status: status as any } });
  };

  const handleArchive = async (id: string) => {
    if (confirm("Permanently delete this subscriber?")) {
      await deleteNewsletter.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading newsletters" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load newsletters" compact />;
  }

  const subscribers = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Active", value: "SUBSCRIBED" },
        { label: "Unsubscribed", value: "UNSUBSCRIBED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Mail}
        title={<I18n>Newsletters</I18n>}
        description={<I18n>Manage email subscribers and mailing preferences.</I18n>}
        actions={<></>}
      />

      <DataTableEngine
        data={subscribers}
        columns={newsletterTableColumns}
        searchKey="email"
        searchPlaceholder="Search by email..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/newsletters/${item.id}`)}
        onEdit={(item) =>
          handleToggleActive(item.id, item.status === "SUBSCRIBED" ? "UNSUBSCRIBED" : "SUBSCRIBED")
        }
        onDelete={(item) => handleArchive(item.id)}
      />
    </div>
  );
}
